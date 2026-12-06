{
// ============================================================ state and helpers
const S = {meta: null, api: false, runId: null, follow: true, cache: {}, sig: null, b: null,
  pc: new Set(), off: new Set(), tech: null, step: -1, playing: false, timer: null, sheet: null, tab: 'method', race: null};
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = v => v !== null && v !== undefined && !Number.isNaN(Number(v));
const f = (v, d = 1) => num(v) ? Number(v).toFixed(d) : '–';
const pct = (v, d = 1) => num(v) ? `${Number(v).toFixed(d)}%` : '–';
const sgn = (v, d = 1) => num(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d)}` : '–';
const nice = s => String(s ?? '').replace(/_/g, ' ');
const cap = s => { s = nice(s); return s.charAt(0).toUpperCase() + s.slice(1); };
const firstSentence = s => { const m = String(s || '').match(/^.*?[.!?](\s|$)/); return (m ? m[0] : String(s || '')).trim(); };
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3200); };

const SVG = (body, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const IC = {
  macro: SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
  cma: SVG('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
  risk: SVG('<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>'),
  pie: SVG('<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>'),
  people: SVG('<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15.5 14.5c3 .2 5.5 2.3 5.5 5.5"/>'),
  star: SVG('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>'),
  doc: SVG('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
  spark: SVG('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
  gear: SVG('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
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
const AG = {
  macro: {name: 'Macro agent', kind: 'llm', arch: 'macro', toggle: true},
  cma_methods: {name: 'Forecast methods', kind: 'script', arch: 'cma_methods'},
  cma_judge: {name: '18 judges', kind: 'llm', arch: 'cma_judge'},
  covariance: {name: 'Covariance agent', kind: 'llm', arch: 'covariance'},
  pc: {name: 'Portfolio agents', kind: 'llm', arch: 'pc'},
  cro: {name: 'Risk officer', kind: 'llm', arch: 'cro', toggle: true},
  peer_review: {name: 'Peer review', kind: 'llm', arch: 'peer_review', toggle: true},
  vote: {name: 'Vote', kind: 'llm', arch: 'vote', toggle: true},
  revision: {name: 'Revision', kind: 'llm', arch: 'revision', toggle: true},
  cio: {name: 'CIO', kind: 'llm', arch: 'cio'},
  memo: {name: 'Board memo', kind: 'out'},
};
const ORDER = STAGES.flatMap(s => s.agents);
const stageOf = id => STAGES.find(s => s.agents.includes(id));
const FAM = {return_optimized: 'var(--blue)', risk_structured: 'var(--teal)', heuristic: 'var(--grey)', non_traditional: 'var(--orange)', pc_researcher: 'var(--pink)'};
const INIT = {equal_weight: 'EW', inverse_volatility: 'IV', inverse_variance: 'VAR', market_cap_weight: 'MC', volatility_targeting: 'VT', max_sharpe: 'MS', black_litterman: 'BL', resampled_efficient_frontier: 'RE', risk_parity: 'RP', hierarchical_risk_parity: 'HRP', maximum_diversification: 'MD', cvar_minimization: 'CV', tail_risk_parity: 'TR', adversarial_diversifier: 'AD', pc_researcher: 'R'};
const MNAME = {adversarial_diversifier: 'Adversarial', black_litterman: 'Black-Litterman', cvar_minimization: 'CVaR min', equal_weight: 'Equal weight', hierarchical_risk_parity: 'HRP', inverse_variance: 'Inverse variance', inverse_volatility: 'Inverse volatility', market_cap_weight: 'Market cap', max_sharpe: 'Max Sharpe', maximum_diversification: 'Max diversification', pc_researcher: 'Researcher', resampled_efficient_frontier: 'Resampled frontier', risk_parity: 'Risk parity', tail_risk_parity: 'Tail risk parity', volatility_targeting: 'Vol targeting'};
const mname = id => MNAME[id] || cap(id);
const GROUPS = ['equity', 'fixed_income', 'real_assets', 'cash'];
const GC = {equity: 'var(--blue)', fixed_income: 'var(--teal)', real_assets: 'var(--orange)', cash: 'var(--grey)'};
const GN = {equity: 'Equity', fixed_income: 'Bonds', real_assets: 'Real assets', cash: 'Cash'};
const SHORT = {us_large_cap: 'US large', us_small_cap: 'US small', us_value: 'US value', us_growth: 'US growth', intl_developed: 'Intl dev.', emerging_markets: 'EM equity', short_treasuries: 'Short UST', intermediate_treasuries: 'Interm. UST', long_treasuries: 'Long UST', ig_corporates: 'IG corp', hy_corporates: 'HY corp', intl_sovereigns: 'Intl sov', intl_corporates: 'Intl corp', usd_em_debt: 'EM debt', reits: 'REITs', gold: 'Gold', commodities: 'Commodities', cash: 'Cash'};
const short = id => SHORT[id] || nice(id);
const on = id => !S.off.has(id);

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
  $('#run').innerHTML = `<option value="__latest">Latest · ${esc(latestId())}</option>` + S.meta.runs.map(r => `<option value="${esc(r.id)}">${esc(r.id)} · ${esc(r.as_of)}</option>`).join('');
  $('#run').value = S.follow ? '__latest' : S.runId;
}
function reset() { S.pc = new Set((S.b.committee?.candidates || []).map(c => c.id)); S.off = new Set(); S.tech = S.b.cio?.method || 'regime_conditional'; S.step = -1; stopPlay(); }
async function switchRun(id) { S.runId = id; S.b = await loadRun(id); reset(); render(); }
async function poll() {
  try {
    const {signature} = await getJSON('api/signature');
    if (signature === S.sig) return;
    const before = latestId(); await loadMeta(); S.cache = {}; fillPicker();
    if (S.follow && latestId() !== before) { await switchRun(latestId()); toast(`New run ${S.runId}`); }
  } catch (e) { /* retry */ }
}

// ============================================================ the what-if (same engine as the Agent Studio)
function evaluate() {
  const b = S.b, com = b.committee || {candidates: [], ballots: []};
  const has = Object.fromEntries(ORDER.map(id => [id, on(id)]));
  const ids = com.candidates.map(c => c.id).filter(id => S.pc.has(id)), included = new Set(ids);
  const tally = Engine.recount(com, included, {vote: has.vote});
  const byId = Object.fromEntries(com.candidates.map(c => [c.id, c]));
  const version = id => ((has.revision && tally.shortlist.includes(id) && byId[id]?.revised) ? byId[id].revised : byId[id]?.proposal) || {};
  const weightsOf = Object.fromEntries(ids.map(id => [id, version(id).weights || {}]));
  const ev = {has, ids, tally, byId, version, weightsOf};
  if (!b.cio || ids.length < 2) { ev.error = !b.cio ? (b.escalation || 'No decision in this run.') : 'The committee needs at least two portfolio agents.'; return ev; }
  const C = Engine.covariance(b.covariance), mu = Object.fromEntries(b.cma.map(a => [a.asset, a.final_pct]));
  const ctx = {C, mu, rf: mu.cash ?? 0, bench: S.meta.benchmark};
  const all = com.candidates.map(c => c.id), unchanged = !S.off.size && all.length === ids.length;
  const exact = unchanged && (b.ensembles || []).find(e => e.method === S.tech);
  if (exact) ev.result = {exact: true, weights: exact.weights, return_pct: exact.return_pct, vol_pct: exact.vol_pct, te_pct: exact.te_pct, sharpe: exact.sharpe, compliant: exact.compliant, violations: exact.violations};
  else if (unchanged && !b.ensembles && S.tech === b.cio.method) ev.result = {exact: true, weights: b.cio.weights, return_pct: b.cio.return_pct, vol_pct: b.cio.vol_pct, te_pct: b.cio.te_pct, sharpe: b.cio.sharpe, compliant: true, violations: []};
  else {
    const sc = b.cio.scores || {};
    const t = Engine.technique(S.tech, {ids, weightsOf, C, tally, sharpe: Object.fromEntries(ids.map(id => [id, byId[id].risk?.backtest_sharpe])), regimeFit: Object.fromEntries(ids.map(id => [id, sc[id]?.regime_fit])), compliant: Object.fromEntries(ids.map(id => [id, version(id).compliant])), has: {cro: has.cro, macro: has.macro, vote: has.vote}});
    if (t.error) { ev.error = t.error; return ev; }
    const w = Engine.blend(t.w, weightsOf), s = Engine.stats(w, ctx), ips = S.meta.ips, v = [];
    if (s.vol_pct < ips.vol_min_pct - 1e-6 || s.vol_pct > ips.vol_max_pct + 1e-6) v.push(`Volatility ${f(s.vol_pct, 2)}% is outside ${ips.vol_min_pct}–${ips.vol_max_pct}%`);
    if (s.te_pct > ips.te_max_pct + 1e-6) v.push(`Tracking error ${f(s.te_pct, 2)}% is above ${ips.te_max_pct}%`);
    ev.result = {exact: false, weights: w, ...s, compliant: !v.length, violations: v};
  }
  return ev;
}

// ============================================================ visual primitives
function donut(w, {size = 300, thick = 34, ghost = null, gthick = 10, center = ''} = {}) {
  // Segments ordered by asset group, then size; each asset a shade of its group's colour.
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
const groupsOf = w => { const g = {}; for (const [a, v] of Object.entries(w || {})) { const k = S.groupOf[a] || 'cash'; g[k] = (g[k] || 0) + v; } return g; };
const legend = w => { const g = groupsOf(w); return GROUPS.map(k => `<span style="--c:${GC[k]}">${GN[k]} ${pct(100 * (g[k] || 0), 0)}</span>`).join(''); };
const av = (id, cls = '') => { const c = S.b.committee?.candidates.find(x => x.id === id), m = S.meta.methods.pc.find(x => x.id === id); return `<span class="av ${cls}" style="--c:${FAM[c?.category || m?.category] || 'var(--grey)'}" title="${esc(mname(id))}">${esc(INIT[id] || '?')}</span>`; };
const rows = (items, {max, d = 1, unit = '%', c} = {}) => { const m = max ?? Math.max(...items.map(x => Math.abs(x[1])), 1e-9);
  return `<div class="rows">${items.map(([l, v, col]) => `<div class="row"><span>${esc(l)}</span><div class="t"><i style="width:${100 * Math.abs(v) / m}%;--c:${col || c || 'var(--accent)'};background:var(--c)"></i></div><span class="v">${f(v, d)}${unit}</span></div>`).join('')}</div>`; };
function scatter(ev) {
  // Each candidate at its volatility and expected return; the IPS volatility band shaded.
  const pts = ev.ids.map(id => ({id, ...ev.version(id)})).filter(p => num(p.vol_pct));
  if (!pts.length) return '';
  const W = 520, H = 280, m = 34, vx = pts.map(p => p.vol_pct), ry = pts.map(p => p.return_pct);
  const x0 = Math.min(4, ...vx), x1 = Math.max(14, ...vx) + 0.5, y0 = Math.floor(Math.min(...ry) - 0.3), y1 = Math.ceil(Math.max(...ry) + 0.3);
  const X = v => m + (W - 2 * m) * (v - x0) / (x1 - x0), Y = v => H - m - (H - 2 * m) * (v - y0) / (y1 - y0), ips = S.meta.ips;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Candidates by risk and return"><rect x="${X(ips.vol_min_pct)}" y="${m - 10}" width="${X(ips.vol_max_pct) - X(ips.vol_min_pct)}" height="${H - 2 * m + 10}" rx="8" fill="color-mix(in srgb, var(--green) 12%, transparent)"/>
    <text x="${(X(ips.vol_min_pct) + X(ips.vol_max_pct)) / 2}" y="${m + 4}" text-anchor="middle" font-size="11" fill="var(--soft)">IPS band</text>
    <line x1="${m}" x2="${W - m}" y1="${H - m}" y2="${H - m}" stroke="var(--line)"/><text x="${W - m}" y="${H - 10}" text-anchor="end" font-size="11" fill="var(--soft)">volatility %</text><text x="${m}" y="${m - 16}" font-size="11" fill="var(--soft)">return %</text>
    ${[x0, (x0 + x1) / 2, x1].map(v => `<text x="${X(v)}" y="${H - m + 14}" text-anchor="middle" font-size="10.5" fill="var(--faint)">${f(v, 0)}</text>`).join('')}${[y0, y1].map(v => `<text x="${m - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="10.5" fill="var(--faint)">${f(v, 0)}</text>`).join('')}
    ${pts.map(p => { const c = S.b.committee.candidates.find(x => x.id === p.id); return `<g><circle cx="${X(p.vol_pct)}" cy="${Y(p.return_pct)}" r="${ev.tally.shortlist.includes(p.id) ? 9 : 6.5}" fill="${FAM[c?.category] || 'var(--grey)'}" stroke="var(--card)" stroke-width="2"><title>${esc(mname(p.id))}: ${pct(p.return_pct, 2)} at ${pct(p.vol_pct, 2)} vol</title></circle><text x="${X(p.vol_pct) + 10}" y="${Y(p.return_pct) + 4}" font-size="10.5" fill="var(--soft)">${esc(INIT[p.id] || '')}</text></g>`; }).join('')}</svg>`;
}
function reviewRing(ev, size = 300) {
  const ids = ev.ids, R = size / 2 - 38, cx = size / 2, P = {};
  ids.forEach((id, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / ids.length; P[id] = {x: cx + R * Math.cos(a), y: cx + R * Math.sin(a)}; });
  const col = s => s >= 0.7 ? 'var(--blue)' : s < 0.4 ? 'var(--orange)' : 'var(--grey)';
  const rv = on('peer_review') ? (S.b.committee?.reviews || []).filter(r => P[r.reviewer] && P[r.reviewed]) : [];
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Peer reviews">${rv.map(r => { const a = P[r.reviewer], z = P[r.reviewed]; return `<path d="M${a.x},${a.y} Q${cx + ((a.x + z.x) / 2 - cx) * 0.2},${cx + ((a.y + z.y) / 2 - cx) * 0.2} ${z.x},${z.y}" stroke="${col(r.score)}" stroke-width="${1.2 + 2.6 * r.score}" fill="none" opacity=".6"><title>${esc(mname(r.reviewer))} → ${esc(mname(r.reviewed))}: ${f(r.score, 2)}</title></path>`; }).join('')}
    ${ids.map(id => { const c = S.b.committee.candidates.find(x => x.id === id); return `<circle cx="${P[id].x}" cy="${P[id].y}" r="13" fill="${FAM[c.category]}" stroke="var(--card)" stroke-width="3"/><text x="${P[id].x}" y="${P[id].y + 3.5}" text-anchor="middle" font-size="9" font-weight="600" fill="#fff">${esc(INIT[id] || '')}</text>`; }).join('')}
    ${rv.length ? '' : `<text x="${cx}" y="${cx}" text-anchor="middle" font-size="13" fill="var(--soft)">Peer review is off</text>`}</svg>`;
}
function judgeStrips(n = 18) {
  const a = S.b.cma.slice(0, n), all = a.flatMap(x => x.methods.filter(m => m.available && num(m.pct)).map(m => m.pct)), lo = Math.min(...all), hi = Math.max(...all), X = v => 100 * (v - lo) / (hi - lo || 1);
  return `<div class="rows">${a.map(x => `<div class="row" style="grid-template-columns:78px minmax(0,1fr) 46px"><span>${esc(short(x.asset))}</span><div style="position:relative;height:12px">
    <i style="position:absolute;left:0;right:0;top:5.5px;height:1px;background:var(--line)"></i>
    ${x.methods.filter(m => m.available && num(m.pct) && m.method !== 'auto_blend').map(m => `<i style="position:absolute;top:3px;left:calc(${X(m.pct)}% - 3px);width:6px;height:6px;border-radius:50%;background:var(--faint);opacity:.55"></i>`).join('')}
    ${num(x.blend_pct) ? `<i style="position:absolute;top:0;left:calc(${X(x.blend_pct)}% - 1px);width:2px;height:12px;background:var(--soft)"></i>` : ''}
    ${num(x.final_pct) ? `<i style="position:absolute;top:1px;left:calc(${X(x.final_pct)}% - 5px);width:10px;height:10px;border-radius:50%;background:var(--accent)"></i>` : ''}</div><span class="v">${pct(x.final_pct, 1)}</span></div>`).join('')}</div>`;
}
function race(ev, reveal = null) {
  if (!on('vote')) return '<p class="note">The vote is switched off: no ballots, no shortlist.</p>';
  const voters = S.b.committee.ballots.filter(v => S.pc.has(v.voter)), n = reveal ?? voters.length, pts = Object.fromEntries(ev.ids.map(id => [id, 0]));
  voters.slice(0, n).forEach(v => { v.top.filter(t => S.pc.has(t)).slice(0, 5).forEach((t, k) => { pts[t] += Engine.BORDA[k]; }); if (v.bottom && S.pc.has(v.bottom)) pts[v.bottom] += Engine.BOTTOM; });
  const order = ev.tally.ranked.slice(0, 10), max = Math.max(5, ...Object.values(ev.tally.points));
  return `<div class="race">${order.map(id => { const c = S.b.committee.candidates.find(x => x.id === id); return `<div class="rr ${ev.tally.shortlist.includes(id) && reveal === null ? 'sl' : ''}"><span>${esc(mname(id))}</span><div class="t"><i style="width:${100 * Math.max(0, pts[id]) / max}%;--c:${FAM[c.category]}"></i></div><span class="v">${pts[id]}</span></div>`; }).join('')}</div>`;
}
function techGrid(ev) {
  const list = S.b.ensembles;
  const items = list ? list.map(e => [e.method, e.score]) : S.meta.methods.ensembles.map(e => [e.id, null]);
  const max = Math.max(...items.map(x => x[1] || 0), 1e-9);
  return `<div class="tech-grid">${items.map(([m, sc]) => `<div class="tg ${m === S.tech ? 'on' : ''}" data-tech="${esc(m)}"><b>${esc(cap(m))}${m === S.b.cio?.method ? ' ★' : ''}</b>${sc !== null ? `<div class="sc"><i style="width:${100 * sc / max}%"></i></div>` : ''}</div>`).join('')}</div>`;
}

