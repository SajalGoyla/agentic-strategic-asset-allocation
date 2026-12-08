{
// ============================================================ state and helpers
const S = {meta: null, api: false, runId: null, follow: true, cache: {}, sig: null, b: null,
  pc: new Set(), off: new Set(), tech: null, step: -1, playing: false, timer: null, sheet: null, tab: 'method', race: null, review: null, drag: null};
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = v => v !== null && v !== undefined && !Number.isNaN(Number(v));
const f = (v, d = 1) => num(v) ? Number(v).toFixed(d) : '–';
const pct = (v, d = 1) => num(v) ? `${Number(v).toFixed(d)}%` : '–';
const sgn = (v, d = 1) => num(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d)}` : '–';
const nice = s => String(s ?? '').replace(/_/g, ' ');
const cap = s => { s = nice(s); return s.charAt(0).toUpperCase() + s.slice(1); };
const firstSentence = s => { const m = String(s || '').match(/^.*?[.!?](\s|$)/); return (m ? m[0] : String(s || '')).trim(); };
const clip = (s, n = 600) => { s = String(s || ''); return s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s; };
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3400); };

const SVG = (body, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const IC = {
  data: SVG('<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13"/><path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>'),
  macro: SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
  cma: SVG('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
  risk: SVG('<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>'),
  pie: SVG('<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>'),
  people: SVG('<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15.5 14.5c3 .2 5.5 2.3 5.5 5.5"/>'),
  star: SVG('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>'),
  doc: SVG('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
  spark: SVG('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
  gear: SVG('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
  shield: SVG('<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
  prev: SVG('<path d="M15 5l-7 7 7 7"/>'), next: SVG('<path d="M9 5l7 7-7 7"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
  arrow: SVG('<path d="M5 12h14M13 6l6 6-6 6"/>'),
};
const STAGES = [
  {id: 'macro', n: 1, name: 'Macro regime', c: 'var(--indigo)', icon: 'macro', agents: ['macro']},
  {id: 'cma', n: 2, name: 'Return forecasts', c: 'var(--blue)', icon: 'cma', agents: ['cma_methods', 'cma_judge']},
  {id: 'risk', n: 3, name: 'Risk model', c: 'var(--teal)', icon: 'risk', agents: ['covariance']},
  {id: 'pc', n: 4, name: 'Portfolios', c: 'var(--green)', icon: 'pie', agents: ['pc']},
  {id: 'committee', n: 5, name: 'Committee', c: 'var(--orange)', icon: 'people', agents: ['cro', 'peer_review', 'vote', 'revision']},
  {id: 'cio', n: 6, name: 'Decision', c: 'var(--pink)', icon: 'star', agents: ['cio', 'memo']},
];
// What each agent is, the rule it is held to, and the formula it applies.
const AG = {
  data: {name: 'Market & macro data', kind: 'data', fixed: true},
  macro: {name: 'Macro agent', kind: 'llm', arch: 'macro', toggle: true,
    how: ['Scripts turn 62 indicators into four dimension scores: the average z-score of each dimension’s indicators, and a rule-based regime.', 'The LLM reads the scores and decides the regime, its confidence and the recession odds, explaining any departure from the rule.', 'The regime must be one of four labels and confidence a number from 0 to 1.'],
    formula: 'score_d = mean_i z(indicator_i),  d ∈ {growth, inflation, policy, financial}'},
  cma_methods: {name: 'Forecast methods', kind: 'script', arch: 'cma_methods',
    how: ['For each of 18 asset classes, seven forecasting methods produce a candidate return with a confidence.', 'No model is involved: this stage is entirely computed.', 'Each method states when it is unavailable rather than guessing.'],
    formula: 'blend = Σ c_m · r_m / Σ c_m   over available methods m'},
  cma_judge: {name: '18 judges', kind: 'llm', arch: 'cma_judge',
    how: ['Scripts give each judge its asset’s seven candidates, signals and the macro view.', 'One LLM judge per asset keeps the blend, picks a method or weights its own blend, and explains why.', 'The final number must lie inside the candidates’ range; a contract rejects anything outside it.'],
    formula: 'final ∈ [min_m r_m, max_m r_m]'},
  covariance: {name: 'Covariance agent', kind: 'llm', arch: 'covariance',
    how: ['Five estimators are fitted and scored on 26 years of out-of-sample volatility forecasts.', 'The LLM picks one for the current regime and says what would change its mind.', 'It can only choose among the five validated matrices.'],
    formula: 'error = mean | log(realised vol / forecast vol) |'},
  pc: {name: 'Portfolio agents', kind: 'llm', arch: 'pc',
    how: ['A script builds each agent’s portfolio with its method, tuning one parameter toward the 8–12% volatility band where it has one.', 'Each LLM agent argues for its portfolio: what it assumes and where it is vulnerable.', 'The agent cannot change its weights; only a revision after peer review can.'],
    formula: 'w_k = method_k(CMAs, Σ)'},
  cro: {name: 'Risk officer', kind: 'llm', arch: 'cro', toggle: true,
    how: ['Scripts compute every risk metric: volatility, VaR, CVaR, backtest drawdown, tracking error, concentration.', 'The LLM reads them and says which risk binds, and whether a breach is the method working or failing.', 'IPS compliance is computed by one shared function, never judged.'],
    formula: 'risk score = blend of volatility, concentration, drawdown, tail, tracking error'},
  peer_review: {name: 'Peer review', kind: 'llm', arch: 'peer_review', toggle: true,
    how: ['A seeded pairing gives each agent two others to review: one in its family, one outside.', 'Each review scores 0 to 1 and lists strengths, weaknesses and technical errors.', 'Scores must lie in 0–1; every reviewer reviews exactly two.'],
    formula: 'score ∈ [0, 1]'},
  vote: {name: 'Vote', kind: 'llm', arch: 'vote', toggle: true,
    how: ['Each agent ranks its top five of the others and may flag one last.', 'Points are scaled 0–1 and blended with the six-dimension metric score; the top five, spanning at least three families, are shortlisted.', 'No agent may vote for itself.'],
    formula: 'composite = w · minmax(points) + (1 − w) · metric;  Borda 5, 4, 3, 2, 1, flag −2'},
  revision: {name: 'Revision', kind: 'llm', arch: 'revision', toggle: true,
    how: ['Only the five shortlisted agents revise.', 'Each answers every review and may change its portfolio or keep it.', 'A revised portfolio is re-checked against the IPS before the CIO sees it.'],
    formula: 'w_k → w_k′  (shortlist only)'},
  cio: {name: 'CIO', kind: 'llm', arch: 'cio',
    how: ['Scripts build eight ensembles of the candidates, check each against the IPS, repair or withhold failures, and score them.', 'The LLM chooses one, weighs the trade-off and writes the board memo.', 'It may only choose an ensemble that passed the IPS, and at most three figures in its memo may fail to trace to the evidence.'],
    formula: 'w = Σ_k λ_k · w_k   (λ from the chosen technique)'},
  memo: {name: 'Board memo', kind: 'out',
    how: ['The CIO writes the memo for non-technical trustees.', 'Every figure in it is checked against the computed evidence.', 'More than three untraced figures send it back to be rewritten.'],
    formula: 'traced figures / figures quoted'},
};
const PC_FORMULA = {equal_weight: 'w_i = 1 / N', inverse_volatility: 'w_i ∝ 1 / σ_i', inverse_variance: 'w_i ∝ 1 / σ_i²', market_cap_weight: 'w_i ∝ market value_i', volatility_targeting: 'exposure = target σ / recent σ,  rest in cash', max_sharpe: 'max (wᵀμ − r_f) / √(wᵀΣw)', black_litterman: 'μ_BL = [(τΣ)⁻¹ + Ω⁻¹]⁻¹ [(τΣ)⁻¹π + Ω⁻¹q],  then max Sharpe', resampled_efficient_frontier: 'w = mean over draws of argmax Sharpe(μ̃, Σ̃)', risk_parity: 'w_i (Σw)_i equal for every i', hierarchical_risk_parity: 'cluster by correlation, split risk recursively', maximum_diversification: 'max wᵀσ / √(wᵀΣw)', cvar_minimization: 'min CVaR₉₅ of monthly returns', tail_risk_parity: 'equal contributions to downside risk', adversarial_diversifier: 'max (w − c)ᵀΣ(w − c)  s.t. Sharpe ≥ 0.75 · max', pc_researcher: 'the researcher’s own objective (see below)'};
const ENS_FORMULA = {simple_average: 'λ_k = 1 / K', inverse_tracking_error: 'λ_k ∝ 1 / TE(w_k, centroid)', backtest_sharpe_weighted: 'λ_k ∝ max(0, Sharpe_k)', meta_optimization: 'max Sharpe of Σλ_k w_k  s.t. the IPS', regime_conditional: 'λ_k ∝ regime fit_k', composite_score: 'λ_k ∝ composite_k', trimmed_mean: 'drop the 10% furthest from the centroid, then 1 / K', single_method: 'λ = 1 on the top-ranked compliant candidate'};
const ORDER = ['macro', 'cma_methods', 'cma_judge', 'covariance', 'pc', 'cro', 'peer_review', 'vote', 'revision', 'cio', 'memo'];
const stageOf = id => STAGES.find(s => s.agents.includes(id));
const FAM = {return_optimized: 'var(--blue)', risk_structured: 'var(--teal)', heuristic: 'var(--grey)', non_traditional: 'var(--orange)', pc_researcher: 'var(--pink)'};
const FAMN = {return_optimized: 'Return-optimised', risk_structured: 'Risk-structured', heuristic: 'Heuristic', non_traditional: 'Non-traditional', pc_researcher: 'Researcher'};
const INIT = {equal_weight: 'EW', inverse_volatility: 'IV', inverse_variance: 'VAR', market_cap_weight: 'MC', volatility_targeting: 'VT', max_sharpe: 'MS', black_litterman: 'BL', resampled_efficient_frontier: 'RE', risk_parity: 'RP', hierarchical_risk_parity: 'HRP', maximum_diversification: 'MD', cvar_minimization: 'CV', tail_risk_parity: 'TR', adversarial_diversifier: 'AD', pc_researcher: 'R'};
const MNAME = {adversarial_diversifier: 'Adversarial', black_litterman: 'Black-Litterman', cvar_minimization: 'CVaR min', equal_weight: 'Equal weight', hierarchical_risk_parity: 'HRP', inverse_variance: 'Inverse variance', inverse_volatility: 'Inverse volatility', market_cap_weight: 'Market cap', max_sharpe: 'Max Sharpe', maximum_diversification: 'Max diversification', pc_researcher: 'Researcher', resampled_efficient_frontier: 'Resampled frontier', risk_parity: 'Risk parity', tail_risk_parity: 'Tail risk parity', volatility_targeting: 'Vol targeting'};
const mname = id => MNAME[id] || cap(id);
const GROUPS = ['equity', 'fixed_income', 'real_assets', 'cash'];
const GC = {equity: 'var(--blue)', fixed_income: 'var(--teal)', real_assets: 'var(--orange)', cash: 'var(--grey)'};
const GN = {equity: 'Equity', fixed_income: 'Bonds', real_assets: 'Real assets', cash: 'Cash'};
const SHORT = {us_large_cap: 'US large', us_small_cap: 'US small', us_value: 'US value', us_growth: 'US growth', intl_developed: 'Intl dev.', emerging_markets: 'EM equity', short_treasuries: 'Short UST', intermediate_treasuries: 'Interm. UST', long_treasuries: 'Long UST', ig_corporates: 'IG corp', hy_corporates: 'HY corp', intl_sovereigns: 'Intl sov', intl_corporates: 'Intl corp', usd_em_debt: 'EM debt', reits: 'REITs', gold: 'Gold', commodities: 'Commodities', cash: 'Cash'};
const short = id => SHORT[id] || nice(id);
const on = id => !S.off.has(id);
const runName = id => S.meta?.runs.find(r => r.id === id)?.name || id;
const KIND_BADGE = k => k === 'llm' ? `<span class="badge" style="--c:var(--orange)">${IC.spark}decided by an LLM</span>` : k === 'script' ? `<span class="badge" style="--c:var(--blue)">${IC.gear}computed by a script</span>` : k === 'data' ? `<span class="badge" style="--c:var(--teal)">${IC.data}data</span>` : `<span class="badge" style="--c:var(--grey)">${IC.doc}output</span>`;

// ============================================================ data and live updates
async function getJSON(u) { const r = await fetch(u, {cache: 'no-store'}); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); }
async function loadMeta() {
  try { S.meta = await getJSON('api/meta'); S.api = true; } catch (e) { S.meta = await getJSON('data/meta.json'); S.api = false; }
  S.groupOf = Object.fromEntries(S.meta.assets.map(a => [a.id, a.group]));
  S.sig = S.meta.signature; $('#live').hidden = !S.api;
}
async function loadRun(id) { if (!S.cache[id]) S.cache[id] = await getJSON(S.api ? `api/run/${encodeURIComponent(id)}` : `data/run-${encodeURIComponent(id)}.json`); return S.cache[id]; }
const latestId = () => (S.meta.runs.find(r => r.status === 'complete') || S.meta.runs[0])?.id;
function fillPicker() {
  $('#run').innerHTML = `<option value="__latest">Latest · ${esc(runName(latestId()))}</option>` + S.meta.runs.map(r => `<option value="${esc(r.id)}">${esc(r.name)}${r.status === 'escalated' ? ' · escalated' : ''}</option>`).join('');
  $('#run').value = S.follow ? '__latest' : S.runId;
}
function reset() { S.pc = new Set((S.b.committee?.candidates || []).map(c => c.id)); S.off = new Set(); S.tech = S.b.cio?.method || 'regime_conditional'; S.step = -1; stopPlay(); }
async function switchRun(id) { S.runId = id; S.b = await loadRun(id); reset(); render(); }
async function poll() {
  try {
    const {signature} = await getJSON('api/signature');
    if (signature === S.sig) return;
    const before = latestId(); await loadMeta(); S.cache = {}; fillPicker();
    if (S.follow && latestId() !== before) { await switchRun(latestId()); toast(`New run loaded: ${runName(S.runId)}`); }
  } catch (e) { /* retry next tick */ }
}

// ============================================================ the what-if (the Agent Studio's engine)
function evaluate() {
  const b = S.b, com = b.committee || {candidates: [], ballots: []};
  const has = Object.fromEntries(ORDER.map(id => [id, on(id)]));
  const ids = com.candidates.map(c => c.id).filter(id => S.pc.has(id)), included = new Set(ids);
  const tally = Engine.recount(com, included, {vote: has.vote});
  const byId = Object.fromEntries(com.candidates.map(c => [c.id, c]));
  const version = id => ((has.revision && tally.shortlist.includes(id) && byId[id]?.revised) ? byId[id].revised : byId[id]?.proposal) || {};
  const weightsOf = Object.fromEntries(ids.map(id => [id, version(id).weights || {}]));
  const ev = {has, ids, tally, byId, version, weightsOf, unavailable: {}};
  if (!b.cio || ids.length < 2) { ev.error = !b.cio ? (b.escalation || 'No decision in this run.') : 'The committee needs at least two portfolio agents.'; return ev; }
  const C = Engine.covariance(b.covariance), mu = Object.fromEntries(b.cma.map(a => [a.asset, a.final_pct]));
  const ctx = {C, mu, rf: mu.cash ?? 0, bench: S.meta.benchmark};
  ev.ctx = ctx;
  const all = com.candidates.map(c => c.id), unchanged = !S.off.size && all.length === ids.length;
  ev.unchanged = unchanged;
  const sc = b.cio.scores || {};
  const techCtx = {ids, weightsOf, C, tally, sharpe: Object.fromEntries(ids.map(id => [id, byId[id].risk?.backtest_sharpe])), regimeFit: Object.fromEntries(ids.map(id => [id, sc[id]?.regime_fit])), compliant: Object.fromEntries(ids.map(id => [id, version(id).compliant])), has: {cro: has.cro, macro: has.macro, vote: has.vote}};
  for (const e of S.meta.methods.ensembles) { if (unchanged && (b.ensembles || []).some(x => x.method === e.id)) continue; const t = Engine.technique(e.id, techCtx); if (t.error) ev.unavailable[e.id] = t.error; }
  const exact = unchanged && (b.ensembles || []).find(e => e.method === S.tech);
  if (exact) ev.result = {exact: true, weights: exact.weights, candidate: exact.candidate_weights, return_pct: exact.return_pct, vol_pct: exact.vol_pct, te_pct: exact.te_pct, sharpe: exact.sharpe, compliant: exact.compliant, violations: exact.violations, moved: exact.repair_moved_pct};
  else if (unchanged && !b.ensembles && S.tech === b.cio.method) ev.result = {exact: true, weights: b.cio.weights, candidate: b.cio.candidate_weights, return_pct: b.cio.return_pct, vol_pct: b.cio.vol_pct, te_pct: b.cio.te_pct, sharpe: b.cio.sharpe, compliant: true, violations: [], moved: b.cio.repair?.asset_turnover_pct};
  else {
    const t = Engine.technique(S.tech, techCtx);
    if (t.error) { ev.error = t.error; return ev; }
    const w = Engine.blend(t.w, weightsOf), s = Engine.stats(w, ctx), ips = S.meta.ips, v = [];
    if (s.vol_pct < ips.vol_min_pct - 1e-6 || s.vol_pct > ips.vol_max_pct + 1e-6) v.push(`Volatility ${f(s.vol_pct, 2)}% is outside the ${ips.vol_min_pct}–${ips.vol_max_pct}% band`);
    if (s.te_pct > ips.te_max_pct + 1e-6) v.push(`Tracking error ${f(s.te_pct, 2)}% is above ${ips.te_max_pct}%`);
    ev.result = {exact: false, weights: w, candidate: t.w, ...s, compliant: !v.length, violations: v};
  }
  return ev;
}

// ============================================================ visual primitives
function donut(w, {size = 300, thick = 34, ghost = null, gthick = 10, center = ''} = {}) {
  const seg = weights => {
    const ids = Object.keys(weights || {}).filter(a => weights[a] > 0.0005).sort((a, z) => GROUPS.indexOf(S.groupOf[a]) - GROUPS.indexOf(S.groupOf[z]) || weights[z] - weights[a]);
    const tot = ids.reduce((s, a) => s + weights[a], 0) || 1, rank = {};
    return ids.map(a => { const g = S.groupOf[a] || 'cash'; rank[g] = (rank[g] || 0) + 1; return {a, g, v: weights[a] / tot, k: rank[g]}; });
  };
  const ring = (items, r, t, alpha = 1) => { const C = 2 * Math.PI * r; let off = 0;
    return items.map(x => { const len = Math.max(0, x.v * C - 1.5); const el = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="color-mix(in srgb, ${GC[x.g]} ${Math.max(38, 100 - (x.k - 1) * 13)}%, var(--card))" stroke-width="${t}" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" opacity="${alpha}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${esc(short(x.a))} ${pct(100 * x.v, 1)}</title></circle>`; off += x.v * C; return el; }).join(''); };
  const r = size / 2 - thick / 2 - (ghost ? gthick + 6 : 2);
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Allocation">${ghost ? ring(seg(ghost), size / 2 - gthick / 2 - 1, gthick, 0.45) : ''}${ring(seg(w), r, thick)}${center}</svg>`;
}
function gauge(value, max, {size = 120, label = '', c = 'var(--accent)', fmt = v => f(v, 2)} = {}) {
  const r = size / 2 - 9, C = 2 * Math.PI * r, k = Math.max(0, Math.min(1, value / max));
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--card2)" stroke-width="10"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${k * C} ${C}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="${size / 2}" y="${size / 2 + 6}" text-anchor="middle" font-size="${size / 5.2}" font-weight="700" fill="var(--ink)">${esc(fmt(value))}</text>${label ? `<text x="${size / 2}" y="${size / 2 + size / 5.5}" text-anchor="middle" font-size="${size / 11}" fill="var(--soft)">${esc(label)}</text>` : ''}</svg>`;
}
const groupsOf = w => { const g = {}; for (const [a, v] of Object.entries(w || {})) { const k = S.groupOf[a] || 'cash'; g[k] = (g[k] || 0) + v; } return g; };
const legend = w => { const g = groupsOf(w); return GROUPS.map(k => `<span style="--c:${GC[k]}">${GN[k]} ${pct(100 * (g[k] || 0), 0)}</span>`).join(''); };
const famOf = id => S.b.committee?.candidates.find(x => x.id === id)?.category || S.meta.methods.pc.find(x => x.id === id)?.category;
const av = (id, cls = '') => `<span class="av ${cls}" style="--c:${FAM[famOf(id)] || 'var(--grey)'}" title="${esc(mname(id))}">${esc(INIT[id] || '?')}</span>`;
const rows = (items, {max, d = 1, unit = '%', c} = {}) => { const m = max ?? Math.max(...items.map(x => Math.abs(x[1])), 1e-9);
  return `<div class="rows">${items.map(([l, v, col]) => `<div class="row"><span>${esc(l)}</span><div class="t"><i style="width:${100 * Math.abs(v) / m}%;--c:${col || c || 'var(--accent)'};background:var(--c)"></i></div><span class="v">${num(v) ? f(v, d) + unit : '–'}</span></div>`).join('')}</div>`; };
