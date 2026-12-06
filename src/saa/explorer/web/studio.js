{
// ============================================================ state and helpers
const S = {meta: null, api: false, runId: null, follow: true, cache: {}, sig: null, b: null,
  nodes: {}, pc: new Set(), tech: null, sel: {kind: 'node', id: 'cio'}, tab: 'method',
  step: -1, playing: false, timer: null, view: {x: 20, y: 20, z: 0.7}, voteReveal: null};
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = v => v !== null && v !== undefined && !Number.isNaN(Number(v));
const f = (v, d = 1) => num(v) ? Number(v).toFixed(d) : '–';
const pct = (v, d = 1) => num(v) ? `${Number(v).toFixed(d)}%` : '–';
const sgn = (v, d = 1) => num(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d)}` : '–';
const nice = s => String(s ?? '').replace(/_/g, ' ');
const cap = s => { s = nice(s); return s.charAt(0).toUpperCase() + s.slice(1); };
const clip = (s, n = 420) => { s = String(s || ''); return s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s; };
const SHORT = {us_large_cap: 'US large', us_small_cap: 'US small', us_value: 'US value', us_growth: 'US growth', intl_developed: 'Intl developed', emerging_markets: 'EM equity', short_treasuries: 'Short UST', intermediate_treasuries: 'Interm. UST', long_treasuries: 'Long UST', ig_corporates: 'IG corp', hy_corporates: 'HY corp', intl_sovereigns: 'Intl sov', intl_corporates: 'Intl corp', usd_em_debt: 'EM debt', reits: 'REITs', gold: 'Gold', commodities: 'Commodities', cash: 'Cash'};
const METHOD = {adversarial_diversifier: 'Adversarial', black_litterman: 'Black-Litterman', cvar_minimization: 'CVaR min', equal_weight: 'Equal weight', hierarchical_risk_parity: 'HRP', inverse_variance: 'Inv. variance', inverse_volatility: 'Inv. volatility', market_cap_weight: 'Market cap', max_sharpe: 'Max Sharpe', maximum_diversification: 'Max diversif.', pc_researcher: 'Researcher', resampled_efficient_frontier: 'Resampled EF', risk_parity: 'Risk parity', tail_risk_parity: 'Tail risk parity', volatility_targeting: 'Vol targeting'};
const CAT = {return_optimized: 'var(--cobalt)', risk_structured: 'var(--teal)', heuristic: 'var(--slate)', non_traditional: 'var(--ochre)', pc_researcher: 'var(--magenta)'};
const KIND = {data: {c: 'var(--teal)', tag: 't-data', label: 'data'}, script: {c: 'var(--cobalt)', tag: 't-script', label: 'script'}, llm: {c: 'var(--orange)', tag: 't-llm', label: 'LLM agent'}, out: {c: 'var(--slate)', tag: 't-plain', label: 'output'}};
const GROUPS = ['equity', 'fixed_income', 'real_assets', 'cash'];
const GROUPC = {equity: 'var(--cobalt)', fixed_income: 'var(--teal)', real_assets: 'var(--ochre)', cash: 'var(--slate)'};
const short = id => SHORT[id] || nice(id);
const mname = id => METHOD[id] || cap(id);
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 4200); };

// ============================================================ the workflow graph
// Columns follow the paper's six stages; the committee's four agents stack in stage 5.
const NODES = {
  data: {name: 'Market & macro data', kind: 'data', icon: 'D', x: 0, y: 280, fixed: true},
  macro: {name: 'Macro agent', kind: 'llm', icon: '1', arch: 'macro', x: 270, y: 120},
  cma_methods: {name: 'CMA methods', kind: 'script', icon: '2', arch: 'cma_methods', x: 270, y: 440},
  cma_judge: {name: 'CMA judges ×18', kind: 'llm', icon: '2', arch: 'cma_judge', x: 540, y: 250},
  covariance: {name: 'Covariance agent', kind: 'llm', icon: '3', arch: 'covariance', x: 540, y: 540},
  pc: {name: 'Portfolio agents', kind: 'llm', icon: '4', arch: 'pc', x: 810, y: 180, w: 280},
  cro: {name: 'Chief risk officer', kind: 'llm', icon: '5', arch: 'cro', x: 1150, y: 30},
  peer_review: {name: 'Peer reviewers', kind: 'llm', icon: '5', arch: 'peer_review', x: 1150, y: 230},
  vote: {name: 'Borda vote', kind: 'llm', icon: '5', arch: 'vote', x: 1150, y: 430},
  revision: {name: 'Revision (top 5)', kind: 'llm', icon: '5', arch: 'revision', x: 1150, y: 630},
  cio: {name: 'CIO agent', kind: 'llm', icon: '6', arch: 'cio', x: 1440, y: 280},
  memo: {name: 'Board memo', kind: 'out', icon: 'M', x: 1730, y: 300},
};
const ORDER = Object.keys(NODES);
const EDGES = [
  ['data', 'macro', '62 FRED series'], ['data', 'cma_methods', 'returns, yields, valuations'], ['data', 'covariance', 'monthly returns'],
  ['macro', 'cma_judge', 'macro-view.json'], ['cma_methods', 'cma_judge', 'cma_methods.json'],
  ['cma_judge', 'pc', 'cma.json ×18'], ['covariance', 'pc', 'covariance.json'],
  ['pc', 'cro', 'pc_proposal ×15'], ['cro', 'peer_review', 'cro_report ×15'], ['peer_review', 'vote', 'peer reviews'],
  ['vote', 'revision', 'shortlist'], ['revision', 'cio', 'candidates + tally'], ['cio', 'memo', 'cio_decision.json'],
];
const present = id => S.nodes[id]?.present;
function activeEdges() {
  // A removed agent is bypassed: its inputs flow straight on to whatever came after it.
  const preds = (v, seen = new Set()) => EDGES.filter(e => e[1] === v).flatMap(([u, , l]) => {
    if (seen.has(u)) return [];
    seen.add(u);
    return present(u) ? [[u, l]] : preds(u, seen).map(([p]) => [p, `${l} (bypassed)`]);
  });
  const out = [], key = new Set();
  for (const v of ORDER) if (present(v)) for (const [u, l] of preds(v)) { const k = `${u}>${v}`; if (!key.has(k)) { key.add(k); out.push([u, v, l]); } }
  return out;
}
function resetWorkflow() {
  const b = S.b;
  S.nodes = Object.fromEntries(ORDER.map(id => [id, {x: NODES[id].x, y: NODES[id].y, present: true}]));
  S.pc = new Set((b.committee?.candidates || []).map(c => c.id));
  S.tech = b.cio?.method || 'regime_conditional';
  S.step = -1; stopPlay();
}

// ============================================================ data loading and live updates
async function getJSON(u) { const r = await fetch(u, {cache: 'no-store'}); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); }
async function loadMeta() {
  try { S.meta = await getJSON('api/meta'); S.api = true; } catch (e) { S.meta = await getJSON('data/meta.json'); S.api = false; }
  S.groupOf = Object.fromEntries(S.meta.assets.map(a => [a.id, a.group]));
  S.sig = S.meta.signature; $('#live').hidden = !S.api;
}
async function loadRun(id, force = false) {
  if (!S.cache[id] || force) S.cache[id] = await getJSON(S.api ? `api/run/${encodeURIComponent(id)}` : `data/run-${encodeURIComponent(id)}.json`);
  return S.cache[id];
}
const latestId = () => (S.meta.runs.find(r => r.status === 'complete') || S.meta.runs[0])?.id;
function fillPicker() {
  const sel = $('#run');
  sel.innerHTML = `<option value="__latest">Latest: ${esc(latestId())}</option>` + S.meta.runs.map(r => `<option value="${esc(r.id)}">${esc(r.id)} · ${esc(r.as_of)} · ${esc(r.status)}${r.paid ? '' : ' · free'}</option>`).join('');
  sel.value = S.follow ? '__latest' : S.runId;
}
async function switchRun(id) { S.runId = id; S.b = await loadRun(id); resetWorkflow(); renderAll(); fit(); }
async function poll() {
  try {
    const {signature} = await getJSON('api/signature');
    if (signature === S.sig) return;
    const before = latestId(); await loadMeta(); S.cache = {};
    fillPicker();
    if (S.follow && latestId() !== before) { await switchRun(latestId()); toast(`New run ${S.runId} loaded.`); }
  } catch (e) { /* server restarting */ }
}

// ============================================================ what-if evaluation
function evaluate() {
  const b = S.b, com = b.committee || {candidates: [], ballots: []};
  const has = Object.fromEntries(ORDER.map(id => [id, !!present(id)]));
  const ids = com.candidates.map(c => c.id).filter(id => S.pc.has(id));
  const included = new Set(ids);
  const tally = Engine.recount(com, included, {vote: has.vote});
  const byId = Object.fromEntries(com.candidates.map(c => [c.id, c]));
  // Only a shortlisted candidate revises, and only the run's shortlist has revisions on file.
  const useRevised = id => has.revision && tally.shortlist.includes(id) && byId[id].revised;
  const version = id => (useRevised(id) ? byId[id].revised : byId[id].proposal) || {};
  const weightsOf = Object.fromEntries(ids.map(id => [id, version(id).weights || {}]));
  const issues = [];
  if (!has.cma_judge && !has.cma_methods) issues.push('No return forecasts: every portfolio needs the CMAs.');
  if (!has.covariance) issues.push('No risk model: the portfolio agents get no covariance matrix.');
  if (!has.pc || ids.length < 2) issues.push('The committee needs at least two portfolio agents.');
  if (!has.cio) issues.push('No CIO: nothing is chosen or recommended.');
  const runIds = com.candidates.map(c => c.id);
  const unchanged = ORDER.every(id => has[id]) && runIds.length === ids.length && runIds.every(id => included.has(id));
  const out = {has, ids, tally, weightsOf, issues, unchanged, version};
  if (issues.length && (!has.cio || !has.pc || ids.length < 2)) return out;
  const C = Engine.covariance(b.covariance), mu = Object.fromEntries(b.cma.map(a => [a.asset, a.final_pct])), rf = mu.cash ?? 0;
  const ctx = {C, mu, rf, bench: S.meta.benchmark};
  out.ctx = ctx;
  const exact = unchanged && (b.ensembles || []).find(e => e.method === S.tech);
  if (exact) {
    out.result = {exact: true, method: S.tech, weights: exact.weights, candidate: exact.candidate_weights, return_pct: exact.return_pct, vol_pct: exact.vol_pct, te_pct: exact.te_pct, sharpe: exact.sharpe, holdings: 1 / Object.values(exact.weights).reduce((s, x) => s + x * x, 0), compliant: exact.compliant, offered: exact.offered, violations: exact.violations, repair: exact.repair, moved: exact.repair_moved_pct, dd: exact.drawdown_pct};
  } else if (unchanged && !b.ensembles && S.tech === b.cio?.method) {
    out.result = {exact: true, method: S.tech, weights: b.cio.weights, candidate: b.cio.candidate_weights, return_pct: b.cio.return_pct, vol_pct: b.cio.vol_pct, te_pct: b.cio.te_pct, sharpe: b.cio.sharpe, holdings: 1 / Object.values(b.cio.weights).reduce((s, x) => s + x * x, 0), compliant: b.cio.compliance?.compliant, offered: true, violations: [], moved: b.cio.repair?.asset_turnover_pct};
  } else {
    const sc = b.cio?.scores || {};
    const t = Engine.technique(S.tech, {ids, weightsOf, C, tally, sharpe: Object.fromEntries(ids.map(id => [id, byId[id].risk?.backtest_sharpe])), regimeFit: Object.fromEntries(ids.map(id => [id, sc[id]?.regime_fit])), compliant: Object.fromEntries(ids.map(id => [id, version(id).compliant])), has: {cro: has.cro, macro: has.macro, vote: has.vote}});
    if (t.error) { out.error = t.error; return out; }
    const w = Engine.blend(t.w, weightsOf), s = Engine.stats(w, ctx), ips = S.meta.ips;
    const violations = [];
    if (s.vol_pct < ips.vol_min_pct - 1e-6 || s.vol_pct > ips.vol_max_pct + 1e-6) violations.push(`volatility ${f(s.vol_pct, 2)}% outside the ${ips.vol_min_pct}–${ips.vol_max_pct}% band`);
    if (s.te_pct > ips.te_max_pct + 1e-6) violations.push(`tracking error ${f(s.te_pct, 2)}% above ${ips.te_max_pct}%`);
    out.result = {exact: false, method: S.tech, weights: w, candidate: t.w, ...s, compliant: !violations.length, violations};
  }
  return out;
}

// ============================================================ rendering: library
function libItems() {
  const m = S.meta.methods;
  return [
    {h: 'Pipeline agents', items: ORDER.filter(id => !NODES[id].fixed).map(id => ({type: 'node', id, name: NODES[id].name, c: KIND[NODES[id].kind].c, used: present(id)}))},
    {h: 'Portfolio methods (stage 4)', items: m.pc.map(x => ({type: 'pc', id: x.id, name: x.name, c: CAT[x.category] || 'var(--slate)', used: S.pc.has(x.id), missing: !S.b.committee?.candidates.some(c => c.id === x.id)}))},
    {h: 'CIO ensemble techniques (stage 6)', items: m.ensembles.map(x => ({type: 'ens', id: x.id, name: cap(x.id), c: 'var(--orange)', used: S.tech === x.id}))},
  ];
}
function renderLib() {
  const q = $('#search').value.trim().toLowerCase();
  $('#presets').innerHTML = `<p class="lib-h">Try a what-if</p>${PRESETS.map((x, i) => `<button class="preset" data-preset="${i}" title="${esc(x.note)}">${esc(x.name)}</button>`).join('')}`;
  $('#presets').querySelectorAll('[data-preset]').forEach(x => x.onclick = () => preset(+x.dataset.preset));
  $('#lib').innerHTML = libItems().map(g => { const items = g.items.filter(i => !q || i.name.toLowerCase().includes(q) || i.id.includes(q));
    return items.length ? `<p class="lib-h">${esc(g.h)}</p>${items.map(i => `<div class="item ${i.used ? 'used' : ''}" draggable="${i.missing ? 'false' : 'true'}" data-type="${i.type}" data-id="${esc(i.id)}" title="${i.missing ? 'not in this run' : i.used ? 'in the workflow' : 'drag into the workflow'}" style="--c:${i.c}">
      <span class="dot"></span><span class="nm">${esc(i.name)}${i.missing ? ' <span class="small">(not in this run)</span>' : ''}</span>
      <button class="add" data-add="1" aria-label="Add ${esc(i.name)}" ${i.used || i.missing ? 'disabled' : ''}>+</button></div>`).join('')}` : ''; }).join('');
  $('#lib').querySelectorAll('.item').forEach(el => {
    el.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/plain', JSON.stringify({type: el.dataset.type, id: el.dataset.id})); ev.dataTransfer.effectAllowed = 'copy'; S.dragging = {type: el.dataset.type, id: el.dataset.id}; markDropTargets(true); });
    el.addEventListener('dragend', () => { S.dragging = null; markDropTargets(false); $('#dropmsg').hidden = true; $('#canvas').classList.remove('dragover'); });
    el.addEventListener('click', ev => { if (ev.target.dataset.add) { add(el.dataset.type, el.dataset.id); return; } select(el.dataset.type === 'node' ? {kind: 'node', id: el.dataset.id} : {kind: el.dataset.type, id: el.dataset.id}); });
  });
}
function markDropTargets(on) {
  const d = S.dragging;
  document.querySelectorAll('.node').forEach(n => n.classList.toggle('drop', !!(on && d && ((d.type === 'pc' && n.dataset.id === 'pc') || (d.type === 'ens' && n.dataset.id === 'cio')))));
}
function add(type, id, at) {
  if (type === 'node') {
    if (present(id)) return toast(`${NODES[id].name} is already in the workflow.`);
    S.nodes[id].present = true;
    if (at) { S.nodes[id].x = at.x - 115; S.nodes[id].y = at.y - 30; }
    toast(`${NODES[id].name} joined the workflow; it connects in its stage's place.`);
  } else if (type === 'pc') {
    if (S.pc.has(id)) return toast(`${mname(id)} is already a portfolio agent.`);
    if (!S.b.committee?.candidates.some(c => c.id === id)) return toast(`${mname(id)} did not run in ${S.runId}, so it has no portfolio to add.`);
    if (!present('pc')) S.nodes.pc.present = true;
    S.pc.add(id); toast(`${mname(id)} joined the portfolio agents; the vote and the CIO recount.`);
  } else if (type === 'ens') {
    if (!present('cio')) S.nodes.cio.present = true;
    S.tech = id; toast(`The CIO now blends with ${nice(id)}.`);
  }
  S.step = -1; renderAll();
}
function remove(type, id) {
  if (type === 'node') { S.nodes[id].present = false; if (S.sel.id === id) S.sel = {kind: 'node', id: 'cio'}; toast(`${NODES[id].name} removed; its inputs now flow straight on.`); }
  if (type === 'pc') { S.pc.delete(id); toast(`${mname(id)} left the committee; ballots and ensembles recount without it.`); }
  S.step = -1; renderAll();
}