// ============================================================ hero
function renderHero() {
  const b = S.b, c = b.cio;
  if (!c) {
    $('#h-title').innerHTML = 'No portfolio<br>met the policy.';
    $('#h-lede').textContent = `As of ${b.summary.as_of}, the CIO escalated instead of recommending.`;
    $('#h-stats').innerHTML = '';
    $('#h-ring').innerHTML = `<svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="120" fill="none" stroke="var(--line)" stroke-width="34"/><text x="150" y="158" text-anchor="middle" font-size="22" font-weight="600" fill="var(--soft)">Escalated</text></svg>`;
    $('#h-legend').innerHTML = ''; return;
  }
  $('#h-title').innerHTML = 'Fifteen agents.<br>One portfolio.';
  $('#h-lede').textContent = `As of ${b.summary.as_of}, read as ${nice(b.macro?.regime || 'no regime')}, the committee recommends this mix.`;
  $('#h-stats').innerHTML = [[pct(c.return_pct, 2), 'Expected return'], [pct(c.vol_pct, 2), 'Volatility'], [f(c.sharpe, 2), 'Sharpe ratio']].map(([v, l]) => `<div class="stat"><div class="big">${v}</div><p>${l}</p></div>`).join('');
  const g = groupsOf(c.weights);
  $('#h-ring').innerHTML = donut(c.weights, {center: `<text x="150" y="146" text-anchor="middle" font-size="44" font-weight="700" fill="var(--ink)">${f(100 * (g.equity || 0), 0)}%</text><text x="150" y="172" text-anchor="middle" font-size="14" fill="var(--soft)">equity</text>`});
  $('#h-legend').innerHTML = legend(c.weights);
}