const scoreCol = s => s >= 0.7 ? 'var(--blue)' : s < 0.4 ? 'var(--orange)' : 'var(--grey)';
const weightRows = (w, n = 18) => rows(Object.entries(w || {}).filter(([, v]) => v > 0.0005).sort((a, z) => z[1] - a[1]).slice(0, n).map(([a, v]) => [short(a), 100 * v, GC[S.groupOf[a]]]), {d: 1});
function niceTicks(lo, hi, n = 5) {
  const span = hi - lo, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map(k => k * mag).find(k => span / k <= n) || 10 * mag;
  const out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(6)); return {ticks: out, lo: Math.floor(lo / step) * step, hi: Math.ceil(hi / step) * step};
}
// Labels are placed greedily, away from every dot and every label already placed, with a thin
// leader back to the dot; a label that cannot be placed cleanly is left to the dot's tooltip.
function placeLabels(pts, {W, H, m, fs = 11.5}) {
  const placed = [], boxes = pts.map(p => ({x: p.x - p.r - 2, y: p.y - p.r - 2, w: 2 * p.r + 4, h: 2 * p.r + 4}));
  const hit = b => [...boxes, ...placed].some(o => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
  const inside = b => b.x >= m.l && b.x + b.w <= W - 6 && b.y >= 4 && b.y + b.h <= H - m.b;
  const out = [];
  for (const p of [...pts].sort((a, z) => (z.priority || 0) - (a.priority || 0))) {
    const w = p.label.length * fs * 0.56 + 4, h = fs + 4;
    const cands = [[p.r + 5, -h / 2], [-p.r - 5 - w, -h / 2], [p.r + 3, -p.r - h], [p.r + 3, p.r], [-w - p.r - 3, -p.r - h], [-w - p.r - 3, p.r],
      [p.r + 22, -h / 2 - 14], [p.r + 22, -h / 2 + 14], [-w - p.r - 22, -h / 2 - 14], [-w - p.r - 22, -h / 2 + 14], [-w / 2, -p.r - h - 14], [-w / 2, p.r + 14]];
    let done = false;
    for (const [dx, dy] of cands) {
      const b = {x: p.x + dx, y: p.y + dy, w, h};
      if (inside(b) && !hit(b)) { placed.push(b); out.push({p, b, lead: Math.abs(dx) > p.r + 8 || Math.abs(dy) > p.r + 8}); done = true; break; }
    }
    if (!done) out.push({p, b: null});
  }
  return out;
}
function scatter(ev, {height = 320, labels = true} = {}) {
  const ips = S.meta.ips, pts0 = ev.ids.map(id => ({id, ...ev.version(id)})).filter(p => num(p.vol_pct));
  if (!pts0.length) return '';
  const W = 620, H = height, m = {l: 44, r: 16, t: 26, b: 40};
  const xs = niceTicks(Math.min(ips.vol_min_pct - 1, ...pts0.map(p => p.vol_pct)), Math.max(ips.vol_max_pct + 1, ...pts0.map(p => p.vol_pct)));
  const ys = niceTicks(Math.min(...pts0.map(p => p.return_pct)) - 0.2, Math.max(...pts0.map(p => p.return_pct)) + 0.2, 4);
  const X = v => m.l + (W - m.l - m.r) * (v - xs.lo) / (xs.hi - xs.lo), Y = v => H - m.b - (H - m.t - m.b) * (v - ys.lo) / (ys.hi - ys.lo);
  const pts = pts0.map(p => ({...p, x: X(p.vol_pct), y: Y(p.return_pct), r: ev.tally.shortlist.includes(p.id) ? 8 : 6, label: mname(p.id), priority: (ev.tally.shortlist.includes(p.id) ? 2 : 0) + (p.compliant ? 0 : 1)}));
  const lab = labels ? placeLabels(pts, {W, H, m: {l: m.l, b: m.b}}) : [];
  const hidden = lab.filter(l => !l.b).length;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Each portfolio by volatility and expected return">
    <rect x="${X(ips.vol_min_pct)}" y="${m.t}" width="${X(ips.vol_max_pct) - X(ips.vol_min_pct)}" height="${H - m.t - m.b}" rx="6" fill="color-mix(in srgb, var(--green) 11%, transparent)"/>
    <text x="${X((ips.vol_min_pct + ips.vol_max_pct) / 2)}" y="${m.t - 8}" text-anchor="middle" font-size="11.5" fill="var(--green)" font-weight="600">policy band ${ips.vol_min_pct}–${ips.vol_max_pct}%</text>
    ${ys.ticks.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1" opacity=".6"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="var(--faint)">${f(v, v % 1 ? 1 : 0)}%</text>`).join('')}
    ${xs.ticks.map(v => `<text x="${X(v)}" y="${H - m.b + 16}" text-anchor="middle" font-size="11" fill="var(--faint)">${f(v, 0)}%</text>`).join('')}
    <text x="${W - m.r}" y="${H - 6}" text-anchor="end" font-size="11.5" fill="var(--soft)">volatility →</text><text x="${m.l}" y="${12}" font-size="11.5" fill="var(--soft)">↑ expected return</text>
    ${lab.filter(l => l.b && l.lead).map(({p, b}) => `<line x1="${p.x}" y1="${p.y}" x2="${b.x + (b.x > p.x ? 0 : b.w)}" y2="${b.y + b.h / 2}" stroke="var(--faint)" stroke-width="1" opacity=".7"/>`).join('')}
    ${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${FAM[famOf(p.id)] || 'var(--grey)'}" stroke="${p.compliant ? 'var(--card)' : 'var(--red)'}" stroke-width="${p.compliant ? 2 : 2.5}"><title>${esc(mname(p.id))}: ${pct(p.return_pct, 2)} return at ${pct(p.vol_pct, 2)} volatility${p.compliant ? '' : '; breaks a policy limit'}${ev.tally.shortlist.includes(p.id) ? '; shortlisted' : ''}</title></circle>`).join('')}
    ${lab.filter(l => l.b).map(({p, b}) => `<text x="${b.x + 2}" y="${b.y + b.h - 4}" font-size="11.5" fill="var(--ink)" font-weight="${ev.tally.shortlist.includes(p.id) ? 600 : 400}">${esc(p.label)}</text>`).join('')}
  </svg><div class="sclegend">${Object.entries(FAMN).filter(([k]) => pts.some(p => famOf(p.id) === k)).map(([k, n]) => `<span><i style="background:${FAM[k]}"></i>${esc(n)}</span>`).join('')}<span><i style="background:transparent;border:2px solid var(--red)"></i>breaks a limit</span><span><b>bold</b> = shortlisted</span>${hidden ? `<span>${hidden} more: hover a dot</span>` : ''}</div>`;
}
function reviewRing(ev, size = 300) {
  // Names sit outside the circle on the side they face; arcs run reviewer to reviewed.
  const ids = ev.ids, pad = size < 320 ? 64 : 104, R = size / 2 - pad, cx = size / 2, P = {};
  ids.forEach((id, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / ids.length; P[id] = {x: cx + R * Math.cos(a), y: cx + R * Math.sin(a), a}; });
  const rv = on('peer_review') ? (S.b.committee?.reviews || []).filter(r => P[r.reviewer] && P[r.reviewed]) : [];
  const fs = size < 320 ? 9.5 : 11;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Peer reviews">${rv.map(r => { const a = P[r.reviewer], z = P[r.reviewed]; return `<path d="M${a.x},${a.y} Q${cx + ((a.x + z.x) / 2 - cx) * 0.2},${cx + ((a.y + z.y) / 2 - cx) * 0.2} ${z.x},${z.y}" stroke="${scoreCol(r.score)}" stroke-width="${1 + 2.2 * r.score}" fill="none" opacity=".55"><title>${esc(mname(r.reviewer))} reviews ${esc(mname(r.reviewed))}: ${f(r.score, 2)}</title></path>`; }).join('')}
    ${ids.map(id => { const p = P[id], c = Math.cos(p.a), lx = p.x + 10 * c, ly = p.y + 10 * Math.sin(p.a) + fs / 3, anchor = Math.abs(c) < 0.25 ? 'middle' : c > 0 ? 'start' : 'end';
      return `<circle cx="${p.x}" cy="${p.y}" r="6" fill="${FAM[famOf(id)]}" stroke="var(--card)" stroke-width="2"><title>${esc(mname(id))}</title></circle><text x="${lx}" y="${ly + (Math.abs(c) < 0.25 ? Math.sign(Math.sin(p.a)) * 6 : 0)}" text-anchor="${anchor}" font-size="${fs}" fill="var(--soft)">${esc(mname(id))}</text>`; }).join('')}
    ${rv.length ? '' : `<text x="${cx}" y="${cx}" text-anchor="middle" font-size="13" fill="var(--soft)">Peer review is off</text>`}</svg>`;
}
function judgeStrips(n = 18) {
  const a = S.b.cma.slice(0, n), all = a.flatMap(x => x.methods.filter(m => m.available && num(m.pct)).map(m => m.pct)), lo = Math.min(...all), hi = Math.max(...all), X = v => 100 * (v - lo) / (hi - lo || 1);
  return `<div class="rows">${a.map(x => `<div class="row" style="grid-template-columns:82px minmax(0,1fr) 46px"><span>${esc(short(x.asset))}</span><div style="position:relative;height:12px">
    <i style="position:absolute;left:0;right:0;top:5.5px;height:1px;background:var(--line)"></i>
    ${x.methods.filter(m => m.available && num(m.pct) && m.method !== 'auto_blend').map(m => `<i title="${esc(nice(m.method))} ${pct(m.pct, 2)}" style="position:absolute;top:3px;left:calc(${X(m.pct)}% - 3px);width:6px;height:6px;border-radius:50%;background:var(--faint);opacity:.55"></i>`).join('')}
    ${num(x.blend_pct) ? `<i title="blend ${pct(x.blend_pct, 2)}" style="position:absolute;top:0;left:calc(${X(x.blend_pct)}% - 1px);width:2px;height:12px;background:var(--soft)"></i>` : ''}
    ${num(x.final_pct) ? `<i title="judged ${pct(x.final_pct, 2)}" style="position:absolute;top:1px;left:calc(${X(x.final_pct)}% - 5px);width:10px;height:10px;border-radius:50%;background:var(--accent)"></i>` : ''}</div><span class="v">${pct(x.final_pct, 1)}</span></div>`).join('')}</div>
    <p class="fx" style="margin-top:6px">● judged · | rule-based blend · ∘ the seven candidates · axis ${f(lo, 0)}–${f(hi, 0)}% a year</p>`;
}
function ballotPoints(v) { const top = v.top.filter(t => S.pc.has(t)).slice(0, 5); return Object.fromEntries([...top.map((t, k) => [t, Engine.BORDA[k]]), ...(v.bottom && S.pc.has(v.bottom) ? [[v.bottom, Engine.BOTTOM]] : [])]); }
function race(ev, reveal = null) {
  if (!on('vote')) return '<p class="note">The vote is switched off: no ballots, no shortlist.</p>';
  const voters = S.b.committee.ballots.filter(v => S.pc.has(v.voter)), n = reveal ?? voters.length, pts = Object.fromEntries(ev.ids.map(id => [id, 0]));
  voters.slice(0, n).forEach(v => { for (const [c, p] of Object.entries(ballotPoints(v))) pts[c] += p; });
  const max = Math.max(5, ...Object.values(ev.tally.points));
  return `<div class="race">${ev.tally.ranked.slice(0, 10).map(id => `<div class="rr ${ev.tally.shortlist.includes(id) && reveal === null ? 'sl' : ''}"><span>${ev.tally.shortlist.includes(id) && reveal === null ? '✓ ' : ''}${esc(mname(id))}</span><div class="t"><i style="width:${100 * Math.max(0, pts[id]) / max}%;--c:${FAM[famOf(id)]}"></i></div><span class="v">${pts[id]}</span></div>`).join('')}</div>${reveal !== null ? `<p class="fx">ballot ${n} of ${voters.length}</p>` : ''}`;
}
function ballotMatrix(ev) {
  if (!on('vote')) return '<p class="note">The vote is switched off.</p>';
  const cols = ev.tally.ranked, voters = S.b.committee.ballots.filter(v => S.pc.has(v.voter));
  const cell = p => p > 0 ? `color-mix(in srgb, var(--orange) ${12 + 16 * p}%, var(--card))` : p < 0 ? 'color-mix(in srgb, var(--red) 30%, var(--card))' : 'var(--card2)';
  return `<div style="overflow-x:auto"><div class="mx" style="grid-template-columns:128px repeat(${cols.length},minmax(30px,1fr));min-width:${128 + 32 * cols.length}px">
    <span></span>${cols.map(c => `<span class="vh ${ev.tally.shortlist.includes(c) ? 'sl' : ''}" title="${esc(mname(c))}${ev.tally.shortlist.includes(c) ? ', shortlisted' : ''}">${esc(mname(c))}</span>`).join('')}
    ${voters.map(v => { const p = ballotPoints(v); return `<span class="lab">${esc(mname(v.voter))}</span>${cols.map(c => `<span style="background:${c === v.voter ? 'transparent' : cell(p[c] || 0)}" title="${esc(mname(v.voter))} → ${esc(mname(c))}: ${p[c] || 0}">${p[c] ? p[c] : c === v.voter ? '·' : ''}</span>`).join('')}`; }).join('')}
    <span class="lab tot">Points</span>${cols.map(c => `<span class="tot">${ev.tally.points[c]}</span>`).join('')}</div></div>
    <p class="fx" style="margin-top:8px">Rows are voters, columns the candidates in final order; a dot marks an agent's own column (no self-votes); shortlisted names in bold.</p>`;
}
function composite(ev) {
  if (!on('vote')) return '<p class="note">Without the vote, candidates rank on the metric score alone.</p>';
  const w = S.b.committee.vote_weight ?? 0.5, pts = ev.tally.points, ids = ev.tally.ranked;
  const lo = Math.min(...ids.map(i => pts[i])), hi = Math.max(...ids.map(i => pts[i])), norm = i => hi - lo < 1e-12 ? 0.5 : (pts[i] - lo) / (hi - lo);
  const metric = i => ev.byId[i].vote.metric ?? 0;
  return `<div class="comp">${ids.map(i => `<div class="cp ${ev.tally.shortlist.includes(i) ? 'sl' : ''}"><span>${ev.tally.shortlist.includes(i) ? '✓ ' : ''}${esc(mname(i))}</span><div class="t"><i style="width:${100 * w * norm(i)}%;background:var(--orange)" title="vote ${f(w * norm(i), 3)}"></i><i style="width:${100 * (1 - w) * metric(i)}%;background:var(--blue)" title="metric ${f((1 - w) * metric(i), 3)}"></i></div><span class="v" style="text-align:right;color:var(--soft)">${f(w * norm(i) + (1 - w) * metric(i), 2)}</span></div>`).join('')}</div>
    <p class="fx" style="margin-top:8px"><span style="color:var(--orange)">■</span> ${f(100 * w, 0)}% vote (points scaled 0–1) + <span style="color:var(--blue)">■</span> ${f(100 * (1 - w), 0)}% metric score. The top five, adjusted to span at least three families, are shortlisted.${ev.tally.notes.length ? ' ' + esc(ev.tally.notes.join('; ')) + '.' : ''}</p>`;
}
function reviewMatrix(ev) {
  if (!on('peer_review')) return '<p class="note">Peer review is switched off.</p>';
  const ids = ev.ids, rv = S.b.committee.reviews.filter(r => S.pc.has(r.reviewer) && S.pc.has(r.reviewed));
  return `<div style="overflow-x:auto"><div class="mx" style="grid-template-columns:128px repeat(${ids.length},minmax(30px,1fr));min-width:${128 + 32 * ids.length}px"><span></span>${ids.map(c => `<span class="vh" title="${esc(mname(c))}">${esc(mname(c))}</span>`).join('')}
    ${ids.map(r => `<span class="lab">${esc(mname(r))}</span>${ids.map(c => { const x = rv.find(q => q.reviewer === r && q.reviewed === c); return x ? `<span data-rv="${esc(r)}|${esc(c)}" style="background:color-mix(in srgb, ${scoreCol(x.score)} 40%, var(--card));cursor:pointer" title="${esc(mname(r))} reviews ${esc(mname(c))}: ${f(x.score, 2)}">${f(x.score, 1).replace(/^0/, '')}</span>` : '<span></span>'; }).join('')}`).join('')}</div></div>
    <p class="fx" style="margin-top:8px">Rows review columns. Tap a score to read the review.</p><div id="rvtext"></div>`;
}
function techGrid(ev) {
  const list = S.b.ensembles;
  const items = list ? list.map(e => [e.method, e.score, e.offered, e.compliant, e.repair_moved_pct]) : S.meta.methods.ensembles.map(e => [e.id, null]);
  const max = Math.max(...items.map(x => x[1] || 0), 1e-9);
  return `<div class="tech-grid">${items.map(([m, sc, off, comp, moved]) => `<div class="tg ${m === S.tech ? 'on' : ''}" data-tech="${esc(m)}" style="cursor:pointer" title="${esc(ENS_FORMULA[m] || '')}"><b>${esc(cap(m))}${m === S.b.cio?.method ? ' ★' : ''}${m === S.b.cio?.rule_choice ? ' · rule' : ''}</b>${sc !== null ? `<div class="sc"><i style="width:${100 * sc / max}%"></i></div><span class="fx">${f(sc, 3)} · ${off ? 'offered' : comp ? 'withheld' : 'breaches'}${moved > 0.05 ? ` · ${pct(moved, 1)} moved` : ''}</span>` : ''}${ev.unavailable[m] ? `<span class="fx" style="color:var(--red)">unavailable in your workflow</span>` : ''}</div>`).join('')}</div>
    <p class="fx" style="margin-top:8px">★ the CIO's choice in this run · "rule" the deterministic rule's · tap one to use it.</p>`;
}
function dumbbells(ev) {
  const moved = i => { const a = ev.byId[i].proposal.weights, z = ev.byId[i].revised.weights; return 50 * Object.keys({...a, ...z}).reduce((s, k) => s + Math.abs((a[k] || 0) - (z[k] || 0)), 0); };
  const all = ev.tally.shortlist.filter(i => ev.byId[i]?.revised), sl = all.filter(i => moved(i) >= 0.5), kept = all.filter(i => moved(i) < 0.5);
  if (!all.length) return '<p class="note">No revisions in this workflow.</p>';
  return (kept.length ? `<p class="note" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${kept.map(i => av(i)).join('')} kept their portfolios (under 0.5% moved).</p>` : '') + sl.map(i => { const c = ev.byId[i], a = c.proposal.weights, z = c.revised.weights, keys = Object.keys({...a, ...z}).sort((x, y) => Math.abs((z[y] || 0) - (a[y] || 0)) - Math.abs((z[x] || 0) - (a[x] || 0))).slice(0, 4);
    const mx = Math.max(...keys.map(k => Math.max(a[k] || 0, z[k] || 0)), 0.01);
    return `<p style="font-size:13px;font-weight:600;margin:10px 0 4px;display:flex;gap:8px;align-items:center">${av(i)} ${esc(mname(i))} <span class="fx">${pct(moved(i), 1)} moved</span></p><div class="dumb">${keys.map(k => { const x0 = 100 * (a[k] || 0) / mx, x1 = 100 * (z[k] || 0) / mx;
      return `<div class="db"><span>${esc(short(k))}</span><div class="t"><s style="left:${Math.min(x0, x1)}%;width:${Math.abs(x1 - x0)}%;background:${x1 > x0 ? 'var(--green)' : 'var(--red)'}"></s><i style="left:${x0}%;background:var(--grey)"></i><i style="left:${x1}%;background:var(--orange)"></i></div><span class="v" style="text-align:right;font-size:12px;color:var(--soft)">${sgn(100 * ((z[k] || 0) - (a[k] || 0)), 1)}</span></div>`; }).join('')}</div>`; }).join('') + '<p class="fx" style="margin-top:6px">● grey before review · ● orange after</p>';
}
function highlight(text, spans) {
  if (!spans?.length) return esc(text);
  let out = '', at = 0;
  for (const s of spans) { out += esc(text.slice(at, s.start)) + `<mark class="${s.supported ? 'ok' : 'no'}">${esc(text.slice(s.start, s.end))}</mark>`; at = s.end; }
  return out + esc(text.slice(at));
}

// ============================================================ hero
function renderHero() {
  const b = S.b, c = b.cio;
  if (!c) {
    $('#h-title').innerHTML = 'No portfolio<br>met the policy.';
    $('#h-lede').textContent = `As of ${b.summary.as_of}, the committee met, but no blend of its candidates satisfied the investment policy, so the CIO escalated instead of recommending.`;
    $('#h-stats').innerHTML = [[`${(b.committee?.candidates || []).length}`, 'candidates'], [`${(b.committee?.candidates || []).filter(x => (x.revised || x.proposal)?.compliant).length}`, 'met the policy alone'], ['0', 'ensembles offered']].map(([v, l]) => `<div class="stat"><div class="big">${v}</div><p>${l}</p></div>`).join('');
    $('#h-ring').innerHTML = `<svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="120" fill="none" stroke="var(--line)" stroke-width="34"/><text x="150" y="158" text-anchor="middle" font-size="22" font-weight="600" fill="var(--soft)">Escalated</text></svg>`;
    $('#h-legend').innerHTML = ''; return;
  }
  $('#h-title').innerHTML = 'Fifteen agents.<br>One portfolio.';
  $('#h-lede').textContent = `As of ${b.summary.as_of}, the macro agent read ${nice(b.macro?.regime || 'no regime')}. Fifteen portfolio agents proposed, reviewed each other and voted; the CIO blended them with ${nice(c.method)}.`;
  $('#h-stats').innerHTML = [[pct(c.return_pct, 2), 'Expected return'], [pct(c.vol_pct, 2), 'Volatility'], [f(c.sharpe, 2), 'Sharpe ratio']].map(([v, l]) => `<div class="stat"><div class="big">${v}</div><p>${l}</p></div>`).join('');
  const g = groupsOf(c.weights);
  $('#h-ring').innerHTML = donut(c.weights, {center: `<text x="150" y="146" text-anchor="middle" font-size="44" font-weight="700" fill="var(--ink)">${f(100 * (g.equity || 0), 0)}%</text><text x="150" y="172" text-anchor="middle" font-size="14" fill="var(--soft)">equity</text>`});
  $('#h-legend').innerHTML = legend(c.weights);
}

// ============================================================ the pipeline map
const MAP = {W: 1170, H: 400, w: 150, h: 46};
const POS = {data: [8, 175], macro: [205, 80], cma_methods: [205, 285], cma_judge: [405, 175], covariance: [405, 320], pc: [605, 175],
  cro: [815, 14], peer_review: [815, 118], vote: [815, 222], revision: [815, 326], cio: [1012, 140], memo: [1012, 262]};
const EDGES = [['data', 'macro', 'FRED series'], ['data', 'cma_methods', 'returns, yields'], ['data', 'covariance', 'monthly returns'],
  ['macro', 'cma_judge', 'macro view'], ['cma_methods', 'cma_judge', 'candidates'], ['cma_judge', 'pc', '18 CMAs'], ['covariance', 'pc', 'covariance'],
  ['pc', 'cro', '15 proposals'], ['cro', 'peer_review', 'risk reports'], ['peer_review', 'vote', 'reviews'], ['vote', 'revision', 'shortlist'],
  ['revision', 'cio', 'candidates + tally'], ['cio', 'memo', 'decision']];
function activeEdges() {
  const present = id => id === 'data' || on(id);
  const preds = (v, seen = new Set()) => EDGES.filter(e => e[1] === v).flatMap(([u, , l]) => { if (seen.has(u)) return []; seen.add(u); return present(u) ? [[u, l, false]] : preds(u, seen).map(([p, , ]) => [p, l, true]); });
  const out = [], key = new Set();
  for (const v of ['data', ...ORDER]) if (present(v)) for (const [u, l, byp] of preds(v)) { const k = `${u}>${v}`; if (!key.has(k)) { key.add(k); out.push([u, v, l, byp]); } }
  return out;
}
function renderMap() {
  const cur = steps()[S.step], {w, h} = MAP;
  const path = (u, v) => { const [x1, y1] = POS[u], [x2, y2] = POS[v];
    // Agents stacked in one column (the committee, the CIO and its memo) connect top to bottom.
    if (Math.abs(x2 - x1) < w) { const a = x1 + w / 2, b = y1 + h, c = x2 + w / 2, d = y2, dy = Math.max(16, (d - b) / 2); return `M${a},${b} C${a},${b + dy} ${c},${d - dy} ${c},${d}`; }
    const a = x1 + w, b = y1 + h / 2, c = x2, d = y2 + h / 2, dx = Math.max(30, (c - a) / 2); return `M${a},${b} C${a + dx},${b} ${c - dx},${d} ${c},${d}`; };
  const wires = activeEdges().map(([u, v, l, byp]) => { const p = path(u, v), act = v === cur, [x1, y1] = POS[u], [x2, y2] = POS[v];
    return `<path class="wire ${act ? 'on' : ''} ${byp ? 'byp' : ''}" d="${p}"/>${act ? `<circle class="packet" r="5"><animateMotion dur="1.3s" repeatCount="indefinite" path="${p}"/></circle>` : ''}${act ? (Math.abs(x2 - x1) < w ? `<text class="wlab" x="${x1 + w / 2 + 8}" y="${(y1 + h + y2) / 2 + 4}" style="fill:var(--accent);font-weight:600">${esc(l)}</text>` : `<text class="wlab" x="${(x1 + w + x2) / 2}" y="${(y1 + y2) / 2 + h / 2 - 8}" text-anchor="middle" style="fill:var(--accent);font-weight:600">${esc(l)}</text>`) : ''}<path d="${p}" stroke="transparent" stroke-width="12" fill="none"><title>${esc(l)}${byp ? ' (rerouted around a switched-off agent)' : ''}</title></path>`; }).join('');
  const cols = '';
  const nodes = ['data', ...ORDER].map(id => { const [x, y] = POS[id], a = AG[id], st = stageOf(id), c = st ? st.c : 'var(--teal)', off = id !== 'data' && !on(id);
    const glyph = a.kind === 'llm' ? IC.spark : a.kind === 'script' ? IC.gear : a.kind === 'data' ? IC.data : IC.doc;
    return `<g class="mnode ${cur === id ? 'lit' : ''} ${off ? 'off' : ''}" data-node="${id}" tabindex="0" role="button" aria-label="${esc(a.name)}${off ? ', switched off' : ''}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13"/><rect x="${x}" y="${y}" width="5" height="${h}" rx="2" style="fill:${c};stroke:none"/>
      <svg x="${x + 13}" y="${y + 15}" width="16" height="16" style="color:${a.kind === 'llm' ? 'var(--orange)' : a.kind === 'script' ? 'var(--blue)' : 'var(--soft)'}">${glyph.replace('<svg ', '<svg width="16" height="16" ')}</svg>
      <text x="${x + 36}" y="${y + 28}" font-size="13" font-weight="600" fill="var(--ink)">${esc(a.name)}</text>${off ? `<text x="${x + w - 12}" y="${y + 29}" text-anchor="end" font-size="16" fill="var(--accent)">+</text>` : ''}</g>`; }).join('');
  $('#map').innerHTML = `<svg viewBox="0 0 ${MAP.W} ${MAP.H}" role="img" aria-label="The pipeline">${wires}${nodes}${cols}</svg>`;
  $('#maplegend').innerHTML = STAGES.map(st => `<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${st.c}"></i>${st.n} ${esc(st.name)}</span>`).join('')
    + `<span style="color:var(--orange)">${IC.spark}<b style="color:var(--soft);font-weight:400">LLM decides</b></span><span style="color:var(--blue)">${IC.gear}<b style="color:var(--soft);font-weight:400">script computes</b></span><span>hover a wire for its file · dashed: switched off, tap to add back</span>`;
  document.querySelectorAll('#map .mnode').forEach(g => {
    const id = g.dataset.node;
    const open = () => { if (id !== 'data' && !on(id) && AG[id].toggle) { toggleAgent(id, true); return; } openSheet({kind: 'agent', id}); };
    g.addEventListener('click', open);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    g.addEventListener('dragover', e => { const d = S.drag; if (d && ((d.t === 'role' && d.id === id) || (d.t === 'pc' && id === 'pc') || (d.t === 'ens' && id === 'cio'))) { e.preventDefault(); g.classList.add('drop'); } });
    g.addEventListener('dragleave', () => g.classList.remove('drop'));
    g.addEventListener('drop', e => { e.preventDefault(); g.classList.remove('drop'); dropOn(S.drag); });
  });
  const mapEl = $('#map');
  mapEl.ondragover = e => { if (S.drag?.t === 'role') e.preventDefault(); };
  mapEl.ondrop = e => { if (S.drag?.t === 'role') { e.preventDefault(); dropOn(S.drag); } };
}
function dropOn(d) { if (!d) return; if (d.t === 'pc') addPc(d.id); else if (d.t === 'ens') setTech(d.id); else if (d.t === 'role') toggleAgent(d.id, true); }

// ============================================================ the stage cards
function tileViz(st, ev) {
  const b = S.b;
  switch (st.id) {
    case 'macro': { const m = b.macro; if (!m) return ''; return `${m.dimensions.map(d => { const v = Math.max(-1, Math.min(1, d.score)); return `<div class="mbar"><span>${esc(cap(d.dimension).split(' ')[0])}</span><div class="mtrack"><span class="mid"></span><i style="left:${v < 0 ? 50 + 50 * v : 50}%;width:${50 * Math.abs(v)}%;background:var(--indigo)"></i></div></div>`; }).join('')}<span class="pillv" style="--c:var(--indigo)">${esc(cap(m.regime))} · ${f(m.confidence_score, 2)}</span>`; }
    case 'cma': { const v = b.cma.map(a => a.final_pct).filter(num), hi = Math.max(...v), lo = Math.min(...v, 0);
      return `<svg viewBox="0 0 180 64" role="img" aria-label="Judged returns">${b.cma.map((a, i) => { const hh = 56 * (a.final_pct - lo) / (hi - lo || 1); return `<rect x="${i * 10}" y="${62 - hh}" width="7" height="${hh}" rx="2" fill="${GC[S.groupOf[a.asset]] || 'var(--grey)'}"><title>${esc(short(a.asset))} ${pct(a.final_pct, 2)}</title></rect>`; }).join('')}</svg><span class="pillv" style="--c:var(--blue)">18 judged returns</span>`; }
    case 'risk': { const cv = b.covariance; if (!cv) return ''; return `<div class="heat">${cv.corr.flatMap(r => r.map(x => `<i style="background:color-mix(in srgb, ${x >= 0 ? 'var(--teal)' : 'var(--orange)'} ${Math.round(100 * Math.abs(x))}%, var(--card2))"></i>`)).join('')}</div><span class="pillv" style="--c:var(--teal)">${esc(cap(cv.method))}</span>`; }
    case 'pc': return `<div class="avs">${ev.ids.map(id => av(id, ev.tally.shortlist.includes(id) ? 'sl' : '')).join('')}</div><div class="slot"><b>${ev.ids.length} agents</b>drop a method here</div>`;
    case 'committee': return `<div class="big" style="font-size:30px;font-weight:600">${ev.ids.length} → ${ev.tally.shortlist.length || '–'}</div><span class="pillv" style="--c:var(--orange)">shortlisted</span>`;
    case 'cio': return b.cio && ev.result ? `<div class="cio-mini"><div style="width:52px;flex:none">${donut(ev.result.weights, {size: 64, thick: 12})}</div><div><b>${pct(ev.result.return_pct, 2)}</b><br><span class="note">${pct(ev.result.vol_pct, 2)} vol</span></div></div><div class="slot"><b>${esc(cap(S.tech))}</b>drop a technique</div>` : `<span class="pillv" style="--c:var(--red)">${b.cio ? 'unavailable' : 'escalated'}</span>`;
  }
  return '';
}
function renderRail(ev) {
  const cur = steps()[S.step];
  $('#rail').innerHTML = '<div class="flow"></div>' + STAGES.map(st => `<div class="tile ${cur && st.agents.includes(cur) ? 'lit' : ''}" data-stage="${st.id}" style="--c:${st.c}">
    <div class="tile-top"><span class="icon">${IC[st.icon]}</span><div><div class="tile-n">Stage ${st.n}</div><h3>${esc(st.name)}</h3></div></div>
    <div class="agents">${st.agents.map(id => `<button class="ag ${cur === id ? 'on' : ''} ${on(id) ? '' : 'off'}" data-ag="${id}" aria-label="${esc(AG[id].name)}">${AG[id].kind === 'llm' ? IC.spark : AG[id].kind === 'script' ? IC.gear : IC.doc}${esc(AG[id].name)}</button>`).join('')}</div>
    <div class="viz">${tileViz(st, ev)}</div></div>`).join('');
  document.querySelectorAll('#rail [data-ag]').forEach(x => x.onclick = () => openSheet({kind: 'agent', id: x.dataset.ag}));
  document.querySelectorAll('#rail .av').forEach(x => x.onclick = () => { const id = Object.keys(INIT).find(k => INIT[k] === x.textContent); if (id) openSheet({kind: 'cand', id}); });
  document.querySelectorAll('#rail .tile').forEach(t => {
    const ok = d => d && ((d.t === 'pc' && t.dataset.stage === 'pc') || (d.t === 'ens' && t.dataset.stage === 'cio') || (d.t === 'role' && stageOf(d.id)?.id === t.dataset.stage));
    t.addEventListener('dragover', e => { if (ok(S.drag)) { e.preventDefault(); t.classList.add('drop'); } });
    t.addEventListener('dragleave', () => t.classList.remove('drop'));
    t.addEventListener('drop', e => { e.preventDefault(); t.classList.remove('drop'); dropOn(S.drag); });
  });
}

// ============================================================ step through: transport + now playing
const steps = () => ORDER.filter(on);
function story(id, ev) {
  const b = S.b, m = b.macro, r = ev.result, cma = b.cma.filter(a => num(a.final_pct) && num(a.blend_pct));
  const shift = cma.reduce((s, a) => s + a.final_pct - a.blend_pct, 0) / (cma.length || 1);
  const rv = (b.committee?.reviews || []).filter(x => S.pc.has(x.reviewer) && S.pc.has(x.reviewed));
  const val = b.covariance?.validation.find(v => v.method === b.covariance.method);
  const comp = ev.ids.filter(i => ev.version(i).compliant).length;
  return {
    macro: ['Read the economy', m ? `Scripts score growth, inflation, policy and financial conditions from 62 indicators. The macro agent reads them and calls ${nice(m.regime)} at ${f(m.confidence_score, 2)} confidence, with a ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}% chance of recession in the next year.` : 'No macro view.'],
    cma_methods: ['Forecast every asset', `For each of the 18 asset classes, ${new Set(b.cma.flatMap(a => a.methods.map(x => x.method))).size - 1} forecasting methods produce a candidate return, and a confidence-weighted blend combines them. No model is involved yet.`],
    cma_judge: ['Judge the forecasts', `One LLM judge per asset weighs the candidates against the regime, valuations and signals, and must stay inside their range. On average they landed ${sgn(shift, 2)} points from the blend; ${cma.filter(a => a.final_pct < a.blend_pct - 0.005).length} of 18 were set lower.`],
    covariance: ['Choose a risk model', b.covariance ? `Five covariance estimators are scored on how well they forecast volatility out of sample. The agent picks ${nice(b.covariance.method)}${val ? `, error ${f(val.abs_log_error, 3)}` : ''}.` : ''],
    pc: ['Build the portfolios', `${ev.ids.length} agents each build a portfolio with their own method and write the case for it. ${comp} meet every policy limit on their own; the rest rely on the CIO to blend them in.`],
    cro: ['Report the risks', `A chief risk officer reads each portfolio's volatility, drawdown, tail loss and tracking error, and says which risk binds. ${comp} of ${ev.ids.length} pass every hard limit.`],
    peer_review: ['Review each other', `${rv.length} reviews: each agent critiques two others, one in its family and one outside, scoring them 0 to 1. Mean score ${f(rv.reduce((s, x) => s + x.score, 0) / (rv.length || 1), 2)}.`],
    vote: ['Vote', `${ev.tally.ballots} Borda ballots: five points down to one for each voter's top five, minus two for one flagged last. Blended with the metric score, the shortlist is ${ev.tally.shortlist.map(mname).join(', ') || 'empty'}.`],
    revision: ['Revise', `The ${ev.tally.shortlist.length || 0} shortlisted agents read their reviews and may change their portfolios; ${ev.tally.shortlist.filter(i => ev.byId[i]?.revised).length} did.`],
    cio: ['Decide', r ? `The CIO blends the candidates eight ways, keeps the blends inside the policy, and here uses ${nice(S.tech)}: ${pct(r.return_pct, 2)} expected return at ${pct(r.vol_pct, 2)} volatility${r.exact ? '' : ' (your what-if)'}.` : (ev.error || '')],
    memo: ['Explain it to the board', b.cio?.grounding ? `The CIO writes a memo for the trustees. ${b.cio.grounding.checked - b.cio.grounding.unsupported.length} of the ${b.cio.grounding.checked} figures in its write-up trace to the evidence it was given.` : 'The CIO writes the board memo.'],
  }[id] || [AG[id].name, ''];
}
function renderTransport(ev) {
  const ids = steps(), cur = ids[S.step];
  const [t, s] = cur ? story(cur, ev) : ['Press play', `${ids.length} agents, in order`];
  $('#transport').innerHTML = `<div class="tbtns"><button class="tb" id="tp" aria-label="Previous step" ${S.step <= 0 ? 'disabled' : ''}>${IC.prev}</button><button class="tb play" id="tplay" aria-label="${S.playing ? 'Pause' : 'Play'}">${S.playing ? IC.pause : IC.play}</button><button class="tb" id="tn" aria-label="Next step" ${S.step >= ids.length - 1 ? 'disabled' : ''}>${IC.next}</button></div>
    <p class="tcap"><b>${cur ? `${S.step + 1}. ` : ''}${esc(t)}</b> <span>${cur ? esc(AG[cur].name) : esc(s)}</span></p>
    <div class="tsegs">${ids.map((id, i) => `<button class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}" data-s="${i}" title="${esc(AG[id].name)}" aria-label="Step ${i + 1}: ${esc(AG[id].name)}"></button>`).join('')}</div>`;
  $('#tp').onclick = () => go(S.step - 1); $('#tn').onclick = () => go(S.step + 1);
  $('#tplay').onclick = () => (S.playing ? stopPlay() : startPlay());
  document.querySelectorAll('.tsegs button').forEach(x => x.onclick = () => go(+x.dataset.s));
}
function renderNow(ev) {
  const ids = steps(), cur = ids[S.step], el = $('#now');
  if (!cur) {
    el.innerHTML = `<div><span class="stepno">Step through the process</span><h3>Eleven agents, one after another.</h3><p class="story">Press play, or use ← and →. Each step lights the agent on the map, sends its files along the wires, and shows here what came in and what went out, with this run's own numbers.</p></div>
      <ol class="steplist">${ids.map((id, i) => { const st = stageOf(id); return `<li><button data-go="${i}" style="--c:${st.c}"><span class="sn">${i + 1}</span><span class="st">${esc(AG[id].name)}<small>${esc(st.name)}</small></span>${AG[id].kind === 'llm' ? IC.spark : AG[id].kind === 'script' ? IC.gear : IC.doc}</button></li>`; }).join('')}</ol>`;
    el.querySelectorAll('[data-go]').forEach(x => x.onclick = () => go(+x.dataset.go));
    return;
  }
  const st = stageOf(cur), [t, s] = story(cur, ev);
  el.innerHTML = `<div><span class="stepno">Step ${S.step + 1} of ${ids.length} · stage ${st.n}, ${esc(st.name)}</span><h3>${esc(t)}</h3><p class="story">${esc(s)}</p>
    <p style="margin-top:12px">${KIND_BADGE(AG[cur].kind)}</p><button class="play-btn open" data-open="${cur}">Open ${esc(AG[cur].name)}</button></div><div>${ioBody(cur, ev, true)}</div>`;
  el.querySelector('[data-open]').onclick = () => openSheet({kind: 'agent', id: cur, tab: 'io'});
}
function go(i) {
  const ids = steps(); S.step = Math.max(0, Math.min(ids.length - 1, i));
  const ev = evaluate(); renderMap(); renderRail(ev); renderTransport(ev); renderNow(ev);
}
function startPlay() { S.playing = true; if (S.step >= steps().length - 1) S.step = -1; go(S.step + 1); S.timer = setInterval(() => { if (S.step >= steps().length - 1) { stopPlay(); renderTransport(evaluate()); return; } go(S.step + 1); }, 4500); renderTransport(evaluate()); }
function stopPlay() { S.playing = false; clearInterval(S.timer); }

// ============================================================ dock: drag and drop
function renderDock() {
  const inRun = new Set((S.b.committee?.candidates || []).map(c => c.id));
  const roles = ORDER.filter(id => AG[id].toggle);
  $('#dock-roles').innerHTML = roles.map(id => `<div class="dk ${on(id) ? '' : 'out'}" draggable="true" data-t="role" data-id="${id}" role="button" tabindex="0" aria-pressed="${on(id)}" title="${on(id) ? 'In the workflow: tap to switch off' : 'Off: drag onto the pipeline or tap to switch on'}"><span class="av" style="--c:${stageOf(id).c}">${IC.spark.replace('<svg ', '<svg width="14" height="14" ')}</span>${esc(AG[id].name)}</div>`).join('');
  $('#dock-pc').innerHTML = S.meta.methods.pc.map(m => `<div class="dk ${S.pc.has(m.id) ? '' : 'out'}" draggable="${inRun.has(m.id)}" data-t="pc" data-id="${esc(m.id)}" role="button" tabindex="0" aria-pressed="${S.pc.has(m.id)}" title="${esc(firstSentence(m.doc))}">${av(m.id)}${esc(mname(m.id))}</div>`).join('');
  $('#dock-ens').innerHTML = S.meta.methods.ensembles.map(e => `<div class="dk tech ${S.tech === e.id ? 'sel' : ''}" draggable="true" data-t="ens" data-id="${esc(e.id)}" role="button" tabindex="0" aria-pressed="${S.tech === e.id}" title="${esc(ENS_FORMULA[e.id] || '')}"><span class="av" style="--c:var(--pink)">${esc(cap(e.id).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())}</span>${esc(cap(e.id))}</div>`).join('');
  document.querySelectorAll('.dk').forEach(d => {
    d.addEventListener('dragstart', e => { S.drag = {t: d.dataset.t, id: d.dataset.id}; e.dataTransfer.setData('text/plain', d.dataset.id); e.dataTransfer.effectAllowed = 'copy';
      const target = d.dataset.t === 'pc' ? 'pc' : d.dataset.t === 'ens' ? 'cio' : d.dataset.id;
      document.querySelector(`.mnode[data-node="${target}"]`)?.classList.add('drop'); });
    d.addEventListener('dragend', () => { S.drag = null; document.querySelectorAll('.drop').forEach(t => t.classList.remove('drop')); });
    const act = () => { if (d.dataset.t === 'pc') togglePc(d.dataset.id); else if (d.dataset.t === 'ens') setTech(d.dataset.id); else toggleAgent(d.dataset.id, !on(d.dataset.id)); };
    d.addEventListener('click', act);
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });
}
function addPc(id) { if (!S.b.committee?.candidates.some(c => c.id === id)) return toast(`${mname(id)} did not run in ${runName(S.runId)}`); if (S.pc.has(id)) return toast(`${mname(id)} is already a portfolio agent`); S.pc.add(id); S.step = -1; toast(`${mname(id)} joined the portfolio agents`); render(); }
function togglePc(id) { if (S.pc.has(id)) { S.pc.delete(id); S.step = -1; toast(`${mname(id)} left: the vote recounts without it`); render(); } else addPc(id); }
function setTech(id) { S.tech = id; toast(`The CIO now combines with ${nice(id)}`); render(); }
function toggleAgent(id, want) { if (!AG[id]?.toggle) return; if (want) S.off.delete(id); else S.off.add(id); S.step = -1; toast(`${AG[id].name} ${want ? 'joined the pipeline' : 'switched off: its inputs flow straight on'}`); render(); }

// ============================================================ bento: how they decide
function renderBento(ev) {
  const b = S.b, rv = (b.committee?.reviews || []).filter(r => S.pc.has(r.reviewer) && S.pc.has(r.reviewed)), m = b.macro, last = m?.history?.[m.history.length - 1];
  const cma = b.cma.filter(a => num(a.final_pct) && num(a.blend_pct)), shift = cma.reduce((s, a) => s + a.final_pct - a.blend_pct, 0) / (cma.length || 1);
  const g = b.cio?.grounding;
  const risk = ev.ids.map(i => [mname(i), ev.byId[i].risk.score || 0, ev.version(i).compliant ? 'var(--green)' : 'var(--red)']).sort((x, z) => z[1] - x[1]);
  $('#bento').innerHTML = `
    <div class="bx w3" data-open="vote"><p class="k">Borda vote</p><h3>${on('vote') ? `${esc(mname(ev.tally.ranked[0]))} leads with ${ev.tally.points[ev.tally.ranked[0]]} points.` : 'The vote is off.'}</h3><div id="race">${race(ev, S.race)}</div><button class="play-btn" id="recount">Count the ballots one by one</button></div>
    <div class="bx w3" data-open="peer_review"><p class="k">Peer review</p><div class="big">${rv.length ? f(rv.reduce((s, x) => s + x.score, 0) / rv.length, 2) : '–'}</div><p class="k">mean score across ${rv.length} reviews</p><div class="fig" style="max-width:440px;margin:0 auto;width:100%">${reviewRing(ev, 400)}</div><p class="fx"><span style="color:var(--blue)">—</span> ≥ 0.7 · <span style="color:var(--grey)">—</span> 0.4–0.7 · <span style="color:var(--orange)">—</span> below 0.4</p></div>
    <div class="bx w6" data-open="vote" data-tab="judging"><p class="k">Every ballot</p><h3>Who voted for whom.</h3>${ballotMatrix(ev)}</div>
    <div class="bx w3" data-open="vote" data-tab="judging"><p class="k">From points to the shortlist</p><h3>Vote plus metric.</h3>${composite(ev)}</div>
    <div class="bx w3" data-open="cma_judge"><p class="k">18 forecast judges</p><div class="big">${sgn(shift, 2)}<span style="font-size:20px"> pp</span></div><p class="k">from the rule-based blend, on average</p>${judgeStrips(10)}</div>
    <div class="bx w3" data-open="macro"><p class="k">Macro agent against its rule</p>${m ? `<div class="vs" style="margin-top:6px"><div class="side"><p>The rule</p><div class="big">${esc(cap(last?.regime))}</div><p>confidence ${f(last?.confidence, 2)}</p></div><span class="vsmid">${last?.regime === m.regime ? 'agrees' : 'overrides'}</span><div class="side"><p>The agent</p><div class="big">${esc(cap(m.regime))}</div><p>confidence ${f(m.confidence_score, 2)}</p></div></div><p class="k" style="margin-top:8px">${esc(m.qualifier || '')}</p><div style="margin-top:6px">${rows(m.dimensions.map(d => [cap(d.dimension), d.score, d.score >= 0 ? 'var(--green)' : 'var(--orange)']), {max: 1, d: 2, unit: ''})}</div><p class="fx">the four dimension scores the rule and the agent both read</p>` : '<p class="note">No macro view.</p>'}</div>
    <div class="bx w3" data-open="cro"><p class="k">Risk officer</p><h3>${ev.ids.filter(i => ev.version(i).compliant).length} of ${ev.ids.length} pass every limit.</h3>${rows(risk.slice(0, 8), {max: 1, d: 2, unit: ''})}<p class="fx">risk score · <span style="color:var(--green)">■</span> inside the policy · <span style="color:var(--red)">■</span> breaches it</p></div>
    <div class="bx w3" data-open="revision"><p class="k">Revision after review</p><h3>What the shortlist changed.</h3>${dumbbells(ev)}</div>
    <div class="bx w3" data-open="memo"><p class="k">Figure check</p>${g ? `<div style="width:150px;margin:6px auto">${gauge(g.checked - g.unsupported.length, g.checked, {size: 150, label: 'traced', c: 'var(--green)', fmt: v => `${v}/${g.checked}`})}</div><p class="k">figures in the CIO’s write-up that trace to the evidence it was given${g.source === 'recomputed' ? ' (checked by the explorer)' : ''}</p>${b.cio.rule_choice ? `<div class="guard">${IC.shield}<span>${b.cio.rule_choice === b.cio.method ? 'The CIO agreed with the deterministic rule.' : `The rule would have chosen ${esc(nice(b.cio.rule_choice))}; the CIO explained why it did not.`}</span></div>` : ''}` : '<p class="note">No board memo.</p>'}</div>
    <div class="bx w6 wide" data-open="cio"><p class="k">The CIO's choice</p><h3>${esc(cap(S.tech))}${S.tech === b.cio?.method ? ', as in the run.' : ', your pick.'}</h3>${techGrid(ev)}</div>`;
  document.querySelectorAll('#bento [data-open]').forEach(x => x.addEventListener('click', e => { if (e.target.closest('button, .tg, .av, [data-rv]')) return; openSheet({kind: 'agent', id: x.dataset.open, tab: x.dataset.tab || 'judging'}); }));
  document.querySelectorAll('#bento .tg').forEach(x => x.onclick = () => setTech(x.dataset.tech));
  $('#recount').onclick = () => {
    const n = (S.b.committee?.ballots || []).filter(v => S.pc.has(v.voter)).length; S.race = 0;
    const tick = () => { S.race += 1; $('#race').innerHTML = race(evaluate(), S.race); if (S.race < n) setTimeout(tick, 320); else { S.race = null; $('#race').innerHTML = race(evaluate()); } };
    tick();
  };
}

// ============================================================ what-if
const PRESETS = [
  ['Without the return forecasters', () => ['max_sharpe', 'black_litterman', 'resampled_efficient_frontier'].forEach(id => S.pc.delete(id))],
  ['No peer review, no vote', () => { S.off.add('peer_review'); S.off.add('vote'); }],
  ['Only risk-based methods', () => { for (const c of S.b.committee?.candidates || []) if (c.category !== 'risk_structured' && c.category !== 'heuristic') S.pc.delete(c.id); }],
  ['CIO takes a simple average', () => { S.tech = 'simple_average'; }],
];
function changes(ev) {
  const b = S.b, out = [], runIds = (b.committee?.candidates || []).map(c => c.id);
  const removed = runIds.filter(i => !S.pc.has(i)), offs = [...S.off];
  if (removed.length) out.push(['var(--red)', '−', `Portfolio agents removed: ${removed.map(mname).join(', ')}`]);
  if (offs.length) out.push(['var(--grey)', '○', `Switched off: ${offs.map(i => AG[i].name).join(', ')}; their inputs flow straight on`]);
  const before = b.committee?.shortlist || [], after = ev.tally.shortlist;
  const inS = after.filter(i => !before.includes(i)), outS = before.filter(i => !after.includes(i));
  if (inS.length || outS.length) out.push(['var(--orange)', '↻', `Shortlist ${inS.length ? `gains ${inS.map(mname).join(', ')}` : ''}${inS.length && outS.length ? ' and ' : ''}${outS.length ? `loses ${outS.map(mname).join(', ')}` : ''}`]);
  if (S.tech !== b.cio?.method) out.push(['var(--pink)', '★', `The CIO combines with ${nice(S.tech)} instead of ${nice(b.cio?.method)}`]);
  for (const [t, why] of Object.entries(ev.unavailable)) if (t === S.tech) out.push(['var(--red)', '!', `${cap(t)}: ${why}`]);
  return out;
}
function groupDiff(a, z) {
  const ga = groupsOf(a), gz = groupsOf(z);
  return `<div class="gdiff">${GROUPS.map(k => `<div class="gd"><span>${GN[k]}</span><div class="t"><b style="width:${100 * (ga[k] || 0)}%;background:${GC[k]}"></b><em style="width:${100 * (gz[k] || 0)}%;background:${GC[k]}"></em></div><span class="v">${pct(100 * (gz[k] || 0), 0)} <span style="color:${(gz[k] || 0) >= (ga[k] || 0) ? 'var(--green)' : 'var(--red)'}">${sgn(100 * ((gz[k] || 0) - (ga[k] || 0)), 0)}</span></span></div>`).join('')}</div><p class="fx">pale: the run before its policy adjustment · solid: your committee</p>`;
}
function renderWhatIf(ev) {
  const b = S.b, r = ev.result, el = $('#whatif-body');
  const run = b.cio && r && !r.exact ? Engine.baseline(b, S.meta.benchmark) : b.cio;
  const chg = (k, d = 2, good = 1) => { if (!run || r.exact) return ''; const x = r[k] - run[k]; if (Math.abs(x) < 0.005) return ''; return `<span class="chg ${good === 0 ? 'neu' : (x > 0) === (good > 0) ? 'up' : 'down'}">${sgn(x, d)}</span>`; };
  const presets = `<p class="k" style="font-size:14px;color:var(--soft)">Try</p><div class="presets">${PRESETS.map(([n], i) => `<button class="preset" data-p="${i}">${esc(n)}</button>`).join('')}<button class="preset" id="wreset">Reset to the run</button></div>`;
  const ch = changes(ev);
  const chHtml = ch.length ? `<div class="changes">${ch.map(([c, i, t]) => `<div class="chg-row"><i style="--c:${c}">${i}</i><span>${esc(t)}</span></div>`).join('')}</div>` : '<p class="note">Nothing changed yet. Tap agents in the dock above, or try a preset.</p>';
  if (!r) { el.innerHTML = `<div class="wcard"><h3 style="font-size:24px">${esc(ev.error)}</h3>${chHtml}${presets}</div><div class="wcard"><p class="note">Bring agents back, or reset.</p></div>`; bindPresets(); return; }
  const checks = [
    [r.compliant ? 'var(--green)' : 'var(--red)', r.compliant ? '✓' : '!', r.compliant ? 'Inside the policy limits checked here' : r.violations.join(' · ')],
    ...(r.exact && r.moved > 0.05 ? [['var(--grey)', 'i', `The CIO moved ${pct(r.moved, 1)} of the portfolio to meet the 8% volatility floor.`]] : []),
    ...(!r.exact && !r.compliant ? [['var(--grey)', 'i', `${run.repaired ? `The run\u2019s own blend also started at ${pct(run.vol_pct, 2)}. ` : ''}The CIO would next shift weight toward peer-approved portfolios to bring it into the band.`]] : []),
    ...(!r.exact ? [['var(--grey)', 'i', 'Recomputed in the page from this run’s forecasts, risk model and ballots. No agent re-runs; drawdown is not re-tested.']] : []),
  ];
  el.innerHTML = `<div class="wcard" style="align-items:center"><div style="width:min(100%,320px)">${donut(r.weights, {ghost: r.exact ? null : run?.weights, center: `<text x="150" y="146" text-anchor="middle" font-size="40" font-weight="700" fill="var(--ink)">${pct(r.return_pct, 1)}</text><text x="150" y="170" text-anchor="middle" font-size="13" fill="var(--soft)">${r.exact ? 'as the run decided' : 'your committee'}</text>`})}</div>
      <div class="chips">${legend(r.weights)}</div>${r.exact ? '' : '<p class="note">Outer ring: the run, before the CIO\u2019s policy adjustment.</p>'}${r.exact ? '' : `<div style="width:100%">${groupDiff(run.weights, r.weights)}</div>`}</div>
    <div class="wcard"><h3 style="font-size:24px">${r.exact ? 'As the run decided.' : 'Your what-if.'}</h3>
      <div class="deltas">${[['return_pct', 'Expected return', 2, 1], ['vol_pct', 'Volatility', 2, 0], ['te_pct', 'Tracking error vs 60/30/10', 2, -1], ['sharpe', 'Sharpe ratio', 2, 1]].map(([k, l, d, g2]) => `<div class="dl"><div class="big">${k === 'sharpe' ? f(r[k], 2) : pct(r[k], 2)}${chg(k, d, g2)}</div><p>${l}</p></div>`).join('')}</div>
      <div class="checks">${checks.map(([c, i, t]) => `<div class="ck"><i style="--c:${c}">${i}</i><span>${esc(t)}</span></div>`).join('')}</div>
      <p class="k" style="font-size:14px;color:var(--soft)">What changed</p>${chHtml}${presets}</div>`;
  bindPresets();
}
function bindPresets() {
  document.querySelectorAll('[data-p]').forEach(x => x.onclick = () => { reset(); PRESETS[+x.dataset.p][1](); render(); toast(PRESETS[+x.dataset.p][0]); });
  const r = $('#wreset'); if (r) r.onclick = () => { reset(); render(); toast('Back to the run as it was'); };
}

// ============================================================ sheets: method, inputs and outputs, judging
function openSheet(s) { S.sheet = s; S.tab = s.tab || 'method'; renderSheet(); $('#scrim').hidden = false; $('#sheet').hidden = false; $('#sheet .close')?.focus(); }
function closeSheet() { S.sheet = null; $('#scrim').hidden = true; $('#sheet').hidden = true; }
const fileCard = (name, body, note = '') => `<div class="file"><span class="fn">${esc(name)}</span>${body}${note ? `<span class="fx">${esc(note)}</span>` : ''}</div>`;
const pair = (L, R) => `<div class="io"><div class="files">${L}</div><div class="arrow">${IC.arrow}</div><div class="files">${R}</div></div>`;
function ioBody(id, ev, compact = false) {
  const b = S.b, m = b.macro, c = b.cio, n = compact ? 8 : 18;
  switch (id) {
    case 'macro': return m ? pair(fileCard('62 indicators → 4 scores', rows(m.dimensions.map(d => [cap(d.dimension), d.score, d.score >= 0 ? 'var(--green)' : 'var(--orange)']), {max: 1, d: 2, unit: ''}), 'z-scores against 20 years of history')
      + (compact ? '' : m.dimensions.map(d => fileCard(`${cap(d.dimension)}: strongest indicators`, rows([...d.indicators].sort((a, z) => Math.abs(z.score || 0) - Math.abs(a.score || 0)).slice(0, 5).map(i => [i.name, i.score || 0, (i.score || 0) >= 0 ? 'var(--green)' : 'var(--orange)']), {max: 3, d: 2, unit: ''}))).join('')),
      fileCard('macro-view.json', `<div style="display:flex;gap:16px;align-items:center"><div style="width:110px;flex:none">${gauge(m.confidence_score, 1, {size: 110, label: 'confidence', c: 'var(--indigo)'})}</div><div><div class="big">${esc(cap(m.regime))}</div><p class="note">${esc(m.qualifier || '')}</p><p class="note">recession ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}% in a year</p></div></div>`)
      + (compact ? '' : fileCard('The narrative', `<p class="excerpt">${esc(clip(m.narrative, 900))}</p>`))) : '';
    case 'cma_methods': return pair(fileCard('History, yields, valuations', '<p class="note">Monthly returns from 1993, Treasury yields, credit spreads, CAPE and payout yields, inflation expectations.</p>'), fileCard('cma_methods.json × 18', judgeStrips(n), 'each candidate is a grey dot; the blend is the line'));
    case 'cma_judge': return pair(fileCard('Seven candidates per asset', judgeStrips(n)), fileCard('cma.json × 18: judged minus blend', rows(b.cma.slice(0, n).map(x => [short(x.asset), x.final_pct - x.blend_pct, x.final_pct < x.blend_pct ? 'var(--orange)' : 'var(--blue)']), {d: 2, unit: ''}), 'points a year'));
    case 'covariance': return pair(fileCard('Five estimators, scored out of sample', rows((b.covariance?.validation || []).map(v => [cap(v.method), v.abs_log_error, v.method === b.covariance.method ? 'var(--accent)' : 'var(--grey)']), {d: 3, unit: ''}), 'mean |log(realised / forecast)|; lower is better'),
      fileCard(`covariance.json: ${cap(b.covariance?.method)}`, `<div class="heat">${(b.covariance?.corr || []).flatMap(r => r.map(x => `<i style="background:color-mix(in srgb, ${x >= 0 ? 'var(--teal)' : 'var(--orange)'} ${Math.round(100 * Math.abs(x))}%, var(--card))"></i>`)).join('')}</div>`, 'correlations: teal together, orange opposite') + (compact ? '' : fileCard('Volatility by asset', rows(Object.entries(b.covariance?.vols_pct || {}).sort((a, z) => z[1] - a[1]).map(([a, v]) => [short(a), v, GC[S.groupOf[a]]]), {d: 1}))));
    case 'pc': { const comp = ev.ids.filter(i => ev.version(i).compliant).length;
      const L = fileCard('cma.json × 18', rows(b.cma.slice(0, n).map(a => [short(a.asset), a.final_pct, GC[S.groupOf[a.asset]]]), {d: 1})) + fileCard('covariance.json', `<b>${esc(cap(b.covariance?.method))}</b>`);
      const R = fileCard(`pc_proposal.json × ${ev.ids.length}`, `<div class="kv"><div><b>${ev.ids.length}</b><span>portfolios</span></div><div><b>${comp}</b><span>inside every limit</span></div><div><b>${ev.ids.length - comp}</b><span>break one</span></div></div>${compact ? '' : `<div class="avs" style="margin-top:10px">${ev.ids.map(i => av(i)).join('')}</div>`}`);
      return pair(L, R) + (compact ? '' : `<div class="file" style="margin-top:12px"><span class="fn">Where each portfolio lands</span>${scatter(ev)}</div>`); }
    case 'cro': return pair(fileCard(`pc_proposal.json × ${ev.ids.length}`, `<div class="avs">${ev.ids.map(i => av(i)).join('')}</div>`, 'each portfolio’s weights and its backtest'), fileCard('cro_report × 15: risk scores', rows(ev.ids.map(i => [mname(i), ev.byId[i].risk.score || 0, ev.version(i).compliant ? 'var(--green)' : 'var(--red)']).sort((x, z) => z[1] - x[1]).slice(0, n), {max: 1, d: 2, unit: ''}), 'green: inside every limit · red: breaks one')) + (compact ? '' : `<div class="file" style="margin-top:12px"><span class="fn">Where each portfolio lands</span>${scatter(ev)}</div>`);
    case 'peer_review': return pair(fileCard('Proposals and risk reports', `<div class="avs">${ev.ids.map(i => av(i)).join('')}</div>`, 'two reviews per agent'), fileCard('peer_review × 30', reviewRing(ev, 260)));
    case 'vote': return pair(fileCard('Ballots', `<div class="big">${ev.tally.ballots}</div><p class="note">top five each, 5 to 1 points; one flag, −2</p>`), fileCard('vote_tally.json', race(ev)));
    case 'revision': return pair(fileCard('The shortlist and its reviews', `<div class="avs">${ev.tally.shortlist.map(i => av(i, 'sl')).join('')}</div>`), fileCard('pc_proposal-revised.json', dumbbells(ev)));
    case 'cio': return pair(fileCard('Candidates, tally, risk reports, reviews', compact ? `<p class="note">${ev.ids.length} candidates · 8 ways to combine them</p>` : techGrid(ev)), fileCard(ev.result?.exact ? 'cio_decision.json' : 'your what-if', ev.result ? `<div style="width:170px;margin:auto">${donut(ev.result.weights, {size: 170, thick: 24})}</div><div class="kv"><div><b>${pct(ev.result.return_pct, 2)}</b><span>return</span></div><div><b>${pct(ev.result.vol_pct, 2)}</b><span>volatility</span></div><div><b>${pct(ev.result.te_pct, 2)}</b><span>tracking error</span></div></div>${compact ? '' : weightRows(ev.result.weights)}` : `<p class="note">${esc(ev.error || '')}</p>`));
    case 'memo': { const g = c?.grounding; return pair(fileCard('cio_decision.json', c ? `<p class="excerpt">${esc(clip(c.memo?.[0]?.items?.[0]?.text, compact ? 260 : 700))}</p>` : '<p class="note">No decision.</p>'), fileCard('Figures traced', g ? `<div style="width:120px">${gauge(g.checked - g.unsupported.length, g.checked, {size: 120, label: 'traced', c: 'var(--green)', fmt: v => `${v}/${g.checked}`})}</div>` : '<p class="note">–</p>')); }
  }
  return '';
}
function methodBody(id, ev) {
  const b = S.b, a = AG[id], arch = S.meta.architecture.stages.flatMap(x => x.agents).find(x => x.id === a.arch);
  const t = b.timing?.[{cma_judge: 'cma', cma_methods: 'cma', cro: 'committee', peer_review: 'committee', vote: 'committee', revision: 'committee', memo: 'cio'}[id] || id];
  const tier = arch?.tier ? (arch.tier === 'opus' ? 'Claude Opus' : 'Claude Sonnet') : null;
  const sw = a.toggle ? `<label class="toggle"><input type="checkbox" id="sw" ${on(id) ? 'checked' : ''}><span class="sw"></span><span>Include in the workflow</span></label>` : '';
  const pcList = id === 'pc' ? `<p class="k" style="margin-top:16px;font-size:14px;color:var(--soft)">The ${ev.ids.length} agents in your workflow · tap one</p><div class="tech-grid" style="margin-top:8px">${ev.ids.map(i => { const mm = S.meta.methods.pc.find(x => x.id === i); return `<div class="tg" data-cand="${esc(i)}" style="cursor:pointer"><span style="display:flex;gap:8px;align-items:center">${av(i)}<b>${esc(mname(i))}</b></span><span class="fx">${esc(FAMN[mm?.category] || '')} · ${esc(mm?.reference || '')}</span></div>`; }).join('')}</div>` : '';
  return `<p class="role">${esc(arch?.role || a.how?.[1] || '')}</p>
    <div class="how"><div><b style="color:var(--blue)">${IC.gear}Computed</b><p>${esc(a.how?.[0] || '')}</p></div><div><b style="color:var(--orange)">${IC.spark}Judged</b><p>${esc(a.how?.[1] || '')}</p></div><div><b style="color:var(--green)">${IC.shield}Checked</b><p>${esc(a.how?.[2] || '')}</p></div></div>
    ${a.formula ? `<div class="formula">${esc(a.formula)}</div>` : ''}
    <div class="kv">${tier ? `<div><b>${tier}</b><span>model</span></div>` : ''}${t ? `<div><b>${t.calls}</b><span>model calls in this stage</span></div>` : ''}${arch?.contract ? `<div><b style="font-size:14px">${esc(arch.contract)}</b><span>writes</span></div>` : ''}</div>
    ${(arch?.skills || []).length ? `<details class="more"><summary>Skills it is built on (${arch.skills.length})</summary>${arch.skills.map(k => `<p><b>${esc(cap(k.id))}.</b> ${esc(k.summary || '')}</p>`).join('')}</details>` : ''}${sw}${pcList}`;
}
function judgingBody(id, ev) {
  const b = S.b, m = b.macro;
  switch (id) {
    case 'macro': { const last = m?.history?.[m.history.length - 1]; return m ? `<div class="vs"><div class="side"><p>The rule</p><div class="big">${esc(cap(last?.regime))}</div><p>${f(last?.confidence, 2)}</p></div><span class="vsmid">${last?.regime === m.regime ? 'agrees' : 'overrides'}</span><div class="side"><p>The agent</p><div class="big">${esc(cap(m.regime))}</div><p>${f(m.confidence_score, 2)}</p></div></div>${Object.entries(m.rationales || {}).map(([d, r]) => `<details class="more"><summary>${esc(cap(d))}</summary><p>${esc(r)}</p></details>`).join('')}` : ''; }
    case 'cma_judge': { const pick = b.cma.slice().sort((x, z) => Math.abs(z.final_pct - z.blend_pct) - Math.abs(x.final_pct - x.blend_pct))[0];
      return `${judgeStrips(18)}${pick ? `<p class="k" style="margin-top:14px;font-size:14px;color:var(--soft)">The biggest call: ${esc(pick.name)}, ${pct(pick.blend_pct, 2)} → ${pct(pick.final_pct, 2)}</p><p class="excerpt">${esc(clip(pick.rationale, 900))}</p>` : ''}`; }
    case 'covariance': return rows((b.covariance?.validation || []).map(v => [cap(v.method), v.abs_log_error, v.method === b.covariance.method ? 'var(--accent)' : 'var(--grey)']), {d: 3, unit: ''}) + `<p class="excerpt">${esc(clip(b.covariance?.rationale, 900))}</p>`;
    case 'cro': return `${rows(ev.ids.map(i => [mname(i), ev.byId[i].risk.score || 0, ev.version(i).compliant ? 'var(--green)' : 'var(--red)']).sort((x, z) => z[1] - x[1]), {max: 1, d: 2, unit: ''})}${ev.ids.slice(0, 15).map(i => `<details class="more"><summary>${esc(mname(i))}: what binds</summary><p>${esc(clip(ev.byId[i].risk.commentary, 700))}</p></details>`).join('')}`;
    case 'peer_review': return `<div style="max-width:380px;margin:0 auto 14px">${reviewRing(ev, 340)}</div>${reviewMatrix(ev)}`;
    case 'vote': return `<p class="k" style="font-size:15px;font-weight:600;margin-bottom:8px">Every ballot</p>${ballotMatrix(ev)}<p class="k" style="font-size:15px;font-weight:600;margin:18px 0 8px">From points to the shortlist</p>${composite(ev)}`;
    case 'revision': return dumbbells(ev);
    case 'cio': return `${techGrid(ev)}${b.cio ? `<p class="excerpt" style="margin-top:14px">${esc(clip(b.cio.rationale, 1200))}</p>` : ''}`;
    case 'memo': { const c = b.cio; if (!c) return '<p class="note">No memo.</p>'; const g = c.grounding;
      return `${g ? `<div style="display:flex;gap:16px;align-items:center"><div style="width:110px">${gauge(g.checked - g.unsupported.length, g.checked, {size: 110, label: 'traced', c: 'var(--green)', fmt: v => `${v}/${g.checked}`})}</div><p class="note"><mark class="ok">underlined</mark> figures trace to the evidence; <mark class="no">orange</mark> ones do not.</p></div>${g.unsupported.length ? `<p class="note" style="margin-top:10px">Not traced: ${g.unsupported.map(t => `<mark class="no">“${esc(t.trim().replace(/,$/, ''))}”</mark>`).join(' · ')}</p>` : ''}` : ''}
        <div class="memo">${c.memo.map(s => `<h4>${esc(s.title)}</h4>${s.items.map(i => `<p>${highlight(i.text, i.spans)}</p>`).join('')}`).join('')}${c.beyond_memo?.length ? `<p class="note" style="margin-top:26px">Also checked, outside the memo:</p>${c.beyond_memo.filter(s => s.items.length).map(s => `<h4>${esc(s.title)}</h4>${s.items.map(i => `<p>${highlight(i.text, i.spans)}</p>`).join('')}`).join('')}` : ''}</div>`; }
  }
  return '<p class="note">Nothing to judge here.</p>';
}
function candBody(id, ev) {
  const b = S.b, mm = S.meta.methods.pc.find(x => x.id === id) || {}, c = ev.byId[id], p = ev.version(id);
  if (S.tab === 'method') return `<p class="role">${esc(mm.doc || '')}</p><div class="formula">${esc(PC_FORMULA[id] || '')}</div>
    <div class="kv"><div><b>${esc(FAMN[mm.category] || '')}</b><span>family</span></div><div><b>${mm.uses_cmas ? 'Yes' : 'No'}</b><span>uses return forecasts</span></div><div><b style="font-size:14px">${esc(mm.reference || '')}</b><span>reference</span></div></div>
    ${id === 'pc_researcher' && b.research ? `<p class="k" style="margin-top:14px;font-size:14px;color:var(--soft)">What the researcher proposed: <b style="color:var(--ink)">${esc(b.research.method_name)}</b> (${esc(b.research.reference)})</p><p class="excerpt">${esc(clip(b.research.objective, 500))}</p>` : ''}
    <div class="guard">${IC.shield}<span>A script computes these weights; the agent argues for them and can only change them by revising after peer review.</span></div>
    <details class="more"><summary>The agent's case in ${esc(runName(S.runId))}</summary><p>${esc(clip(p.rationale, 1800))}</p></details>`;
  if (S.tab === 'io') return pair(fileCard('cma.json × 18', rows(b.cma.map(a => [short(a.asset), a.final_pct, GC[S.groupOf[a.asset]]]), {d: 1})) + fileCard('covariance.json', `<b>${esc(cap(b.covariance?.method))}</b>`),
    fileCard(`pc_proposal.json${p === c.revised ? ' (revised)' : ''}`, `<div style="width:170px;margin:auto">${donut(p.weights, {size: 170, thick: 24})}</div><div class="kv"><div><b>${pct(p.return_pct, 2)}</b><span>return</span></div><div><b>${pct(p.vol_pct, 2)}</b><span>volatility</span></div><div><b>${f(p.effective_n, 1)}</b><span>effective assets</span></div></div>${p.compliant ? '<div class="guard">' + IC.shield + '<span>Meets every policy limit on its own.</span></div>' : `<p class="note" style="color:var(--red);margin-top:8px">${(p.violations || []).map(esc).join('<br>')}</p>`}${weightRows(p.weights)}`));
  const got = b.committee.reviews.filter(r => r.reviewed === id && S.pc.has(r.reviewer));
  const votes = b.committee.ballots.filter(v => S.pc.has(v.voter)).map(v => [mname(v.voter), ballotPoints(v)[id] || 0]).filter(x => x[1]);
  return pair(fileCard('Risk officer', `<div class="kv"><div><b>${f(c.risk.score, 2)}</b><span>risk score</span></div><div><b>${pct(c.risk.drawdown_pct, 1)}</b><span>backtest drawdown</span></div></div><ul style="margin:8px 0 0;padding-left:18px;font-size:13.5px;color:var(--soft)">${(c.risk.key_risks || []).slice(0, 4).map(k => `<li>${esc(clip(k, 220))}</li>`).join('')}</ul>`)
    + fileCard(`Reviews received · ${got.length}`, got.map(r => `<p style="font-size:13.5px;margin-top:6px"><b>${esc(mname(r.reviewer))}</b> <span class="chg ${r.score >= 0.5 ? 'up' : 'down'}">${f(r.score, 2)}</span><br><span class="note">${esc(clip((r.weaknesses || [])[0] || r.rationale, 240))}</span></p>`).join('') || '<p class="note">none</p>'),
    fileCard(`Ballots · ${ev.tally.points[id] ?? 0} points · rank ${ev.tally.ranked.indexOf(id) + 1}`, votes.length ? rows(votes, {max: 5, d: 0, unit: '', c: 'var(--orange)'}) : '<p class="note">No voter ranked it.</p>') + (c.revised ? fileCard('Revision', dumbbells({...ev, tally: {...ev.tally, shortlist: [id]}})) : ''));
}
function renderSheet() {
  const s = S.sheet; if (!s) return;
  const ev = evaluate(), b = S.b;
  let title, c, icon, kind, tabs;
  if (s.kind === 'cand') { title = mname(s.id); c = FAM[famOf(s.id)] || 'var(--grey)'; icon = IC.pie; kind = 'llm'; tabs = [['method', 'Method'], ['io', 'In → Out'], ['judging', 'Judged by others']]; }
  else { const st = stageOf(s.id); title = AG[s.id].name; c = st ? st.c : 'var(--teal)'; icon = st ? IC[st.icon] : IC.data; kind = AG[s.id].kind;
    tabs = [['method', 'Method'], ...(s.id === 'data' ? [] : [['io', 'In → Out']]), ...(['macro', 'cma_judge', 'covariance', 'cro', 'peer_review', 'vote', 'revision', 'cio', 'memo'].includes(s.id) ? [['judging', 'Judging']] : [])]; }
  if (!tabs.some(t => t[0] === S.tab)) S.tab = 'method';
  let body;
  if (s.kind === 'cand') body = candBody(s.id, ev);
  else if (s.id === 'data') body = `<p class="role">Not an agent: the data every agent reads, through one store with an as-of date, so a historical run cannot see the future.</p><div class="kv"><div><b>62</b><span>FRED macro series, 8 with real-time vintages</span></div><div><b>18</b><span>asset classes, monthly from 1993</span></div><div><b>${esc(b.summary.as_of)}</b><span>as of</span></div></div><div class="guard">${IC.shield}<span>Licensed WRDS data is optional and never leaves the machine; every source has a public fallback.</span></div>`;
  else body = S.tab === 'method' ? methodBody(s.id, ev) : S.tab === 'io' ? `<p class="tabhint">What it read, and what it wrote, in ${esc(runName(S.runId))}.</p>${ioBody(s.id, ev)}` : judgingBody(s.id, ev);
  $('#sheet').innerHTML = `<div class="grab"></div><div class="sh-top"><span class="icon" style="--c:${c}">${icon}</span><div><h2 id="sheet-title">${esc(title)}</h2>${KIND_BADGE(kind)}${s.kind === 'agent' && s.id !== 'data' && !on(s.id) ? '<span class="badge" style="--c:var(--red)">switched off</span>' : ''}${s.kind === 'cand' && !S.pc.has(s.id) ? '<span class="badge" style="--c:var(--red)">not in your workflow</span>' : ''}</div><button class="close" aria-label="Close">✕</button></div>
    ${tabs.length > 1 ? `<div class="sh-seg" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${k === S.tab}" class="${k === S.tab ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>` : '<div style="height:14px"></div>'}
    <div>${body}</div>`;
  $('#sheet .close').onclick = closeSheet;
  $('#sheet').querySelectorAll('[data-tab]').forEach(x => x.onclick = () => { S.tab = x.dataset.tab; renderSheet(); });
  $('#sheet').querySelectorAll('[data-cand]').forEach(x => x.onclick = () => openSheet({kind: 'cand', id: x.dataset.cand}));
  $('#sheet').querySelectorAll('.tg[data-tech]').forEach(x => x.onclick = () => { setTech(x.dataset.tech); renderSheet(); });
  $('#sheet').querySelectorAll('.av').forEach(x => x.onclick = () => { const id = Object.keys(INIT).find(k => INIT[k] === x.textContent); if (id) openSheet({kind: 'cand', id}); });
  $('#sheet').querySelectorAll('[data-rv]').forEach(x => x.onclick = () => { const [r, c2] = x.dataset.rv.split('|'), q = b.committee.reviews.find(z => z.reviewer === r && z.reviewed === c2);
    if (q) $('#rvtext').innerHTML = fileCard(`${mname(r)} reviews ${mname(c2)} · ${f(q.score, 2)}`, `<p class="note"><b>Strengths.</b> ${esc(clip((q.strengths || []).join(' '), 500))}</p><p class="note" style="margin-top:6px"><b>Weaknesses.</b> ${esc(clip((q.weaknesses || []).join(' '), 600))}</p>${(q.errors || []).length ? `<p class="note" style="margin-top:6px"><b>Technical errors.</b> ${esc(clip(q.errors.join(' '), 300))}</p>` : ''}`); });
  const sw = $('#sw'); if (sw) sw.onchange = () => { toggleAgent(s.id, sw.checked); renderSheet(); };
}
$('#scrim').onclick = closeSheet;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && S.sheet) closeSheet();
  if (S.sheet || e.target.closest('input, select, textarea')) return;
  if (e.key === 'ArrowRight') go(S.step + 1);
  if (e.key === 'ArrowLeft') go(S.step - 1);
});