// ============================================================ rendering: nodes and edges
function nodeBody(id, ev) {
  const b = S.b, m = b.macro, c = b.cio;
  switch (id) {
    case 'data': { const n = (m?.dimensions || []).reduce((s, d) => s + d.indicators.length, 0); return `<b>${n}</b> macro indicators · <b>18</b> asset classes<br>as of <b>${esc(b.summary.as_of)}</b>`; }
    case 'macro': return m ? `<b>${esc(cap(m.regime))}</b> · confidence ${f(m.confidence_score, 2)}<br>recession ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}%` : 'no macro view';
    case 'cma_methods': return `${new Set(b.cma.flatMap(a => a.methods.map(x => x.method))).size - 1} methods + an auto-blend per asset`;
    case 'cma_judge': {
      const cells = b.cma.map(a => { const d = num(a.final_pct) && num(a.blend_pct) ? a.final_pct - a.blend_pct : 0; const k = Math.min(1, Math.abs(d) / 1.5);
        return `<i title="${esc(a.name)} ${sgn(d, 2)}pp vs blend" style="background:color-mix(in srgb, ${d < 0 ? 'var(--orange)' : 'var(--cobalt)'} ${Math.round(15 + 85 * k)}%, var(--panel))"></i>`; }).join('');
      return `judged vs rule-based blend, per asset<div class="mini">${cells}</div>`;
    }
    case 'covariance': return b.covariance ? `<b>${esc(nice(b.covariance.method))}</b> chosen of ${b.covariance.validation.length} estimators` : '–';
    case 'pc': {
      const chips = (b.committee?.candidates || []).filter(x => S.pc.has(x.id)).map(x => `<span class="chip ${ev.tally.shortlist.includes(x.id) ? 'sl' : ''}" data-chip="${esc(x.id)}" style="--c:${CAT[x.category]}" title="${ev.tally.shortlist.includes(x.id) ? 'shortlisted' : ''}">${esc(mname(x.id))}<button class="cx" data-rm="${esc(x.id)}" aria-label="Remove ${esc(mname(x.id))}">×</button></span>`).join('');
      return `<b>${S.pc.size}</b> agents · drop a method here<div class="chips">${chips}</div>`;
    }
    case 'cro': { const n = ev.ids.filter(id => ev.version(id).compliant).length; return `<b>${n}</b> of ${ev.ids.length} meet every IPS limit alone`; }
    case 'peer_review': { const r = (b.committee?.reviews || []).filter(x => S.pc.has(x.reviewer) && S.pc.has(x.reviewed)); return `<b>${r.length}</b> reviews · mean score ${f(r.reduce((s, x) => s + x.score, 0) / (r.length || 1), 2)}`; }
    case 'vote': return present('vote') ? `<b>${ev.tally.ballots}</b> ballots · leader <b>${esc(mname(ev.tally.ranked[0]))}</b>` : '–';
    case 'revision': { const n = ev.tally.shortlist.filter(id => b.committee.candidates.find(x => x.id === id)?.revised).length; return `<b>${n}</b> of ${ev.tally.shortlist.length} shortlisted revised`; }
    case 'cio': return `${c ? `<b>${pct(ev.result?.return_pct, 2)}</b> return · <b>${pct(ev.result?.vol_pct, 2)}</b> vol` : esc(b.escalation ? 'escalated in this run' : 'no decision')}<div class="slot">technique: <b>${esc(nice(S.tech))}</b><br><span class="small">drop an ensemble technique here</span></div>`;
    case 'memo': { const g = c?.grounding; return g ? `<b>${g.checked - g.unsupported.length}/${g.checked}</b> figures traced to evidence` : (c ? 'board memo' : 'no memo'); }
    default: return '';
  }
}
function renderNodes(ev) {
  const stepIds = steps(), cur = stepIds[S.step];
  $('#nodes').innerHTML = ORDER.filter(present).map(id => { const n = NODES[id], p = S.nodes[id], k = KIND[n.kind];
    const st = S.step < 0 ? '' : id === cur ? 'active' : stepIds.indexOf(id) < S.step ? 'done' : 'future';
    return `<div class="node ${S.sel.kind === 'node' && S.sel.id === id ? 'sel' : ''} ${st}" data-id="${id}" style="left:${p.x}px;top:${p.y}px;${n.w ? `width:${n.w}px` : ''}" tabindex="0" role="button" aria-label="${esc(n.name)}">
      ${id !== 'data' ? '<span class="port in"></span>' : ''}${id !== 'memo' ? '<span class="port out"></span>' : ''}
      <div class="nhead"><span class="nicon" style="--c:${k.c}">${esc(n.icon)}</span><span class="ntitle">${esc(n.name)}<br><span class="tag ${k.tag}">${esc(k.label)}</span></span>${n.fixed ? '' : `<button class="nx" data-x="${id}" aria-label="Remove ${esc(n.name)}">×</button>`}</div>
      <div class="nbody">${nodeBody(id, ev)}</div></div>`; }).join('');
  bindNodes();
  requestAnimationFrame(drawEdges);
}
function nodeBox(id) { const el = document.querySelector(`.node[data-id="${id}"]`), p = S.nodes[id]; return {x: p.x, y: p.y, w: el?.offsetWidth || 230, h: el?.offsetHeight || 80}; }
function drawEdges() {
  const stepIds = steps(), cur = stepIds[S.step];
  const svg = $('#edges');
  svg.innerHTML = activeEdges().map(([u, v, label]) => {
    const a = nodeBox(u), z = nodeBox(v), x1 = a.x + a.w, y1 = a.y + 28, x2 = z.x, y2 = z.y + 28, dx = Math.max(40, (x2 - x1) / 2);
    const d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`, on = v === cur;
    return `<path class="edge ${on ? 'on' : ''}" d="${d}"/>${on ? `<circle class="packet" r="6"><animateMotion dur="1.4s" repeatCount="indefinite" path="${d}"/></circle>` : ''}
      <text class="elabel" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" text-anchor="middle">${esc(label)}</text>`;
  }).join('');
}
function bindNodes() {
  document.querySelectorAll('.node').forEach(el => {
    const id = el.dataset.id;
    el.querySelector('.nhead').addEventListener('pointerdown', ev => startNodeDrag(ev, id));
    el.addEventListener('click', ev => {
      if (S.justDragged) return;
      if (ev.target.dataset.x) { remove('node', ev.target.dataset.x); return; }
      if (ev.target.dataset.rm) { ev.stopPropagation(); remove('pc', ev.target.dataset.rm); return; }
      const chip = ev.target.closest('[data-chip]');
      if (chip) { select({kind: 'pc', id: chip.dataset.chip}); return; }
      select({kind: 'node', id});
    });
    el.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target === el) select({kind: 'node', id}); });
  });
}