// ============================================================ the rail
function tileViz(st, ev) {
  const b = S.b;
  switch (st.id) {
    case 'macro': { const m = b.macro; if (!m) return ''; return `${m.dimensions.map(d => { const v = Math.max(-1, Math.min(1, d.score)); return `<div class="mbar"><span>${esc(cap(d.dimension).split(' ')[0])}</span><div class="mtrack"><span class="mid"></span><i style="left:${v < 0 ? 50 + 50 * v : 50}%;width:${50 * Math.abs(v)}%;background:var(--indigo)"></i></div></div>`; }).join('')}<span class="pillv" style="--c:var(--indigo)">${esc(cap(m.regime))} · ${f(m.confidence_score, 2)}</span>`; }
    case 'cma': { const v = b.cma.map(a => a.final_pct).filter(num), hi = Math.max(...v), lo = Math.min(...v, 0);
      return `<svg viewBox="0 0 180 64" role="img" aria-label="Judged returns">${b.cma.map((a, i) => { const h = 56 * (a.final_pct - lo) / (hi - lo || 1); return `<rect x="${i * 10}" y="${62 - h}" width="7" height="${h}" rx="2" fill="${GC[S.groupOf[a.asset]] || 'var(--grey)'}"><title>${esc(short(a.asset))} ${pct(a.final_pct, 2)}</title></rect>`; }).join('')}</svg><span class="pillv" style="--c:var(--blue)">18 judged returns</span>`; }
    case 'risk': { const cv = b.covariance; if (!cv) return ''; return `<div class="heat">${cv.corr.flatMap(r => r.map(x => `<i style="background:color-mix(in srgb, ${x >= 0 ? 'var(--teal)' : 'var(--orange)'} ${Math.round(100 * Math.abs(x))}%, var(--card2))"></i>`)).join('')}</div><span class="pillv" style="--c:var(--teal)">${esc(cap(cv.method))}</span>`; }
    case 'pc': return `<div class="avs">${ev.ids.map(id => av(id, ev.tally.shortlist.includes(id) ? 'sl' : '')).join('')}</div><div class="slot"><b>${ev.ids.length} agents</b>drop a method here</div>`;
    case 'committee': return `<div class="big" style="font-size:30px;font-weight:600">${ev.ids.length} → ${ev.tally.shortlist.length || '–'}</div><span class="pillv" style="--c:var(--orange)">shortlisted</span>`;
    case 'cio': return b.cio && ev.result ? `<div class="cio-mini"><div style="width:52px;flex:none">${donut(ev.result.weights, {size: 64, thick: 12})}</div><div><b>${pct(ev.result.return_pct, 2)}</b><br><span class="note">${pct(ev.result.vol_pct, 2)} vol</span></div></div><div class="slot"><b>${esc(cap(S.tech))}</b>drop a technique</div>` : `<span class="pillv" style="--c:var(--red)">${b.cio ? 'needs agents' : 'escalated'}</span>`;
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
    t.addEventListener('dragover', e => { const d = S.drag; if (d && ((d.t === 'pc' && t.dataset.stage === 'pc') || (d.t === 'ens' && t.dataset.stage === 'cio'))) { e.preventDefault(); t.classList.add('drop'); } });
    t.addEventListener('dragleave', () => t.classList.remove('drop'));
    t.addEventListener('drop', e => { e.preventDefault(); t.classList.remove('drop'); const d = S.drag; if (!d) return; if (d.t === 'pc') addPc(d.id); else setTech(d.id); });
  });
}

