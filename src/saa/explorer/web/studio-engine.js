// The Agent Studio's what-if engine: the parts of stages 5 and 6 that are arithmetic, rebuilt
// from one run's own files so the workflow can be edited in the page. It mirrors the Python:
// voting/tally.py (Borda points, min-max blend, the three-family shortlist rule) and
// ensemble/ensembles.py (seven of the eight techniques; the meta-optimisation needs the
// optimiser). It does not re-run any LLM: ballots, reviews and revisions are the run's own.
const Engine = (() => {
  const BORDA = [5, 4, 3, 2, 1], BOTTOM = -2, TOP_N = 5, MIN_FAMILIES = 3, TRIM_SHARE = 0.1;
  const CANONICAL = new Set(['heuristic', 'return_optimized', 'risk_structured', 'non_traditional']);

  const minmax = o => {
    const v = Object.values(o), lo = Math.min(...v), hi = Math.max(...v);
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, hi - lo < 1e-12 ? 0.5 : (x - lo) / (hi - lo)]));
  };
  const normalised = o => {
    const t = Object.values(o).reduce((s, x) => s + x, 0);
    const keys = Object.keys(o);
    if (t <= 0) return Object.fromEntries(keys.map(k => [k, 1 / keys.length]));
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, x / t]));
  };

  function diversity(ranked, cats) {
    const fam = items => new Set(items.map(a => cats[a]).filter(c => CANONICAL.has(c)));
    const available = fam(ranked);
    let shortlist = ranked.slice(0, TOP_N);
    const notes = [];
    if (available.size < MIN_FAMILIES) return {shortlist, notes: [`only ${available.size} families in the field; the rule needs ${MIN_FAMILIES}`]};
    let guard = 0;
    while (fam(shortlist).size < MIN_FAMILIES && guard++ < 10) {
      const counts = {};
      shortlist.forEach(a => { counts[cats[a]] = (counts[cats[a]] || 0) + 1; });
      const out = [...shortlist].reverse().find(a => !CANONICAL.has(cats[a]) || counts[cats[a]] > 1);
      const present = fam(shortlist);
      const incoming = ranked.find(a => !shortlist.includes(a) && CANONICAL.has(cats[a]) && !present.has(cats[a]));
      if (!out || !incoming) break;
      shortlist = shortlist.map(a => a === out ? incoming : a);
      notes.push(`${incoming} replaces ${out} so the shortlist spans ${MIN_FAMILIES} families`);
    }
    return {shortlist, notes};
  }

  // The Borda tally over the candidates still in the workflow. A ballot keeps its order; names
  // no longer in the field drop out and the rest move up, as if the voter had ranked only them.
  function recount(committee, included, {vote = true} = {}) {
    const ids = committee.candidates.map(c => c.id).filter(id => included.has(id));
    const cats = Object.fromEntries(committee.candidates.map(c => [c.id, c.category]));
    const metric = Object.fromEntries(committee.candidates.map(c => [c.id, c.vote.metric ?? 0]));
    const points = Object.fromEntries(ids.map(id => [id, 0]));
    const ballots = vote ? committee.ballots.filter(b => included.has(b.voter)) : [];
    for (const b of ballots) {
      b.top.filter(c => included.has(c)).slice(0, 5).forEach((c, k) => { points[c] += BORDA[k]; });
      if (b.bottom && included.has(b.bottom)) points[b.bottom] += BOTTOM;
    }
    const w = vote ? (committee.vote_weight ?? 0.5) : 0;
    const norm = ids.length ? minmax(Object.fromEntries(ids.map(i => [i, points[i]]))) : {};
    const blended = Object.fromEntries(ids.map(i => [i, w * norm[i] + (1 - w) * metric[i]]));
    const composite = ids.length ? minmax(blended) : {};
    const ranked = [...ids].sort((a, z) => (blended[z] - blended[a]) || (metric[z] - metric[a]) || (a < z ? -1 : 1));
    const {shortlist, notes} = vote && ids.length >= TOP_N ? diversity(ranked, cats) : {shortlist: [], notes: []};
    return {ids, points, composite, blended, ranked, shortlist, notes, ballots: ballots.length};
  }

  function covariance(cov) {
    const s = cov.assets.map(a => (cov.vols_pct[a] || 0) / 100);
    return {ids: cov.assets, M: cov.corr.map((r, i) => r.map((v, j) => v * s[i] * s[j]))};
  }
  function quad(w, C) {
    const v = C.ids.map(a => w[a] || 0);
    let t = 0;
    for (let i = 0; i < v.length; i++) for (let j = 0; j < v.length; j++) t += v[i] * C.M[i][j] * v[j];
    return Math.sqrt(Math.max(t, 0));
  }
  const diff = (a, b) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = (a[k] || 0) - (b[k] || 0); return o; };

  function stats(w, {C, mu, rf, bench}) {
    const ret = Object.entries(w).reduce((s, [a, x]) => s + x * (mu[a] || 0), 0);
    const vol = 100 * quad(w, C), te = 100 * quad(diff(w, bench), C);
    const hhi = Object.values(w).reduce((s, x) => s + x * x, 0);
    return {return_pct: ret, vol_pct: vol, te_pct: te, sharpe: vol > 0 ? (ret - rf) / vol : null, holdings: hhi > 0 ? 1 / hhi : 0};
  }

  function blend(candidateWeights, weightsOf) {
    const out = {};
    for (const [c, cw] of Object.entries(candidateWeights)) for (const [a, x] of Object.entries(weightsOf[c] || {})) out[a] = (out[a] || 0) + cw * x;
    return out;
  }

  // Candidate weights for each technique (ensembles.py), or a reason it is unavailable.
  function technique(id, ctx) {
    const {ids, weightsOf, C, tally, sharpe, regimeFit, compliant, has} = ctx;
    if (!ids.length) return {error: 'no candidates in the workflow'};
    const centroid = blend(Object.fromEntries(ids.map(c => [c, 1 / ids.length])), weightsOf);
    const dist = Object.fromEntries(ids.map(c => [c, quad(diff(weightsOf[c] || {}, centroid), C)]));
    switch (id) {
      case 'simple_average': return {w: normalised(Object.fromEntries(ids.map(c => [c, 1])))};
      case 'inverse_tracking_error': {
        const pos = Object.values(dist).filter(d => d > 0), floor = Math.max(pos.length ? Math.min(...pos) : 1, 1e-6);
        return {w: normalised(Object.fromEntries(ids.map(c => [c, 1 / Math.max(dist[c], floor)])))};
      }
      case 'backtest_sharpe_weighted':
        if (!has.cro) return {error: 'needs the chief risk officer: backtest Sharpe ratios come from the risk reports'};
        return {w: normalised(Object.fromEntries(ids.map(c => [c, Math.max(0, sharpe[c] || 0)])))};
      case 'regime_conditional':
        if (!has.macro) return {error: 'needs the macro agent: it weights by fit to the current regime'};
        return {w: normalised(Object.fromEntries(ids.map(c => [c, regimeFit[c] || 0])))};
      case 'composite_score':
        if (!has.vote) return {error: 'needs the vote: it weights by the vote blended with the metric score'};
        return {w: normalised(Object.fromEntries(ids.map(c => [c, tally.composite[c] || 0])))};
      case 'trimmed_mean': {
        const drop = Math.max(1, Math.round(TRIM_SHARE * ids.length));
        const kept = [...ids].sort((a, z) => (dist[a] - dist[z]) || (a < z ? -1 : 1)).slice(0, ids.length - drop);
        return {w: normalised(Object.fromEntries(kept.map(c => [c, 1])))};
      }
      case 'single_method': {
        if (!has.vote) return {error: 'needs the vote: it takes the top-ranked candidate'};
        const top = [...ids].filter(c => compliant[c]).sort((a, z) => (tally.composite[z] || 0) - (tally.composite[a] || 0) || (a < z ? -1 : 1))[0];
        return top ? {w: {[top]: 1}} : {error: 'no candidate meets the IPS on its own'};
      }
      case 'meta_optimization':
        return {error: 'needs the optimiser (a second-level optimisation under the IPS); shown only for the run as it was'};
      default: return {error: `unknown technique ${id}`};
    }
  }

  // The run's own blend before the CIO's policy repair. An edited workflow is compared with
  // this, not with the repaired result: the page cannot repair an edit, so comparing with the
  // repaired run would show a fall in volatility for any change at all.
  function baseline(b, bench) {
    const com = b.committee, ids = com.candidates.map(c => c.id), sc = b.cio.scores || {};
    const version = c => (com.shortlist.includes(c.id) && c.revised) || c.proposal;
    const pick = fn => Object.fromEntries(com.candidates.map(c => [c.id, fn(c)]));
    const weightsOf = pick(c => version(c).weights), C = covariance(b.covariance), mu = Object.fromEntries(b.cma.map(a => [a.asset, a.final_pct]));
    const t = technique(b.cio.method, {ids, weightsOf, C, tally: recount(com, new Set(ids)), sharpe: pick(c => c.risk?.backtest_sharpe), regimeFit: pick(c => sc[c.id]?.regime_fit), compliant: pick(c => version(c).compliant), has: {cro: true, macro: true, vote: true}});
    if (t.error || !b.cio.repair) return {weights: b.cio.weights, return_pct: b.cio.return_pct, vol_pct: b.cio.vol_pct, te_pct: b.cio.te_pct, sharpe: b.cio.sharpe, repaired: false};
    const w = blend(t.w, weightsOf);
    return {weights: w, ...stats(w, {C, mu, rf: mu.cash ?? 0, bench}), repaired: true};
  }

  return {baseline, recount, covariance, quad, stats, blend, technique, minmax, normalised, diversity, BORDA, BOTTOM};
})();
if (typeof module !== 'undefined') module.exports = Engine;