// ============================================================ canvas: pan, zoom, drag, drop
const canvas = $('#canvas'), world = $('#world');
function applyView(smooth = false) {
  const {x, y, z} = S.view;
  // Semantic zoom, as in n8n: far out, a node is its icon and name; its details appear as you
  // zoom in or step to it. Edges are redrawn because the node heights change.
  const far = z < 0.62;
  if (far !== canvas.classList.contains('far')) { canvas.classList.toggle('far', far); requestAnimationFrame(drawEdges); }
  world.style.transition = smooth ? 'transform .5s ease' : 'none';
  world.style.transform = `translate(${x}px,${y}px) scale(${z})`;
  canvas.style.backgroundSize = `${22 * z}px ${22 * z}px`;
  canvas.style.backgroundPosition = `${x}px ${y}px`;
}
function toWorld(cx, cy) { const r = canvas.getBoundingClientRect(); return {x: (cx - r.left - S.view.x) / S.view.z, y: (cy - r.top - S.view.y) / S.view.z}; }
function fit(smooth = false) {
  const ids = ORDER.filter(present); if (!ids.length) return;
  const boxes = ids.map(nodeBox), x0 = Math.min(...boxes.map(b => b.x)), y0 = Math.min(...boxes.map(b => b.y)), x1 = Math.max(...boxes.map(b => b.x + b.w)), y1 = Math.max(...boxes.map(b => b.y + b.h));
  const r = canvas.getBoundingClientRect(), top = ($('#result').offsetHeight || 0) + 16;
  const z = Math.max(0.3, Math.min(1, (r.width - 40) / (x1 - x0), (r.height - top - 70) / (y1 - y0)));
  S.view = {z, x: 20 - x0 * z + Math.max(0, (r.width - 40 - (x1 - x0) * z) / 2), y: top - y0 * z + Math.max(0, (r.height - top - 70 - (y1 - y0) * z) / 2)};
  applyView(smooth);
}
function focusNode(id) {
  const b = nodeBox(id), r = canvas.getBoundingClientRect(), z = Math.max(S.view.z, 0.75), top = ($('#result').offsetHeight || 0) + 12;
  S.view = {z, x: r.width * 0.45 - (b.x + b.w / 2) * z, y: top + (r.height - top - 70) * 0.45 - (b.y + b.h / 2) * z};
  applyView(true);
}
function zoomAt(factor, cx, cy) {
  const r = canvas.getBoundingClientRect(), px = (cx ?? r.left + r.width / 2) - r.left, py = (cy ?? r.top + r.height / 2) - r.top;
  const z = Math.max(0.25, Math.min(1.8, S.view.z * factor)), k = z / S.view.z;
  S.view = {z, x: px - (px - S.view.x) * k, y: py - (py - S.view.y) * k}; applyView();
}
canvas.addEventListener('wheel', ev => { ev.preventDefault(); zoomAt(ev.deltaY < 0 ? 1.1 : 1 / 1.1, ev.clientX, ev.clientY); }, {passive: false});
canvas.addEventListener('pointerdown', ev => {
  if (ev.target.closest('.node, .result, .zoomctl')) return;
  const sx = ev.clientX, sy = ev.clientY, v0 = {...S.view};
  canvas.classList.add('panning'); canvas.setPointerCapture(ev.pointerId);
  const move = e => { S.view = {...v0, x: v0.x + e.clientX - sx, y: v0.y + e.clientY - sy}; applyView(); };
  const up = () => { canvas.classList.remove('panning'); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', up); };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up);
});
function startNodeDrag(ev, id) {
  if (ev.target.closest('button')) return;
  ev.preventDefault();
  const el = document.querySelector(`.node[data-id="${id}"]`), sx = ev.clientX, sy = ev.clientY, p0 = {...S.nodes[id]};
  let moved = false;
  el.setPointerCapture(ev.pointerId);
  const move = e => { const dx = (e.clientX - sx) / S.view.z, dy = (e.clientY - sy) / S.view.z; if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
    S.nodes[id].x = p0.x + dx; S.nodes[id].y = p0.y + dy; el.style.left = `${S.nodes[id].x}px`; el.style.top = `${S.nodes[id].y}px`; drawEdges(); };
  const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); if (moved) { S.justDragged = true; setTimeout(() => { S.justDragged = false; }, 50); } };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
}
canvas.addEventListener('dragover', ev => {
  ev.preventDefault(); canvas.classList.add('dragover');
  const d = S.dragging, m = $('#dropmsg');
  if (d) { m.hidden = false; m.textContent = d.type === 'pc' ? `Drop: ${mname(d.id)} joins the portfolio agents` : d.type === 'ens' ? `Drop: the CIO uses ${nice(d.id)}` : `Drop: add ${NODES[d.id]?.name || d.id} here`; }
});
canvas.addEventListener('dragleave', ev => { if (ev.target === canvas) { canvas.classList.remove('dragover'); $('#dropmsg').hidden = true; } });
canvas.addEventListener('drop', ev => {
  ev.preventDefault(); canvas.classList.remove('dragover'); $('#dropmsg').hidden = true; markDropTargets(false);
  let d; try { d = JSON.parse(ev.dataTransfer.getData('text/plain')); } catch (e) { return; }
  add(d.type, d.id, toWorld(ev.clientX, ev.clientY));
});
$('#zin').onclick = () => zoomAt(1.2); $('#zout').onclick = () => zoomAt(1 / 1.2); $('#zfit').onclick = () => fit(true);