// ============================================================ transport (step through)
const steps = () => ORDER.filter(on);
function caption(id, ev) {
  const b = S.b, m = b.macro, r = ev.result;
  const cma = b.cma.filter(a => num(a.final_pct) && num(a.blend_pct)), shift = cma.reduce((s, a) => s + a.final_pct - a.blend_pct, 0) / (cma.length || 1);
  return {
    macro: ['Read the economy', m ? `${cap(m.regime)}, confidence ${f(m.confidence_score, 2)}` : ''],
    cma_methods: ['Forecast every asset', `${new Set(b.cma.flatMap(a => a.methods.map(x => x.method))).size - 1} methods per asset class`],
    cma_judge: ['Judge the forecasts', `${sgn(shift, 2)} points from the blend, on average`],
    covariance: ['Choose a risk model', b.covariance ? `${cap(b.covariance.method)}, of five estimators` : ''],
    pc: ['Build portfolios', `${ev.ids.length} agents, ${ev.ids.filter(id => ev.version(id).compliant).length} inside the policy`],
    cro: ['Report the risks', `${ev.ids.length} risk reports`],
    peer_review: ['Review each other', `${(b.committee?.reviews || []).filter(x => S.pc.has(x.reviewer) && S.pc.has(x.reviewed)).length} reviews`],
    vote: ['Vote', `${ev.tally.ballots} ballots · ${mname(ev.tally.ranked[0])} leads`],
    revision: ['Revise', `the top ${ev.tally.shortlist.length || 0} may change their portfolios`],
    cio: ['Decide', r ? `${cap(S.tech)} · ${pct(r.return_pct, 2)} at ${pct(r.vol_pct, 2)}` : (ev.error || '')],
    memo: ['Explain to the board', b.cio?.grounding ? `${b.cio.grounding.checked - b.cio.grounding.unsupported.length} of ${b.cio.grounding.checked} figures traced` : 'the board memo'],
  }[id] || [AG[id].name, ''];
}
function renderTransport(ev) {
  const ids = steps(), cur = ids[S.step];
  const [t, s] = cur ? caption(cur, ev) : ['Press play', `${ids.length} agents, in order`];
  $('#transport').innerHTML = `<div class="tbtns"><button class="tb" id="tp" aria-label="Previous" ${S.step <= 0 ? 'disabled' : ''}>${IC.prev}</button><button class="tb play" id="tplay" aria-label="${S.playing ? 'Pause' : 'Play'}">${S.playing ? IC.pause : IC.play}</button><button class="tb" id="tn" aria-label="Next" ${S.step >= ids.length - 1 ? 'disabled' : ''}>${IC.next}</button></div>
    <p class="tcap"><b>${cur ? `${S.step + 1}. ` : ''}${esc(t)}</b> <span>${esc(s)}</span></p>
    <div class="tsegs">${ids.map((id, i) => `<button class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}" data-s="${i}" aria-label="Step ${i + 1}: ${esc(AG[id].name)}"></button>`).join('')}</div>`;
  $('#tp').onclick = () => go(S.step - 1); $('#tn').onclick = () => go(S.step + 1);
  $('#tplay').onclick = () => (S.playing ? stopPlay() : startPlay());
  document.querySelectorAll('.tsegs button').forEach(x => x.onclick = () => go(+x.dataset.s));
}
function go(i) {
  const ids = steps(); S.step = Math.max(0, Math.min(ids.length - 1, i));
  const ev = evaluate(); renderRail(ev); renderTransport(ev);
  const tile = document.querySelector(`.tile[data-stage="${stageOf(ids[S.step]).id}"]`);
  tile?.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
}
function startPlay() { S.playing = true; if (S.step >= steps().length - 1) S.step = -1; go(S.step + 1); S.timer = setInterval(() => { if (S.step >= steps().length - 1) { stopPlay(); renderTransport(evaluate()); return; } go(S.step + 1); }, 2400); renderTransport(evaluate()); }
function stopPlay() { S.playing = false; clearInterval(S.timer); }