// ============================================================ render, routing, boot
function render() {
  const ev = evaluate();
  renderHero(); renderMap(); renderNow(ev); renderTransport(ev); renderRail(ev); renderDock(); renderBento(ev); renderWhatIf(ev);
  if (S.sheet) renderSheet();
  $('#foot').textContent = `${runName(S.runId)} · as of ${S.b.summary.as_of} · every figure is read from the run’s own files${S.api ? ' and updates when a new run lands' : ''}.`;
}
const io = new IntersectionObserver(ents => { for (const e of ents) if (e.isIntersecting) document.querySelectorAll('.seg a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`)); }, {rootMargin: '-45% 0px -50% 0px'});
['pipeline', 'stages', 'decide', 'whatif'].forEach(id => io.observe(document.getElementById(id)));
function route() {
  const h = location.hash.slice(1);
  let m = h.match(/^(sheet|judging|io)-([a-z_]+)$/);
  if (m && AG[m[2]]) { openSheet({kind: 'agent', id: m[2], tab: m[1] === 'sheet' ? 'method' : m[1]}); return; }
  m = h.match(/^whatif-([1-4])$/);
  if (m) { reset(); PRESETS[+m[1] - 1][1](); render(); document.getElementById('whatif').scrollIntoView(); return; }
  m = h.match(/^step-(\d{1,2})$/);
  if (m) { go(+m[1] - 1); document.getElementById('pipeline').scrollIntoView(); }
}
$('#run').onchange = async e => { const v = e.target.value; S.follow = v === '__latest'; closeSheet(); await switchRun(S.follow ? latestId() : v); };
(async () => {
  try {
    await loadMeta();
    if (!S.meta.runs.length) { $('#h-lede').textContent = 'No runs yet. Run the pipeline and this page fills itself.'; return; }
    fillPicker(); await switchRun(latestId()); route();
    window.addEventListener('hashchange', route);
    if (S.api) setInterval(poll, 4000);
  } catch (e) { $('#h-lede').textContent = `Could not load the data: ${e.message}`; }
})();
}