// ============================================================ stepping through the process
const steps = () => ORDER.filter(present);
function narration(id, ev) {
  const b = S.b, m = b.macro, c = b.cio, r = ev.result;
  const n = (m?.dimensions || []).reduce((s, d) => s + d.indicators.length, 0);
  const cma = b.cma.filter(a => num(a.final_pct) && num(a.blend_pct)), shift = cma.reduce((s, a) => s + a.final_pct - a.blend_pct, 0) / (cma.length || 1);
  const reviews = (b.committee?.reviews || []).filter(x => S.pc.has(x.reviewer) && S.pc.has(x.reviewed));
  const val = b.covariance?.validation.find(v => v.method === b.covariance.method);
  const T = {
    data: ['Data comes in', `The pipeline reads ${n} macro indicators across four dimensions and the monthly returns of 18 asset classes, everything as it stood on ${b.summary.as_of}.`],
    macro: ['The macro agent reads the economy', m ? `Scripts score growth, inflation, policy and financial conditions (${m.dimensions.map(d => `${nice(d.dimension)} ${sgn(d.score, 2)}`).join(', ')}). The LLM reads them and calls ${nice(m.regime)} at ${f(m.confidence_score, 2)} confidence, with a ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}% chance of recession.` : 'No macro view in this run.'],
    cma_methods: ['Scripts forecast returns', `For each of the 18 asset classes, ${new Set(b.cma.flatMap(a => a.methods.map(x => x.method))).size - 1} forecasting methods produce candidate returns, and a confidence-weighted blend combines them. No model is involved yet.`],
    cma_judge: ['18 judges pick the forecasts', `One LLM judge per asset weighs the candidates against the regime, valuations and signals. It must stay inside the candidates' range. On average the judges landed ${sgn(shift, 2)} points from the rule-based blend.`],
    covariance: ['The risk model is chosen', b.covariance ? `Five covariance estimators are scored on how well they forecast volatility out of sample. The agent picks ${nice(b.covariance.method)}${val ? ` (error ${f(val.abs_log_error, 3)})` : ''}.` : ''],
    pc: ['Portfolio agents propose', `${ev.ids.length} agents each build a portfolio with their own method, from equal weight to Black-Litterman, and write the case for it. ${ev.ids.filter(id => ev.version(id).compliant).length} meet every IPS limit on their own.`],
    cro: ['The risk officer reports', `A chief risk officer reads each candidate's risk metrics (volatility, drawdown, tail loss, tracking error) and says which risk binds. ${ev.ids.filter(id => ev.version(id).compliant).length} of ${ev.ids.length} pass every hard limit.`],
    peer_review: ['Agents review each other', `${reviews.length} peer reviews: each agent critiques two others, one in its own family and one outside, scoring them from 0 to 1 (mean ${f(reviews.reduce((s, x) => s + x.score, 0) / (reviews.length || 1), 2)}).`],
    vote: ['The committee votes', `${ev.tally.ballots} Borda ballots: each agent ranks its top five (5 to 1 points) and may flag one last (−2). Blended with the metric score, ${ev.tally.ranked.slice(0, 3).map(mname).join(', ')} lead; the shortlist is ${ev.tally.shortlist.map(mname).join(', ')}.`],
    revision: ['The shortlist revises', `The five shortlisted agents read their reviews and may change their portfolios before the CIO sees them.`],
    cio: ['The CIO decides', r ? `The CIO blends the candidates into eight ensembles, keeps those inside the IPS, and here uses ${nice(r.method)}: ${pct(r.return_pct, 2)} expected return at ${pct(r.vol_pct, 2)} volatility${r.exact ? '' : ' (what-if)'}.` : (ev.error || b.escalation || 'No allocation.')],
    memo: ['The board memo', c?.grounding ? `The CIO writes a memo for non-technical trustees. ${c.grounding.checked - c.grounding.unsupported.length} of its ${c.grounding.checked} figures trace to the computed evidence.` : 'The CIO writes a memo for non-technical trustees.'],
  };
  return T[id] || [NODES[id].name, ''];
}
function renderStepper(ev) {
  const ids = steps(), cur = ids[S.step];
  const [t, p] = cur ? narration(cur, ev) : ['Step through the process', `Press Next or Play to walk the ${ids.length} agents in order. Each step lights the agent, the files it receives, and what it did in run ${S.runId}.`];
  $('#stepper').innerHTML = `<div class="sbtns"><button class="sb" id="sprev" ${S.step <= 0 ? 'disabled' : ''} aria-label="Previous step">◀</button><button class="sb primary" id="splay">${S.playing ? 'Pause' : S.step >= 0 ? 'Play' : 'Play all'}</button><button class="sb" id="snext" ${S.step >= ids.length - 1 ? 'disabled' : ''} aria-label="Next step">▶</button></div>
    <div class="stext"><h2>${cur ? `Step ${S.step + 1} of ${ids.length} · ` : ''}${esc(t)}</h2><p>${esc(p)}</p></div>
    <div class="sdots">${ids.map((id, i) => `<button class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}" data-s="${i}" title="${esc(NODES[id].name)}" aria-label="Step ${i + 1}: ${esc(NODES[id].name)}"></button>`).join('')}</div>`;
  $('#sprev').onclick = () => goStep(S.step - 1);
  $('#snext').onclick = () => goStep(S.step + 1);
  $('#splay').onclick = () => (S.playing ? stopPlay() : startPlay());
  document.querySelectorAll('.sdots button').forEach(x => x.onclick = () => goStep(+x.dataset.s));
}
function goStep(i) {
  const ids = steps();
  S.step = Math.max(0, Math.min(ids.length - 1, i));
  const id = ids[S.step];
  S.sel = {kind: 'node', id}; S.tab = 'outputs';
  renderAll(false); focusNode(id);
}
function startPlay() {
  S.playing = true;
  if (S.step >= steps().length - 1) S.step = -1;
  goStep(S.step + 1);
  S.timer = setInterval(() => { if (S.step >= steps().length - 1) { stopPlay(); renderStepper(evaluate()); return; } goStep(S.step + 1); }, 4200);
  renderStepper(evaluate());
}
function stopPlay() { S.playing = false; clearInterval(S.timer); }