// ============================================================ dock (drag and drop)
function renderDock() {
  const inRun = new Set((S.b.committee?.candidates || []).map(c => c.id));
  $('#dock-pc').innerHTML = S.meta.methods.pc.map(m => `<div class="dk ${S.pc.has(m.id) ? '' : 'out'}" draggable="${inRun.has(m.id)}" data-t="pc" data-id="${esc(m.id)}" role="button" tabindex="0" title="${esc(firstSentence(m.doc))}">${av(m.id)}${esc(mname(m.id))}</div>`).join('');
  $('#dock-ens').innerHTML = S.meta.methods.ensembles.map(e => `<div class="dk tech ${S.tech === e.id ? 'sel' : ''}" draggable="true" data-t="ens" data-id="${esc(e.id)}" role="button" tabindex="0" title="${esc(firstSentence(e.doc))}"><span class="av" style="--c:var(--pink)">${esc(cap(e.id).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())}</span>${esc(cap(e.id))}</div>`).join('');
  document.querySelectorAll('.dk').forEach(d => {
    d.addEventListener('dragstart', e => { S.drag = {t: d.dataset.t, id: d.dataset.id}; e.dataTransfer.setData('text/plain', d.dataset.id); e.dataTransfer.effectAllowed = 'copy';
      document.querySelector(`.tile[data-stage="${d.dataset.t === 'pc' ? 'pc' : 'cio'}"]`)?.classList.add('drop'); });
    d.addEventListener('dragend', () => { S.drag = null; document.querySelectorAll('.tile.drop').forEach(t => t.classList.remove('drop')); });
    const act = () => { if (d.dataset.t === 'pc') togglePc(d.dataset.id); else setTech(d.dataset.id); };
    d.addEventListener('click', act);
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });
}
function addPc(id) { if (!S.b.committee?.candidates.some(c => c.id === id)) return toast(`${mname(id)} did not run here`); if (S.pc.has(id)) return toast(`${mname(id)} is already in`); S.pc.add(id); toast(`${mname(id)} joined`); render(); }
function togglePc(id) { if (S.pc.has(id)) { S.pc.delete(id); toast(`${mname(id)} left`); render(); } else addPc(id); }
function setTech(id) { S.tech = id; toast(`CIO: ${cap(id)}`); render(); }

// ============================================================ bento: how they decide
function renderBento(ev) {
  const b = S.b, rv = (b.committee?.reviews || []).filter(r => S.pc.has(r.reviewer) && S.pc.has(r.reviewed));
  const cma = b.cma.filter(a => num(a.final_pct) && num(a.blend_pct)), shift = cma.reduce((s, a) => s + a.final_pct - a.blend_pct, 0) / (cma.length || 1);
  $('#bento').innerHTML = `
    <div class="bx w4" data-open="vote"><p class="k">Borda vote</p><h3>${on('vote') ? `${esc(mname(ev.tally.ranked[0]))} leads.` : 'The vote is off.'}</h3><div id="race">${race(ev, S.race)}</div><button class="play-btn" id="recount">Count the ballots</button></div>
    <div class="bx w2" data-open="peer_review"><p class="k">Peer review</p><div class="big">${rv.length ? f(rv.reduce((s, x) => s + x.score, 0) / rv.length, 2) : '–'}</div><p class="k">mean score, ${rv.length} reviews</p><div class="fig">${reviewRing(ev)}</div></div>
    <div class="bx w3" data-open="cma_judge"><p class="k">18 forecast judges</p><div class="big">${sgn(shift, 2)}<span style="font-size:20px"> pp</span></div><p class="k">from the rule-based blend · <span style="color:var(--accent)">●</span> judged <span style="color:var(--faint)">●</span> candidates</p>${judgeStrips(9)}</div>
    <div class="bx w3" data-open="cio"><p class="k">The CIO's choice</p><h3>${esc(cap(S.tech))}</h3><p class="k">eight ways to combine the candidates, by score</p>${techGrid(ev)}</div>`;
  document.querySelectorAll('#bento [data-open]').forEach(x => x.addEventListener('click', e => { if (e.target.closest('button, .tg')) return; openSheet({kind: 'agent', id: x.dataset.open, tab: 'judging'}); }));
  document.querySelectorAll('#bento .tg').forEach(x => x.onclick = () => setTech(x.dataset.tech));
  $('#recount').onclick = () => {
    const n = (S.b.committee?.ballots || []).filter(v => S.pc.has(v.voter)).length; S.race = 0;
    const tick = () => { S.race += 1; $('#race').innerHTML = race(evaluate(), S.race); if (S.race < n) setTimeout(tick, 300); else { S.race = null; $('#race').innerHTML = race(evaluate()); } };
    tick();
  };
}

// ============================================================ what-if
const PRESETS = [
  ['Without return forecasters', () => ['max_sharpe', 'black_litterman', 'resampled_efficient_frontier'].forEach(id => S.pc.delete(id))],
  ['No review, no vote', () => { S.off.add('peer_review'); S.off.add('vote'); }],
  ['Simple average', () => { S.tech = 'simple_average'; }],
];
function renderWhatIf(ev) {
  const b = S.b, r = ev.result, run = b.cio, el = $('#whatif-body');
  const chg = (k, d = 2, good = 1) => { if (!run || r.exact) return ''; const x = r[k] - run[k]; if (Math.abs(x) < 0.005) return ''; return `<span class="chg ${(x > 0) === (good > 0) ? 'up' : 'down'}">${sgn(x, d)}</span>`; };
  const presets = `<div class="presets">${PRESETS.map(([n], i) => `<button class="preset" data-p="${i}">${esc(n)}</button>`).join('')}<button class="preset" id="wreset">Reset</button></div>`;
  if (!r) { el.innerHTML = `<div class="wcard"><h3>${esc(ev.error)}</h3>${presets}</div>`; bindPresets(); return; }
  const checks = [
    [r.compliant ? 'var(--green)' : 'var(--red)', r.compliant ? '✓' : '!', r.compliant ? 'Inside the policy limits' : r.violations.join(' · ')],
    ...(!r.exact ? [['var(--grey)', 'i', 'Recomputed from this run’s forecasts and risk model. No agent re-runs; drawdown is not re-tested.']] : []),
  ];
  el.innerHTML = `<div class="wcard" style="align-items:center"><div style="width:min(100%,320px)">${donut(r.weights, {ghost: r.exact ? null : run?.weights, center: `<text x="150" y="146" text-anchor="middle" font-size="40" font-weight="700" fill="var(--ink)">${pct(r.return_pct, 1)}</text><text x="150" y="170" text-anchor="middle" font-size="13" fill="var(--soft)">${r.exact ? 'the run' : 'your committee'}</text>`})}</div>
      <div class="chips">${legend(r.weights)}</div>${r.exact ? '' : '<p class="note">Outer ring: the run as it was.</p>'}</div>
    <div class="wcard"><h3 style="font-size:24px">${r.exact ? 'As the run decided.' : 'Your what-if.'}</h3>
      <div class="deltas">${[['return_pct', 'Expected return', 2, 1], ['vol_pct', 'Volatility', 2, 0], ['te_pct', 'Tracking error', 2, -1], ['sharpe', 'Sharpe ratio', 2, 1]].map(([k, l, d, g]) => `<div class="dl"><div class="big">${k === 'sharpe' ? f(r[k], 2) : pct(r[k], 2)}${g ? chg(k, d, g) : ''}</div><p>${l}</p></div>`).join('')}</div>
      <div class="checks">${checks.map(([c, i, t]) => `<div class="ck"><i style="--c:${c}">${i}</i><span>${esc(t)}</span></div>`).join('')}</div>${presets}</div>`;
  bindPresets();
}
function bindPresets() {
  document.querySelectorAll('[data-p]').forEach(x => x.onclick = () => { reset(); PRESETS[+x.dataset.p][1](); render(); toast(PRESETS[+x.dataset.p][0]); });
  const r = $('#wreset'); if (r) r.onclick = () => { reset(); render(); toast('Reset'); };
}