// ============================================================ inspector
function select(sel) { S.sel = sel; if (!tabsFor(sel).includes(S.tab)) S.tab = 'method'; renderAll(false); }
function tabsFor(sel) {
  if (sel.kind === 'ens') return ['method'];
  if (sel.kind === 'pc') return ['method', 'inputs', 'outputs', 'judging'];
  return ['method', 'inputs', 'outputs', ...(['macro', 'cma_judge', 'covariance', 'cro', 'peer_review', 'vote', 'cio', 'memo'].includes(sel.id) ? ['judging'] : [])];
}
const TABNAME = {method: 'Method', inputs: 'Inputs', outputs: 'Outputs', judging: 'Judging & voting'};
function renderInspector(ev) {
  const sel = S.sel, el = $('#inspector'), arch = S.meta.architecture.stages.flatMap(s => s.agents);
  let title, kind, icon;
  if (sel.kind === 'node') { const n = NODES[sel.id]; title = n.name; kind = KIND[n.kind]; icon = n.icon; }
  else if (sel.kind === 'pc') { title = mname(sel.id); kind = KIND.llm; icon = '4'; }
  else { title = cap(sel.id); kind = {c: 'var(--orange)', tag: 't-script', label: 'CIO technique (script)'}; icon = '6'; }
  const tabs = tabsFor(sel);
  if (!tabs.includes(S.tab)) S.tab = tabs[0];
  const body = ({method: tabMethod, inputs: tabInputs, outputs: tabOutputs, judging: tabJudging})[S.tab](sel, ev, arch);
  el.innerHTML = `<div class="ihead"><span class="nicon" style="--c:${kind.c}">${esc(icon)}</span><div><h2>${esc(title)}</h2><span class="tag ${kind.tag}">${esc(kind.label)}</span>${sel.kind === 'node' && !present(sel.id) ? '<span class="tag t-plain">not in the workflow</span>' : ''}</div></div>
    <div class="tabs" role="tablist">${tabs.map(t => `<button role="tab" aria-selected="${t === S.tab}" class="${t === S.tab ? 'on' : ''}" data-t="${t}">${TABNAME[t]}</button>`).join('')}</div><div id="tabbody">${body}</div>`;
  el.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { S.tab = x.dataset.t; renderInspector(evaluate()); });
  el.querySelectorAll('[data-pick]').forEach(x => x.onclick = () => select({kind: 'pc', id: x.dataset.pick}));
  el.querySelectorAll('[data-review]').forEach(x => x.onclick = () => showReview(x.dataset.review));
  const play = el.querySelector('#playballots'); if (play) play.onclick = () => playBallots(ev);
}
function io(cls, file, html) { return `<div class="io ${cls}"><p class="f">${esc(file)}</p>${html}</div>`; }
function bars(rows, {max, o = false, d = 1, unit = '%'} = {}) {
  const m = max ?? Math.max(...rows.map(r => Math.abs(r[1])), 0.0001);
  return `<div class="rows">${rows.map(([l, v, click]) => `<div class="row" ${click ? `data-pick="${esc(click)}" style="cursor:pointer"` : ''}><span>${esc(l)}</span><div class="track"><div class="bar ${o ? 'o' : ''}" style="width:${100 * Math.abs(v) / m}%"></div></div><span class="v">${f(v, d)}${unit}</span></div>`).join('')}</div>`;
}
function tabMethod(sel, ev, arch) {
  const b = S.b;
  if (sel.kind === 'pc') {
    const m = S.meta.methods.pc.find(x => x.id === sel.id) || {}, c = b.committee.candidates.find(x => x.id === sel.id);
    const r = sel.id === 'pc_researcher' && b.research ? `<h3>What the researcher proposed in this run</h3><p><b>${esc(b.research.method_name)}</b> (${esc(b.research.reference)})</p><p class="text">${esc(clip(b.research.objective, 400))}</p>` : '';
    return `<p><span class="tag" style="color:${CAT[m.category]}">${esc(nice(m.category))}</span><span class="tag t-plain">${m.uses_cmas ? 'uses the return forecasts' : 'ignores return forecasts'}</span></p>
      <p>${esc(m.doc || '')}</p><p class="small">Reference: ${esc(m.reference || '')}</p>${r}
      <h3>How the agent works</h3><p class="small">A script computes the weights with this method, tuning its own parameter toward the 8–12% volatility band where it has one. The LLM agent cannot change the weights; it writes the case for them (what the method assumes, where it is vulnerable), and it defends or revises them after peer review.</p>
      ${c ? `<details><summary>The agent's case in ${esc(S.runId)}</summary><p class="text">${esc(clip((c.revised || c.proposal)?.rationale, 1400))}</p></details>` : ''}`;
  }
  if (sel.kind === 'ens') {
    const m = S.meta.methods.ensembles.find(x => x.id === sel.id);
    return `<p>${esc(m?.doc || '')}</p><p class="small">One of the eight ways the CIO combines the candidate portfolios. Every ensemble is checked against the IPS; one that breaks a hard limit is repaired by shifting weight toward peer-approved candidates (at most 20% of the portfolio moved) or withheld, and the CIO chooses among those that pass.</p>
      <button class="sb primary" id="useens" ${S.tech === sel.id ? 'disabled' : ''}>${S.tech === sel.id ? 'In use by the CIO' : 'Use this technique'}</button>`;
  }
  const id = sel.id, a = arch.find(x => x.id === NODES[id].arch);
  if (id === 'data') return `<p>Not an agent: the data layer every agent reads through one store with an as-of date, so a historical run cannot see the future.</p><ul class="small"><li>62 FRED macro series in four dimensions (growth, inflation, monetary policy, financial conditions); 8 of them with real-time vintages</li><li>Monthly returns of 18 asset classes: ETFs, spliced before launch with documented proxies back to 1993</li><li>Valuations (Shiller CAPE, yields, spreads); WRDS/CRSP aggregates optional, each with a public fallback</li></ul>`;
  if (id === 'memo') return `<p>The CIO's board memo: the recommendation, expected performance against the 60/30/10 benchmark, the macro rationale, largest positions, key risks, rebalancing and IPS compliance, written for non-technical trustees.</p><p class="small">Every figure in it is checked against the evidence the CIO was given (decision 72); more than three untraced figures send the memo back to be rewritten.</p>`;
  const extra = {
    macro: 'Scripts turn the indicators into four dimension scores (each the average of its indicators\' z-scores) and a rule-based regime. The LLM reads the scores and the indicator table and decides the regime, the confidence and the recession odds, explaining any departure from the rule.',
    cma_methods: 'For each asset: historical premium, yield-based building blocks, valuation models (inverse Gordon, implied ERP from CAPE), Black-Litterman equilibrium and others, each with a confidence; plus the confidence-weighted auto-blend. Deterministic.',
    cma_judge: 'One judge per asset. It may keep the blend, pick one method or blend its own, but the contract rejects any number outside the candidates\' range.',
    covariance: 'Ledoit-Wolf, exponential, regime-conditional, recent-volatility and a regime-probability blend, each scored on 26 years of out-of-sample volatility forecasts. The agent picks one and says what would change its mind.',
    pc: '15 agents, each tied to one portfolio-construction method. Drop more methods in from the library, or remove some, and the vote and the CIO recount.',
    cro: 'The metrics (volatility, VaR, CVaR, backtest drawdown, tracking error, concentration, factor tilts) are computed by a script; the LLM says which risk binds and whether a breach is the method working or failing.',
    peer_review: 'A seeded pairing gives each agent two others to review, one in its own family and one outside. Each review scores 0 to 1, with strengths, weaknesses and technical errors.',
    vote: `Each agent casts a Borda ballot: 5, 4, 3, 2 and 1 points for its top five, −2 for one flagged last, never itself. Points are min-max scaled and blended with the six-dimension metric score (${f(100 * (b.committee?.vote_weight || 0), 0)}% vote, ${f(100 * (b.committee?.metric_weight || 0), 0)}% metric in this regime). The top five, adjusted to span at least three families, form the shortlist.`,
    revision: 'Each shortlisted agent answers every review and may revise its portfolio (or keep it). The CIO sees the revised versions.',
    cio: `Builds eight ensembles of the candidates, checks each against the IPS (repairing or withholding those that fail), scores them on the same six dimensions as the candidates and chooses one, explaining the trade-off. Current technique: <b>${esc(nice(S.tech))}</b>. ${esc(S.meta.methods.ensembles.find(x => x.id === S.tech)?.doc || '')}`,
  }[id] || '';
  return `<p>${esc(a?.role || '')}</p><p class="small">${extra}</p>
    ${a ? `<h3>Built from</h3><p class="small">${a.tier ? `Model: ${a.tier === 'flagship' ? 'Claude Opus (flagship tier)' : 'Claude Sonnet (low-cost tier)'} · ` : ''}writes <code>${esc(a.contract)}</code>${a.free ? ` · free mode: ${esc(a.free)}` : ''}</p>
    ${a.skills.map(s => `<details><summary>Skill: ${esc(nice(s.id))}</summary><p class="small">${esc(s.summary || '')}</p></details>`).join('')}` : ''}
    ${S.b.timing?.[{cma_judge: 'cma', cma_methods: 'cma', peer_review: 'committee', vote: 'committee', revision: 'committee', cro: 'committee'}[id] || id] ? `<p class="small">In ${esc(S.runId)}: ${S.b.timing[{cma_judge: 'cma', cma_methods: 'cma', peer_review: 'committee', vote: 'committee', revision: 'committee', cro: 'committee'}[id] || id].calls} model calls for this stage group.</p>` : ''}`;
}
function tabInputs(sel, ev) {
  const b = S.b;
  if (sel.kind === 'pc') return io('in', 'cma.json ×18', `<p class="small">The judged return per asset.</p>${bars(b.cma.map(a => [short(a.asset), a.final_pct]), {d: 2})}`) + io('in', 'covariance.json', `<p class="small">${esc(nice(b.covariance?.method))}: the 18×18 risk model.</p>`);
  const id = sel.id, m = b.macro;
  switch (id) {
    case 'data': return '<p class="small">External sources: FRED, Yahoo Finance, Kenneth French, Shiller, US Treasury; WRDS/CRSP optional.</p>';
    case 'macro': return m ? m.dimensions.map(d => io('in', `${cap(d.dimension)} · score ${sgn(d.score, 2)}`, `<div class="scroll"><table><tr><th>Indicator</th><th class="r">z-score</th></tr>${d.indicators.slice(0, 12).map(i => `<tr><td>${esc(i.name)}</td><td class="r">${f(i.score, 2)}</td></tr>`).join('')}</table></div>`)).join('') : '';
    case 'cma_methods': return io('in', 'history and valuations', '<p class="small">Spliced monthly returns from 1993, Treasury yields, credit spreads, CAPE and payout yields, inflation expectations, ETF market values.</p>');
    case 'cma_judge': return io('in', 'cma_methods.json ×18', `<p class="small">Each asset's candidate forecasts (see Judging for all of them).</p>`) + io('in', 'macro-view.json', m ? `<p>${esc(cap(m.regime))}, confidence ${f(m.confidence_score, 2)}</p>` : '') + io('in', 'signals.json ×18', '<p class="small">Momentum, valuation and macro signals per asset.</p>');
    case 'covariance': return io('in', 'monthly returns, 1993 on', `<p class="small">${f(b.covariance?.window_years, 0)} years of returns for the 18 assets, and each estimator's out-of-sample record:</p>${bars((b.covariance?.validation || []).map(v => [nice(v.method), v.abs_log_error]), {d: 3, unit: ''})}`);
    case 'pc': return io('in', 'cma.json ×18', bars(b.cma.map(a => [short(a.asset), a.final_pct]), {d: 2})) + io('in', 'covariance.json', `<p>${esc(nice(b.covariance?.method))}</p>`);
    case 'cro': return io('in', `pc_proposal ×${ev.ids.length}`, `<p class="small">Every candidate's weights, plus the asset returns for its backtest.</p>`);
    case 'peer_review': return io('in', 'proposals + risk reports', `<p class="small">Each reviewer reads the other agent's proposal and its CRO report.</p>`);
    case 'vote': return io('in', 'proposals, reviews, metric scores', bars(ev.ids.map(id2 => [mname(id2), b.committee.candidates.find(c => c.id === id2).vote.metric ?? 0, id2]).sort((a, z) => z[1] - a[1]), {d: 2, unit: '', max: 1}));
    case 'revision': return io('in', 'the reviews of each shortlisted agent', `<p>${ev.tally.shortlist.map(mname).map(esc).join(', ')}</p>`);
    case 'cio': return io('in', 'candidates + tally + risk reports + reviews', `<p class="small">${ev.ids.length} candidates (revised where shortlisted), the vote tally, every CRO report and peer review, and the IPS.</p>${bars(ev.tally.ranked.map(i => [mname(i), ev.tally.composite[i], i]), {d: 2, unit: '', max: 1})}`);
    case 'memo': return io('in', 'cio_decision.json', `<p class="small">The chosen allocation and its statistics.</p>`);
  }
  return '';
}
function weightsTable(w) {
  const rows = Object.entries(w || {}).filter(([, v]) => v > 0.0005).sort((a, z) => z[1] - a[1]);
  return bars(rows.map(([a, v]) => [short(a), 100 * v]), {d: 1});
}
function tabOutputs(sel, ev) {
  const b = S.b;
  if (sel.kind === 'pc') {
    const c = b.committee.candidates.find(x => x.id === sel.id), p = ev.version(sel.id) || c.proposal || {};
    return io('out', `pc_proposal.json${c.revised && p === c.revised ? ' (revised)' : ''}`, `<p>${pct(p.return_pct, 2)} return · ${pct(p.vol_pct, 2)} vol · TE ${pct(p.te_pct, 2)} · eff. N ${f(p.effective_n, 1)}</p>
      ${p.compliant ? '<span class="tag t-ok">meets every IPS limit</span>' : `<p class="small" style="color:var(--bad)">${(p.violations || []).map(esc).join('<br>')}</p>`}${weightsTable(p.weights)}`);
  }
  const id = sel.id, m = b.macro, c = b.cio;
  switch (id) {
    case 'data': return io('out', 'the data lake', `<p class="small">Read by every agent with the run's as-of date: ${esc(b.summary.as_of)}.</p>`);
    case 'macro': return m ? io('out judged', 'macro-view.json', `<p><b>${esc(cap(m.regime))}</b>${m.qualifier ? `: ${esc(m.qualifier)}` : ''}</p><p>Confidence ${f(m.confidence_score, 2)} (${esc(m.confidence)}), recession ${f(m.recession?.low_pct, 0)}–${f(m.recession?.high_pct, 0)}%</p><details><summary>Narrative</summary><p class="text">${esc(m.narrative)}</p></details>`) : '';
    case 'cma_methods': return io('out', 'cma_methods.json ×18', `<div class="scroll"><table><tr><th>Asset</th><th class="r">Range</th><th class="r">Blend</th></tr>${b.cma.map(a => `<tr><td>${esc(short(a.asset))}</td><td class="r">${a.range ? `${f(a.range[0], 1)}–${f(a.range[1], 1)}` : '–'}</td><td class="r">${pct(a.blend_pct, 2)}</td></tr>`).join('')}</table></div>`);
    case 'cma_judge': return io('out judged', 'cma.json ×18', `<div class="scroll"><table><tr><th>Asset</th><th class="r">Blend</th><th class="r">Judged</th><th class="r">Δ</th></tr>${b.cma.map(a => `<tr><td>${esc(short(a.asset))}</td><td class="r">${pct(a.blend_pct, 2)}</td><td class="r">${pct(a.final_pct, 2)}</td><td class="r">${sgn(a.final_pct - a.blend_pct, 2)}</td></tr>`).join('')}</table></div>`);
    case 'covariance': return io('out judged', 'covariance.json', `<p>${esc(nice(b.covariance?.method))}, ${f(b.covariance?.window_years, 0)} years</p>${bars(Object.entries(b.covariance?.vols_pct || {}).sort((a, z) => z[1] - a[1]).map(([a, v]) => [short(a), v]), {d: 1})}`);
    case 'pc': return io('out', `${ev.ids.length} proposals`, `<div class="scroll"><table><tr><th>Agent</th><th class="r">Return</th><th class="r">Vol</th><th>IPS</th></tr>${ev.ids.map(i => { const p = ev.version(i); return `<tr class="click" data-pick="${esc(i)}" style="cursor:pointer"><td>${esc(mname(i))}</td><td class="r">${pct(p.return_pct, 2)}</td><td class="r">${pct(p.vol_pct, 2)}</td><td>${p.compliant ? '<span class="tag t-ok">ok</span>' : '<span class="tag t-bad">breach</span>'}</td></tr>`; }).join('')}</table></div>`);
    case 'cro': return io('out judged', 'cro_report ×15', `<div class="scroll"><table><tr><th>Candidate</th><th class="r">Risk score</th><th class="r">Drawdown</th></tr>${ev.ids.map(i => b.committee.candidates.find(x => x.id === i)).sort((a, z) => (z.risk.score || 0) - (a.risk.score || 0)).map(x => `<tr class="click" data-pick="${esc(x.id)}" style="cursor:pointer"><td>${esc(mname(x.id))}</td><td class="r">${f(x.risk.score, 2)}</td><td class="r">${pct(x.risk.drawdown_pct, 1)}</td></tr>`).join('')}</table></div>`);
    case 'peer_review': { const r = b.committee.reviews.filter(x => S.pc.has(x.reviewer) && S.pc.has(x.reviewed)); return io('out judged', `${r.length} peer_review files`, bars(ev.ids.map(i => { const g = r.filter(x => x.reviewed === i); return [mname(i), g.length ? g.reduce((s, x) => s + x.score, 0) / g.length : 0, i]; }).sort((a, z) => z[1] - a[1]), {d: 2, unit: '', max: 1})); }
    case 'vote': return io('out', 'vote_tally.json', `<div class="scroll"><table><tr><th>#</th><th>Agent</th><th class="r">Points</th><th class="r">Composite</th></tr>${ev.tally.ranked.map((i, k) => `<tr class="${ev.tally.shortlist.includes(i) ? 'pick' : ''}"><td>${k + 1}</td><td>${esc(mname(i))}</td><td class="r">${ev.tally.points[i]}</td><td class="r">${f(ev.tally.composite[i], 3)}</td></tr>`).join('')}</table></div><p class="small">Bold rows are the shortlist.${ev.tally.notes.length ? ' ' + esc(ev.tally.notes.join('; ')) : ''}</p>`);
    case 'revision': return io('out judged', 'pc_proposal-revised.json', `<div class="scroll"><table><tr><th>Agent</th><th class="r">Weight moved</th></tr>${ev.tally.shortlist.map(i => { const c2 = b.committee.candidates.find(x => x.id === i); const a = c2.proposal?.weights || {}, z = c2.revised?.weights; const mv = z ? 50 * Object.keys({...a, ...z}).reduce((s, k) => s + Math.abs((a[k] || 0) - (z[k] || 0)), 0) : null; return `<tr class="click" data-pick="${esc(i)}" style="cursor:pointer"><td>${esc(mname(i))}</td><td class="r">${mv === null ? 'no revision on file' : pct(mv, 1)}</td></tr>`; }).join('')}</table></div>`);
    case 'cio': return ev.result ? io('out judged', ev.result.exact ? 'cio_decision.json' : 'what-if allocation', `<p>${pct(ev.result.return_pct, 2)} return · ${pct(ev.result.vol_pct, 2)} vol · TE ${pct(ev.result.te_pct, 2)} · Sharpe ${f(ev.result.sharpe, 2)}</p>${weightsTable(ev.result.weights)}${c && ev.result.exact && S.tech === c.method ? `<details><summary>The CIO's rationale</summary><p class="text">${esc(c.rationale)}</p></details>` : ''}`) : `<div class="empty">${esc(ev.error || b.escalation || 'No allocation.')}</div>`;
    case 'memo': return c ? c.memo.map(s => io('out judged', s.title, s.items.map(i => `<p class="small">${esc(clip(i.text, 600))}</p>`).join(''))).join('') : `<div class="empty">${esc(b.escalation || 'No memo.')}</div>`;
  }
  return '';
}
function tabJudging(sel, ev) {
  const b = S.b;
  if (sel.kind === 'pc') {
    const c = b.committee.candidates.find(x => x.id === sel.id), got = b.committee.reviews.filter(r => r.reviewed === sel.id && S.pc.has(r.reviewer));
    const votes = b.committee.ballots.filter(x => S.pc.has(x.voter)).map(x => { const top = x.top.filter(t => S.pc.has(t)); const k = top.indexOf(sel.id); return [x.voter, k >= 0 && k < 5 ? Engine.BORDA[k] : x.bottom === sel.id ? Engine.BOTTOM : 0]; }).filter(x => x[1]);
    return io('judged', 'Chief risk officer', `<p>Risk score ${f(c.risk.score, 2)} · drawdown ${pct(c.risk.drawdown_pct, 1)}</p><ul class="small">${(c.risk.key_risks || []).slice(0, 4).map(k => `<li>${esc(clip(k, 220))}</li>`).join('')}</ul>`)
      + io('judged', `Peer reviews received (${got.length})`, got.map(r => `<p class="small"><b>${esc(mname(r.reviewer))}</b> · ${f(r.score, 2)}: ${esc(clip((r.weaknesses || [])[0] || r.rationale, 260))}</p>`).join('') || '<p class="small">none</p>')
      + io('judged', `Ballots (${ev.tally.points[sel.id] ?? 0} points)`, votes.length ? bars(votes.map(([v, p]) => [mname(v), p]), {d: 0, unit: ' pts', max: 5}) : '<p class="small">No voter ranked it.</p>');
  }
  switch (sel.id) {
    case 'macro': { const m = b.macro, last = m?.history?.[m.history.length - 1]; return m ? io('judged', 'Rule against judgment', `<p>Rule-based classification: <b>${esc(nice(last?.regime))}</b> at ${f(last?.confidence, 2)}</p><p>The agent's call: <b>${esc(nice(m.regime))}</b> at ${f(m.confidence_score, 2)}</p><p>${last && last.regime === m.regime ? '<span class="tag t-ok">agrees with the rule</span>' : '<span class="tag t-llm">overrides the rule</span>'}</p>${Object.entries(m.rationales || {}).map(([d, r]) => `<details><summary>${esc(cap(d))}</summary><p class="small">${esc(r)}</p></details>`).join('')}`) : ''; }
    case 'cma_judge': {
      const all = b.cma.flatMap(a => a.methods.filter(x => x.available && num(x.pct)).map(x => x.pct)), lo = Math.floor(Math.min(...all)), hi = Math.ceil(Math.max(...all)), X = v => 100 * (v - lo) / (hi - lo);
      return `<div class="legend"><span style="--c:var(--cobalt)">methods</span><span style="--c:var(--slate)">blend</span><span style="--c:var(--orange)">judged</span></div><div class="rows">${b.cma.map(a => `<div class="row"><span>${esc(short(a.asset))}</span><div class="track" style="background:none;border-bottom:1px solid var(--line);height:18px">
        ${a.methods.filter(x => x.available && num(x.pct) && x.method !== 'auto_blend').map(x => `<i title="${esc(nice(x.method))} ${pct(x.pct, 2)}" style="position:absolute;top:5px;width:8px;height:8px;border-radius:50%;left:calc(${X(x.pct)}% - 4px);background:var(--cobalt);opacity:.6"></i>`).join('')}
        ${num(a.blend_pct) ? `<i style="position:absolute;top:1px;width:3px;height:15px;left:calc(${X(a.blend_pct)}% - 1px);background:var(--slate)"></i>` : ''}
        ${num(a.final_pct) ? `<i style="position:absolute;top:3px;width:11px;height:11px;left:calc(${X(a.final_pct)}% - 5px);background:var(--orange);transform:rotate(45deg)"></i>` : ''}</div><span class="v">${pct(a.final_pct, 2)}</span></div>`).join('')}</div><p class="small">Axis ${lo}% to ${hi}% a year.</p>`;
    }
    case 'covariance': { const cv = b.covariance; return cv ? io('judged', `Chosen: ${nice(cv.method)}`, `${bars(cv.validation.map(v => [nice(v.method), v.abs_log_error]), {d: 3, unit: ''})}<details open><summary>Why</summary><p class="text small">${esc(cv.rationale || 'Free run: the default.')}</p></details>`) : ''; }
    case 'cro': return io('judged', 'Which risk binds', ev.ids.map(i => b.committee.candidates.find(x => x.id === i)).slice(0, 15).map(x => `<details><summary>${esc(mname(x.id))} · risk ${f(x.risk.score, 2)}</summary><p class="small">${esc(clip(x.risk.commentary, 500))}</p></details>`).join(''));
    case 'peer_review': return reviewMatrix(ev);
    case 'vote': return ballotMatrix(ev);
    case 'cio': return ensembleBoard(ev);
    case 'memo': { const g = b.cio?.grounding; return g ? io('judged', 'Figure check', `<p>${g.checked - g.unsupported.length} of ${g.checked} figures trace to the evidence the CIO was given${g.source === 'recomputed' ? ' (checked by the explorer)' : ''}.</p>${g.unsupported.length ? `<p class="small">Untraced: ${g.unsupported.map(t => `“${esc(t)}”`).join('; ')}</p>` : ''}<p class="small">${b.cio.rule_choice ? (b.cio.rule_choice === b.cio.method ? 'The CIO agreed with the deterministic rule.' : `The rule would have chosen ${esc(nice(b.cio.rule_choice))}.`) : ''}</p>`) : ''; }
  }
  return '';
}
function scoreColour(s) { return s >= 0.7 ? `color-mix(in srgb, var(--cobalt) ${Math.round(40 + 60 * (s - 0.7) / 0.3)}%, var(--panel))` : s < 0.4 ? `color-mix(in srgb, var(--orange) ${Math.round(40 + 60 * (0.4 - s) / 0.4)}%, var(--panel))` : 'color-mix(in srgb, var(--slate) 35%, var(--panel))'; }
function reviewMatrix(ev) {
  const ids = ev.ids, rv = S.b.committee.reviews.filter(r => S.pc.has(r.reviewer) && S.pc.has(r.reviewed));
  const cell = (r, c) => { const x = rv.find(q => q.reviewer === r && q.reviewed === c); return x ? `<span data-review="${esc(r)}|${esc(c)}" style="background:${scoreColour(x.score)};cursor:pointer" title="${esc(mname(r))} → ${esc(mname(c))}: ${f(x.score, 2)}">${f(x.score, 1).replace(/^0/, '')}</span>` : '<span></span>'; };
  return `<p class="small">Rows review columns; click a score to read the review.</p><div class="legend"><span style="--c:var(--cobalt)">score ≥ 0.7</span><span style="--c:var(--slate)">0.4–0.7</span><span style="--c:var(--orange)">below 0.4</span></div>
    <div class="scroll"><div class="mx" style="grid-template-columns:84px repeat(${ids.length},minmax(15px,1fr))"><span></span>${ids.map(c => `<span class="vlab">${esc(mname(c))}</span>`).join('')}
    ${ids.map(r => `<span class="lab">${esc(mname(r))}</span>${ids.map(c => cell(r, c)).join('')}`).join('')}</div></div><div id="reviewtext"></div>`;
}
function showReview(key) {
  const [r, c] = key.split('|'), x = S.b.committee.reviews.find(q => q.reviewer === r && q.reviewed === c);
  if (!x) return;
  $('#reviewtext').innerHTML = io('judged', `${mname(r)} reviews ${mname(c)} · ${f(x.score, 2)}`, `<p class="small"><b>Strengths:</b> ${esc(clip((x.strengths || []).join(' '), 400))}</p><p class="small"><b>Weaknesses:</b> ${esc(clip((x.weaknesses || []).join(' '), 500))}</p>${(x.errors || []).length ? `<p class="small"><b>Technical errors:</b> ${esc(clip(x.errors.join(' '), 300))}</p>` : ''}`);
}
function ballotMatrix(ev) {
  if (!present('vote')) return '<div class="empty">The vote is not in the workflow, so there is no ballot: the ranking falls back to the metric score alone.</div>';
  const cols = ev.tally.ranked, voters = S.b.committee.ballots.filter(x => S.pc.has(x.voter));
  const pts = v => { const top = v.top.filter(t => S.pc.has(t)).slice(0, 5); return Object.fromEntries([...top.map((t, k) => [t, Engine.BORDA[k]]), ...(v.bottom && S.pc.has(v.bottom) ? [[v.bottom, Engine.BOTTOM]] : [])]); };
  const shown = S.voteReveal ?? voters.length;
  const totals = Object.fromEntries(cols.map(c => [c, 0]));
  voters.slice(0, shown).forEach(v => { for (const [c, p] of Object.entries(pts(v))) totals[c] += p; });
  const col = p => p > 0 ? `color-mix(in srgb, var(--orange) ${18 + 16 * p}%, var(--panel))` : p < 0 ? 'var(--bad-2)' : 'transparent';
  return `<p class="small">Each row is one agent's Borda ballot: 5 to 1 points for its top five, −2 for a candidate flagged last. Columns are ordered by the final ranking; ★ marks the shortlist.</p>
    <button class="sb primary" id="playballots">Count the ballots one by one</button>
    <div class="scroll" style="margin-top:8px"><div class="mx" style="grid-template-columns:84px repeat(${cols.length},minmax(15px,1fr))"><span></span>${cols.map(c => `<span class="vlab">${ev.tally.shortlist.includes(c) ? '★ ' : ''}${esc(mname(c))}</span>`).join('')}
    ${voters.map((v, i) => { const p = pts(v); return `<span class="lab" style="opacity:${i < shown ? 1 : .25}">${esc(mname(v.voter))}</span>${cols.map(c => `<span style="background:${i < shown ? col(p[c] || 0) : 'transparent'};opacity:${i < shown ? 1 : .25}">${i < shown && p[c] ? p[c] : ''}</span>`).join('')}`; }).join('')}
    <span class="lab"><b>Total</b></span>${cols.map(c => `<span style="font-weight:600">${totals[c]}</span>`).join('')}</div></div>
    <p class="small">Then points are min-max scaled and blended with the metric score (${f(100 * (S.b.committee.vote_weight || 0), 0)}% / ${f(100 * (S.b.committee.metric_weight || 0), 0)}%); the shortlist must span three families.</p>`;
}
function playBallots(ev) {
  const n = S.b.committee.ballots.filter(x => S.pc.has(x.voter)).length;
  S.voteReveal = 0;
  const tick = () => { S.voteReveal += 1; renderInspector(evaluate()); if (S.voteReveal < n) setTimeout(tick, 450); else S.voteReveal = null; };
  tick();
}
function ensembleBoard(ev) {
  const b = S.b, list = b.ensembles;
  if (!list) return `<p class="small">The eight ensembles are rebuilt from the data lake, which this copy cannot reach. The run chose <b>${esc(nice(b.cio?.method))}</b>.</p>`;
  return `<p class="small">The CIO's own scoreboard in ${esc(S.runId)}: each ensemble on the six-dimension score, after the IPS check. Click a row to make it the CIO's technique.</p>
    <div class="scroll"><table><tr><th>Technique</th><th class="r">Score</th><th class="r">Vol</th><th>Status</th></tr>${list.map(e => `<tr class="click ${e.method === S.tech ? 'pick' : ''}" data-ens="${esc(e.method)}" style="cursor:pointer"><td>${esc(nice(e.method))}${e.method === b.cio?.method ? ' ★' : ''}${e.method === b.cio?.rule_choice ? ' · rule' : ''}</td><td class="r">${f(e.score, 3)}</td><td class="r">${pct(e.vol_pct, 2)}</td><td>${e.offered ? '<span class="tag t-ok">offered</span>' : e.compliant ? '<span class="tag t-plain">withheld</span>' : '<span class="tag t-bad">breaches</span>'}</td></tr>`).join('')}</table></div>
    <p class="small">★ the CIO's choice in this run · "rule" the deterministic rule's choice. ${b.cio?.rule_choice === b.cio?.method ? 'They agree.' : ''}</p>`;
}

// ============================================================ result card
function renderResult(ev) {
  const b = S.b, r = ev.result, run = b.cio, el = $('#result');
  if (ev.issues.length && !r) { el.innerHTML = `<div class="rhead"><h2>Workflow incomplete</h2></div><ul class="checks">${ev.issues.map(i => `<li style="color:var(--bad)">${esc(i)}</li>`).join('')}</ul>`; return; }
  if (!r) { el.innerHTML = `<div class="rhead"><h2>No allocation</h2></div><p class="small">${esc(ev.error || b.escalation || '')}</p>`; return; }
  const g = {}; for (const [a, w] of Object.entries(r.weights)) { const k = S.groupOf[a] || 'other'; g[k] = (g[k] || 0) + w; }
  const d = (k, dd = 2) => run && !r.exact ? ` <span class="small">(${sgn(r[k] - run[k], dd)})</span>` : '';
  const notes = [
    ...(r.compliant ? ['<li style="color:var(--good)">Inside every IPS limit checked</li>'] : r.violations.map(v => `<li style="color:var(--bad)">${esc(v)}</li>`)),
    ...(!r.exact && !r.compliant ? ['<li class="small">The real CIO would shift weight toward peer-approved candidates (at most 20% moved) or withhold this ensemble.</li>'] : []),
    ...(r.exact && r.moved > 0.05 ? [`<li class="small">Brought inside the IPS by moving ${pct(r.moved, 1)} of the portfolio.</li>`] : []),
    ...(!r.exact ? ['<li class="small">Computed in the page from this run’s forecasts and risk model. Drawdown is not recomputed; ballots, reviews and revisions are the run’s own.</li>'] : []),
    ...ev.issues.map(i => `<li style="color:var(--bad)">${esc(i)}</li>`),
  ];
  el.innerHTML = `<div class="rhead"><h2>${r.exact ? 'Recommendation' : 'What-if'}</h2><p class="small">${r.exact ? `${esc(S.runId)}'s CIO · ${esc(nice(r.method))}` : `${esc(nice(r.method))} on your workflow`}</p></div>
    <div class="rfig"><b class="fig-num">${pct(r.return_pct, 2)}</b><span>return${d('return_pct')}</span></div>
    <div class="rfig"><b class="fig-num">${pct(r.vol_pct, 2)}</b><span>volatility${d('vol_pct')}</span></div>
    <div class="rfig"><b class="fig-num">${pct(r.te_pct, 2)}</b><span>tracking error${d('te_pct')}</span></div>
    <div class="rfig"><b class="fig-num">${f(r.sharpe, 2)}</b><span>Sharpe</span></div>
    <div class="rmix"><div class="gbar">${GROUPS.map(k => g[k] ? `<i style="width:${100 * g[k]}%;background:${GROUPC[k]}" title="${nice(k)} ${pct(100 * g[k], 0)}"></i>` : '').join('')}</div>
      <div class="legend">${GROUPS.map(k => `<span style="--c:${GROUPC[k]}">${cap(k)} ${pct(100 * (g[k] || 0), 0)}</span>`).join('')}</div></div>
    <span class="tag ${r.compliant && !ev.issues.length ? 't-ok' : 't-bad'}">${r.compliant && !ev.issues.length ? 'inside the IPS' : 'IPS issue'}</span>
    <details class="rmore"><summary>Details</summary><ul class="checks">${notes.join('')}</ul></details>`;
}

// ============================================================ n8n export
function n8nWorkflow(free) {
  const ids = steps();
  return Engine.n8n({steps: ids, asOf: S.b.summary.as_of, runId: `${S.b.summary.id}-n8n`, free,
    names: Object.fromEntries(ids.map(id => [id, NODES[id].name.replace('×', 'x')])),
    positions: Object.fromEntries(ids.map(id => [id, [Math.round(240 + S.nodes[id].x * 0.6), Math.round(S.nodes[id].y * 0.6)]]))});
}
function openExport() {
  const draw = () => {
    $('#n8njson').value = JSON.stringify(n8nWorkflow($('#n8nfree').checked), null, 2);
    const skipped = ORDER.filter(id => !present(id) && id !== 'data');
    $('#n8nnote').textContent = `${steps().length} nodes, run in sequence. Replace /path/to/… with the repository's folder.${skipped.length ? ` Skipped stages (${skipped.map(id => NODES[id].name).join(', ')}) are left out, but later stages expect their files, so a run may stop there.` : ''} The command line cannot yet take your portfolio-method subset or CIO technique; those edits stay in the Studio. Needs self-hosted n8n with the Execute Command node enabled; not yet tested in n8n.`;
  };
  $('#n8nfree').onchange = draw; draw(); $('#n8n').showModal();
}
$('#n8ncopy').onclick = async () => { try { await navigator.clipboard.writeText($('#n8njson').value); toast('Copied. In n8n: Workflows → Import, then paste.'); } catch (e) { $('#n8njson').select(); toast('Select-all done: press Ctrl+C to copy.'); } };