// ============================================================ sheets (click an agent)
function openSheet(s) { S.sheet = s; S.tab = s.tab || 'method'; renderSheet(); $('#scrim').hidden = false; $('#sheet').hidden = false; $('#sheet .close')?.focus(); }
function closeSheet() { S.sheet = null; $('#scrim').hidden = true; $('#sheet').hidden = true; }
const fileCard = (name, body) => `<div class="file"><span class="fn">${esc(name)}</span>${body}</div>`;
function sheetBody(s, ev) {
  const b = S.b, arch = S.meta.architecture.stages.flatMap(x => x.agents);
  if (s.kind === 'cand') {
    const m = S.meta.methods.pc.find(x => x.id === s.id) || {}, c = b.committee.candidates.find(x => x.id === s.id), p = ev.version(s.id);
    if (S.tab === 'method') return `<p class="role">${esc(firstSentence(m.doc))}</p><p class="note" style="margin-top:10px">${esc(m.reference || '')}</p><details class="more"><summary>The agent's case</summary><p>${esc((p.rationale || '').slice(0, 1400))}</p></details>`;
    if (S.tab === 'io') return `<div class="io"><div>${fileCard('cma.json × 18', rows(b.cma.slice(0, 8).map(a => [short(a.asset), a.final_pct]), {d: 1}))}${fileCard('covariance.json', `<b>${esc(cap(b.covariance?.method))}</b>`)}</div><div class="arrow">${IC.arrow}</div><div>${fileCard('pc_proposal.json', `<div style="width:160px;margin:auto">${donut(p.weights, {size: 160, thick: 22})}</div><div class="big">${pct(p.return_pct, 2)} <span class="note">at ${pct(p.vol_pct, 2)} vol</span></div>`)}</div></div>`;
    const got = b.committee.reviews.filter(r => r.reviewed === s.id && S.pc.has(r.reviewer));
    const votes = b.committee.ballots.filter(v => S.pc.has(v.voter)).map(v => { const top = v.top.filter(t => S.pc.has(t)); const k = top.indexOf(s.id); return [mname(v.voter), k >= 0 && k < 5 ? Engine.BORDA[k] : v.bottom === s.id ? Engine.BOTTOM : 0]; }).filter(x => x[1]);
    return `<div class="io"><div>${fileCard(`Reviews received · ${got.length}`, rows(got.map(r => [mname(r.reviewer), r.score, r.score >= 0.7 ? 'var(--blue)' : r.score < 0.4 ? 'var(--orange)' : 'var(--grey)']), {max: 1, d: 2, unit: ''}))}${fileCard('Risk officer', `<div class="big">${f(c.risk.score, 2)}</div><p class="note">risk score · drawdown ${pct(c.risk.drawdown_pct, 1)}</p>`)}</div><div class="arrow"></div><div>${fileCard(`Ballots · ${ev.tally.points[s.id] ?? 0} points`, votes.length ? rows(votes, {max: 5, d: 0, unit: '', c: 'var(--orange)'}) : '<p class="note">No voter ranked it.</p>')}</div></div>`;
  }
  if (s.kind === 'tech') { const e = S.meta.methods.ensembles.find(x => x.id === s.id); return `<p class="role">${esc(e?.doc || '')}</p>`; }
  const id = s.id, a = arch.find(x => x.id === AG[id].arch), m = b.macro;
  if (S.tab === 'method') {
    const sw = AG[id].toggle ? `<label class="ck" style="margin-top:16px;cursor:pointer"><input type="checkbox" id="sw" ${on(id) ? 'checked' : ''} style="width:20px;height:20px"> <span>Include this agent in the workflow</span></label>` : '';
    if (id === 'pc') return `<p class="role">Each agent builds one portfolio with its own method, then argues for it.</p>${sw}<div class="tech-grid" style="margin-top:16px">${ev.ids.map(i => { const mm = S.meta.methods.pc.find(x => x.id === i); return `<div class="tg" data-cand="${esc(i)}" style="cursor:pointer"><span style="display:flex;gap:8px;align-items:center">${av(i)}<b>${esc(mname(i))}</b></span><span class="note">${esc(mm?.reference || '')}</span></div>`; }).join('')}</div>`;
    if (id === 'memo') return `<p class="role">The CIO explains the decision to trustees, and every figure in it is checked against the evidence.</p>`;
    const tier = a?.tier ? (a.tier === 'flagship' ? 'Claude Opus' : 'Claude Sonnet') : null;
    return `<p class="role">${esc(firstSentence(a?.role || ''))}</p><p style="margin-top:14px">${tier ? `<span class="badge" style="--c:var(--orange)">${IC.spark}${tier}</span>` : `<span class="badge" style="--c:var(--blue)">${IC.gear}script</span>`}${a?.contract ? `<span class="badge" style="--c:var(--grey)">${esc(a.contract)}</span>` : ''}</p>${(a?.skills || []).length ? `<p class="note" style="margin-top:10px">Built on ${a.skills.map(k => nice(k.id)).join(', ')}${a.free ? ` · without a model: ${esc(a.free)}` : ''}</p>` : ''}${sw}`;
  }
  if (S.tab === 'io') {
    const pair = (L, R) => `<div class="io"><div>${L}</div><div class="arrow">${IC.arrow}</div><div>${R}</div></div>`;
    switch (id) {
      case 'macro': return m ? pair(fileCard('62 indicators → 4 scores', rows(m.dimensions.map(d => [cap(d.dimension), d.score, d.score >= 0 ? 'var(--green)' : 'var(--orange)']), {max: 1, d: 2, unit: ''})), fileCard('macro-view.json', `<div class="big">${esc(cap(m.regime))}</div><p class="note">confidence ${f(m.confidence_score, 2)} · recession ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}%</p>`)) : '';
      case 'cma_methods': return pair(fileCard('Returns, yields, valuations', '<p class="note">From 1993, as of the run date</p>'), fileCard('cma_methods.json × 18', judgeStrips(8)));
      case 'cma_judge': return pair(fileCard('Candidates per asset', judgeStrips(8)), fileCard('cma.json × 18', rows(b.cma.slice(0, 10).map(x => [short(x.asset), x.final_pct - x.blend_pct, x.final_pct < x.blend_pct ? 'var(--orange)' : 'var(--blue)']), {d: 2, unit: ''})));
      case 'covariance': return pair(fileCard('Five estimators, scored', rows((b.covariance?.validation || []).map(v => [cap(v.method), v.abs_log_error, v.method === b.covariance.method ? 'var(--accent)' : 'var(--grey)']), {d: 3, unit: ''})), fileCard('covariance.json', `<div class="heat">${(b.covariance?.corr || []).flatMap(r => r.map(x => `<i style="background:color-mix(in srgb, ${x >= 0 ? 'var(--teal)' : 'var(--orange)'} ${Math.round(100 * Math.abs(x))}%, var(--card))"></i>`)).join('')}</div>`));
      case 'pc': return pair(fileCard('Forecasts + risk model', rows(b.cma.slice(0, 6).map(a => [short(a.asset), a.final_pct]), {d: 1})), fileCard(`${ev.ids.length} portfolios`, scatter(ev)));
      case 'cro': return pair(fileCard(`${ev.ids.length} portfolios`, scatter(ev)), fileCard('Risk scores', rows(ev.ids.map(i => [mname(i), b.committee.candidates.find(x => x.id === i).risk.score || 0, 'var(--orange)']).sort((x, z) => z[1] - x[1]).slice(0, 8), {max: 1, d: 2, unit: ''})));
      case 'peer_review': return pair(fileCard('Proposals + risk reports', `<p class="note">${ev.ids.length} agents, two reviews each</p>`), fileCard('Review graph', reviewRing(ev, 260)));
      case 'vote': return pair(fileCard('Ballots', `<div class="big">${ev.tally.ballots}</div><p class="note">top five each: 5 to 1 points</p>`), fileCard('vote_tally.json', race(ev)));
      case 'revision': return pair(fileCard('Reviews of the shortlist', `<div class="avs">${ev.tally.shortlist.map(i => av(i, 'sl')).join('')}</div>`), fileCard('Weight moved', rows(ev.tally.shortlist.map(i => { const c = b.committee.candidates.find(x => x.id === i), p = c.proposal?.weights || {}, q = c.revised?.weights; return [mname(i), q ? 50 * Object.keys({...p, ...q}).reduce((s, k) => s + Math.abs((p[k] || 0) - (q[k] || 0)), 0) : 0, 'var(--orange)']; }), {d: 1})));
      case 'cio': return pair(fileCard('Eight ensembles', techGrid(ev)), fileCard('cio_decision.json', ev.result ? `<div style="width:170px;margin:auto">${donut(ev.result.weights, {size: 170, thick: 24})}</div><div class="big">${pct(ev.result.return_pct, 2)} <span class="note">at ${pct(ev.result.vol_pct, 2)}</span></div>` : `<p class="note">${esc(ev.error || '')}</p>`));
      case 'memo': { const g = b.cio?.grounding; return pair(fileCard('cio_decision.json', `<p class="note">${esc(firstSentence(b.cio?.memo?.[0]?.items?.[0]?.text || ''))}</p>`), fileCard('Figures traced', g ? `<div class="big">${g.checked - g.unsupported.length} / ${g.checked}</div>` : '<p class="note">–</p>')); }
    }
    return '';
  }
  switch (id) {
    case 'macro': { const last = m?.history?.[m.history.length - 1]; return m ? `<div class="deltas"><div class="dl"><p>The rule</p><div class="big">${esc(cap(last?.regime))}</div><p>${f(last?.confidence, 2)}</p></div><div class="dl"><p>The agent</p><div class="big">${esc(cap(m.regime))}</div><p>${f(m.confidence_score, 2)}</p></div></div>` : ''; }
    case 'cma_judge': return judgeStrips(18);
    case 'covariance': return rows((b.covariance?.validation || []).map(v => [cap(v.method), v.abs_log_error, v.method === b.covariance.method ? 'var(--accent)' : 'var(--grey)']), {d: 3, unit: ''}) + `<details class="more"><summary>Why ${esc(cap(b.covariance?.method))}</summary><p>${esc(b.covariance?.rationale || '')}</p></details>`;
    case 'peer_review': return `<div style="max-width:420px;margin:auto">${reviewRing(ev, 360)}</div>`;
    case 'vote': return race(ev);
    case 'cio': return techGrid(ev) + (b.cio ? `<details class="more"><summary>The CIO's reasoning</summary><p>${esc(b.cio.rationale)}</p></details>` : '');
    case 'cro': return rows(ev.ids.map(i => [mname(i), b.committee.candidates.find(x => x.id === i).risk.score || 0, 'var(--orange)']).sort((x, z) => z[1] - x[1]), {max: 1, d: 2, unit: ''});
  }
  return '<p class="note">Nothing to judge here.</p>';
}
function renderSheet() {
  const s = S.sheet; if (!s) return;
  const ev = evaluate(), b = S.b;
  let title, c, icon, kind;
  if (s.kind === 'cand') { title = mname(s.id); c = FAM[b.committee.candidates.find(x => x.id === s.id)?.category] || 'var(--grey)'; icon = IC.pie; kind = 'llm'; }
  else if (s.kind === 'tech') { title = cap(s.id); c = 'var(--pink)'; icon = IC.star; kind = 'script'; }
  else { const st = stageOf(s.id); title = AG[s.id].name; c = st.c; icon = IC[st.icon]; kind = AG[s.id].kind; }
  const tabs = s.kind === 'tech' ? [['method', 'Method']] : s.kind === 'cand' ? [['method', 'Method'], ['io', 'In → Out'], ['judging', 'Judging']] : [['method', 'Method'], ['io', 'In → Out'], ...(['macro', 'cma_judge', 'covariance', 'cro', 'peer_review', 'vote', 'cio'].includes(s.id) ? [['judging', 'Judging']] : [])];
  if (!tabs.some(t => t[0] === S.tab)) S.tab = 'method';
  $('#sheet').innerHTML = `<div class="grab"></div><div class="sh-top"><span class="icon" style="--c:${c}">${icon}</span><div><h2 id="sheet-title">${esc(title)}</h2><span class="badge" style="--c:${kind === 'llm' ? 'var(--orange)' : kind === 'script' ? 'var(--blue)' : 'var(--grey)'}">${kind === 'llm' ? IC.spark + 'decided by an LLM' : kind === 'script' ? IC.gear + 'computed by a script' : IC.doc + 'output'}</span>${s.kind === 'agent' && !on(s.id) ? '<span class="badge" style="--c:var(--red)">switched off</span>' : ''}</div><button class="close" aria-label="Close">✕</button></div>
    ${tabs.length > 1 ? `<div class="sh-seg" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${k === S.tab}" class="${k === S.tab ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>` : '<div style="height:14px"></div>'}
    <div>${sheetBody(s, ev)}</div>`;
  $('#sheet .close').onclick = closeSheet;
  $('#sheet').querySelectorAll('[data-tab]').forEach(x => x.onclick = () => { S.tab = x.dataset.tab; renderSheet(); });
  $('#sheet').querySelectorAll('[data-cand]').forEach(x => x.onclick = () => openSheet({kind: 'cand', id: x.dataset.cand}));
  $('#sheet').querySelectorAll('.tg[data-tech]').forEach(x => x.onclick = () => { setTech(x.dataset.tech); renderSheet(); });
  const sw = $('#sw'); if (sw) sw.onchange = () => { if (sw.checked) S.off.delete(s.id); else S.off.add(s.id); S.step = -1; render(); renderSheet(); toast(`${AG[s.id].name} ${sw.checked ? 'on' : 'off'}`); };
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
  renderHero(); renderRail(ev); renderTransport(ev); renderDock(); renderBento(ev); renderWhatIf(ev);
  if (S.sheet) renderSheet();
  $('#foot').textContent = `Run ${S.runId} · as of ${S.b.summary.as_of} · ${S.b.summary.paid ? `$${f(S.b.summary.cost_usd, 2)} of model calls` : 'free mode, no model calls'} · every figure read from the run's own files${S.api ? ' · live' : ''}.`;
}
const sections = ['process', 'decide', 'whatif'];
const io = new IntersectionObserver(ents => { for (const e of ents) if (e.isIntersecting) document.querySelectorAll('.seg a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`)); }, {rootMargin: '-45% 0px -50% 0px'});
sections.forEach(id => io.observe(document.getElementById(id)));
function route() {
  const h = location.hash.slice(1), m = h.match(/^(sheet|judging)-([a-z_]+)$/);
  if (m && AG[m[2]]) openSheet({kind: 'agent', id: m[2], tab: m[1] === 'judging' ? 'judging' : 'method'});
  const p = h.match(/^whatif-([1-3])$/);
  if (p) { reset(); PRESETS[+p[1] - 1][1](); render(); document.getElementById('whatif').scrollIntoView(); }
  const st = h.match(/^step-(\d{1,2})$/);
  if (st) { go(+st[1] - 1); document.getElementById('process').scrollIntoView(); }
}
$('#run').onchange = async e => { const v = e.target.value; S.follow = v === '__latest'; closeSheet(); await switchRun(S.follow ? latestId() : v); };
(async () => {
  try {
    await loadMeta();
    if (!S.meta.runs.length) { $('#h-lede').textContent = 'No runs yet.'; return; }
    fillPicker(); await switchRun(latestId()); route();
    window.addEventListener('hashchange', route);
    if (S.api) setInterval(poll, 4000);
  } catch (e) { $('#h-lede').textContent = `Could not load the data: ${e.message}`; }
})();
}