// ============================================================ what-if presets
const PRESETS = [
  {name: 'Without the return forecasters', note: 'Drop the three methods that optimise on return forecasts (max Sharpe, Black-Litterman, resampled frontier).',
    apply: () => ['max_sharpe', 'black_litterman', 'resampled_efficient_frontier'].forEach(id => S.pc.delete(id))},
  {name: 'No peer review, no vote', note: 'Remove the committee’s judging: no reviews, no ballots, so no shortlist and no revisions.',
    apply: () => { S.nodes.peer_review.present = false; S.nodes.vote.present = false; }},
  {name: 'CIO takes a simple average', note: 'Equal weight on every candidate instead of the CIO’s chosen technique.',
    apply: () => { S.tech = 'simple_average'; }},
];
function preset(i) { resetWorkflow(); PRESETS[i].apply(); S.sel = {kind: 'node', id: 'cio'}; S.tab = 'outputs'; renderAll(); fit(true); toast(`What-if: ${PRESETS[i].name}. ${PRESETS[i].note}`); }

// ============================================================ deep links: #step-9, #judging-vote, #whatif-1
function route() {
  const h = location.hash.slice(1);
  let m = h.match(/^whatif-([1-3])$/);
  if (m) { preset(+m[1] - 1); return; }
  m = h.match(/^step-(\d{1,2})$/);
  if (m) { goStep(+m[1] - 1); return; }
  m = h.match(/^(method|inputs|outputs|judging)-([a-z_]+)$/);
  if (m && NODES[m[2]]) { S.sel = {kind: 'node', id: m[2]}; S.tab = m[1]; renderAll(); focusNode(m[2]); }
}

// ============================================================ wiring
function renderAll(redrawLib = true) {
  const ev = evaluate();
  renderLib();
  renderNodes(ev); renderStepper(ev); renderInspector(ev); renderResult(ev);
  const use = $('#useens'); if (use) use.onclick = () => add('ens', S.sel.id);
  document.querySelectorAll('[data-ens]').forEach(x => x.onclick = () => add('ens', x.dataset.ens));
}
$('#search').addEventListener('input', renderLib);
$('#reset').onclick = () => { resetWorkflow(); renderAll(); fit(true); toast('Workflow reset to the run as it was.'); };
$('#export').onclick = openExport;
$('#run').onchange = async ev => { const v = ev.target.value; S.follow = v === '__latest'; await switchRun(S.follow ? latestId() : v); };
document.addEventListener('keydown', ev => {
  if (ev.target.closest('input, textarea, select') || $('#n8n').open) return;
  if (ev.key === 'ArrowRight') goStep(S.step + 1);
  if (ev.key === 'ArrowLeft') goStep(S.step - 1);
});
// Refit only when the canvas gets noticeably wider or narrower: its height changes with every
// step's narration, and refitting then would undo the camera following the step.
let lastW = canvas.getBoundingClientRect().width;  // the first observation is the load, not a resize
const ro = new ResizeObserver(ents => { const w = ents[0].contentRect.width; if (Math.abs(w - lastW) < 40) return; lastW = w; clearTimeout(S.rz); S.rz = setTimeout(() => fit(), 150); });
ro.observe(canvas);
(async () => {
  try {
    await loadMeta();
    if (!S.meta.runs.length) { $('#inspector').innerHTML = '<div class="empty">No runs in results/runs yet.</div>'; return; }
    fillPicker();
    await switchRun(latestId());
    applyView();
    route();
    window.addEventListener('hashchange', route);
    if (S.api) setInterval(poll, 4000);
  } catch (e) { $('#inspector').innerHTML = `<div class="empty">Could not load the data: ${esc(e.message)}</div>`; }
})();
}
