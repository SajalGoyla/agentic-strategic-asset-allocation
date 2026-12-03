{
// ---------------------------------------------------------------- state and helpers
const S = {meta: null, api: false, runId: null, follow: true, cache: {}, view: 'story',
  stage: 'macro', ens: null, horizon: '12', colorBy: 'kind', scenario: null, seat: null,
  compareId: null, free: false, sens: null, cmaAsset: null, sig: null, prevEns: null};
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = v => v !== null && v !== undefined && !Number.isNaN(Number(v));
const f = (v, d = 1) => num(v) ? Number(v).toFixed(d) : '–';
const pct = (v, d = 1) => num(v) ? `${Number(v).toFixed(d)}%` : '–';
const sgn = (v, d = 1) => num(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d)}` : '–';
const nice = s => String(s ?? '').replace(/_/g, ' ');
const cap = s => { s = nice(s); return s.charAt(0).toUpperCase() + s.slice(1); };
const VIEWS = ['story', 'architecture', 'flow', 'committee', 'backtests', 'stress', 'trust'];
const SHORT = {us_large_cap: 'US large', us_small_cap: 'US small', us_value: 'US value', us_growth: 'US growth',
  intl_developed: 'Intl developed', emerging_markets: 'EM equity', short_treasuries: 'Short UST',
  intermediate_treasuries: 'Interm. UST', long_treasuries: 'Long UST', ig_corporates: 'IG corporates',
  hy_corporates: 'HY corporates', intl_sovereigns: 'Intl sovereigns', intl_corporates: 'Intl corporates',
  usd_em_debt: 'EM debt', reits: 'REITs', gold: 'Gold', commodities: 'Commodities', cash: 'Cash'};
const METHOD = {adversarial_diversifier: 'Adversarial', black_litterman: 'Black-Litterman', cvar_minimization: 'CVaR min',
  equal_weight: 'Equal weight', hierarchical_risk_parity: 'HRP', inverse_variance: 'Inv. variance',
  inverse_volatility: 'Inv. volatility', market_cap_weight: 'Market cap', max_sharpe: 'Max Sharpe',
  maximum_diversification: 'Max diversif.', pc_researcher: 'Researcher', resampled_efficient_frontier: 'Resampled EF',
  risk_parity: 'Risk parity', tail_risk_parity: 'Tail risk parity', volatility_targeting: 'Vol targeting'};
const CAT = {return_optimized: 'var(--cobalt)', risk_structured: 'var(--teal)', heuristic: 'var(--slate)',
  non_traditional: 'var(--ochre)', pc_researcher: 'var(--magenta)'};
const REG = {expansion: 'var(--good)', late_cycle: 'var(--ochre)', recession: 'var(--bad)', recovery: 'var(--cobalt)'};
const GROUPS = ['equity', 'fixed_income', 'real_assets', 'cash'];
const GROUPC = {equity: 'var(--cobalt)', fixed_income: 'var(--teal)', real_assets: 'var(--ochre)', cash: 'var(--slate)'};
const short = id => SHORT[id] || S.assetName?.[id] || nice(id);
const mname = id => METHOD[id] || cap(id);
const run = () => S.cache[S.runId];
const groupOf = id => S.assetGroup?.[id] || 'other';
const width = el => Math.max(280, el.clientWidth || 600);
let toastTimer;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 5000); }

// ---------------------------------------------------------------- data
async function getJSON(u) { const r = await fetch(u, {cache: 'no-store'}); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); }
async function loadMeta() {
  try { S.meta = await getJSON('api/meta'); S.api = true; } catch (e) { S.meta = await getJSON('data/meta.json'); S.api = false; }
  S.assetName = Object.fromEntries(S.meta.assets.map(a => [a.id, a.name]));
  S.assetGroup = Object.fromEntries(S.meta.assets.map(a => [a.id, a.group]));
  S.sig = S.meta.signature;
  $('#live').hidden = !S.api;
}
async function loadRun(id, force = false) {
  if (S.cache[id] && !force) return S.cache[id];
  const u = S.api ? `api/run/${encodeURIComponent(id)}` : `data/run-${encodeURIComponent(id)}.json`;
  S.cache[id] = await getJSON(u);
  return S.cache[id];
}
function latestId() { const r = S.meta.runs.find(x => x.status !== 'partial') || S.meta.runs[0]; return r ? r.id : null; }
function fillPicker() {
  const sel = $('#run');
  const latest = latestId();
  sel.innerHTML = `<option value="__latest">Latest: ${esc(latest)}</option>` + S.meta.runs.map(r =>
    `<option value="${esc(r.id)}">${esc(r.id)} · as of ${esc(r.as_of)} · ${esc(r.status)}${r.paid ? ` · $${f(r.cost_usd, 2)}` : ' · free'}</option>`).join('');
  sel.value = S.follow ? '__latest' : S.runId;
}
async function poll() {
  if (!S.api) return;
  try {
    const {signature} = await getJSON('api/signature');
    if (signature === S.sig) return;
    const before = latestId();
    await loadMeta();
    S.cache = {};
    const latest = latestId();
    if (S.follow) S.runId = latest;
    fillPicker();
    await loadRun(S.runId, true);
    render();
    toast(latest !== before ? `New run ${latest} loaded.` : `Run files changed; ${S.runId} reloaded.`);
  } catch (e) { /* the server may be restarting; try again next tick */ }
}

// ---------------------------------------------------------------- shared pieces
function kpis() {
  const b = run(), el = $('#kpis');
  if (!b) { el.innerHTML = '<p class="muted">No run selected.</p>'; return; }
  const m = b.macro || {}, c = b.cio, s = b.summary;
  const items = [
    [s.as_of, 'As of'],
    [cap(m.regime || '–'), `Regime, confidence ${f(m.confidence_score, 2)}`],
    [c ? mname(c.method) : (s.status === 'escalated' ? 'Escalated' : '–'), c ? 'CIO ensemble' : 'CIO decision'],
    [c ? pct(c.return_pct, 2) : '–', 'Expected return'],
    [c ? pct(c.vol_pct, 2) : '–', 'Expected volatility'],
    [c ? f(c.sharpe, 2) : '–', 'Sharpe ratio'],
    [s.paid ? `$${f(s.cost_usd, 2)}` : 'Free', s.paid ? 'Model spend' : 'Rules stand in for the LLM'],
  ];
  el.innerHTML = `<div class="kpi-row">${items.map(([v, l]) => `<div class="kpi"><div class="num">${esc(v)}</div><p>${esc(l)}</p></div>`).join('')}</div>`;
}
const tagKind = k => S.free && k === 'llm' ? '<span class="tag t-plain">rule stand-in</span>' : `<span class="tag ${k === 'llm' ? 't-llm' : 't-script'}">${k === 'llm' ? 'LLM agent' : 'script'}</span>`;
function weightsByGroup(w) { const o = {}; for (const [k, v] of Object.entries(w || {})) { const g = groupOf(k); o[g] = (o[g] || 0) + v; } return o; }
function groupBar(w, h = 12) {
  const g = weightsByGroup(w);
  return `<div style="display:flex;height:${h}px;border-radius:3px;overflow:hidden">${GROUPS.map(k => g[k] ? `<i title="${nice(k)} ${pct(100 * g[k], 0)}" style="display:block;width:${100 * g[k]}%;background:${GROUPC[k]}"></i>` : '').join('')}</div>`;
}
const groupLegend = () => `<div class="legend">${GROUPS.map(g => `<span style="--c:${GROUPC[g]}">${cap(g)}</span>`).join('')}</div>`;
function gauge(label, value, lo, hi, {band, limit, fmt = v => pct(v, 2), note = ''} = {}) {
  const x = v => Math.max(0, Math.min(100, 100 * (v - lo) / (hi - lo)));
  return `<div class="gauge"><div class="lab"><span>${esc(label)}</span><b>${num(value) ? esc(fmt(value)) : '–'}</b></div>
    <div class="track">${band ? `<div class="band" style="left:${x(band[0])}%;width:${x(band[1]) - x(band[0])}%"></div>` : ''}
    ${num(limit) ? `<div class="lim" style="left:${x(limit)}%"></div>` : ''}
    ${num(value) ? `<div class="mark" style="left:calc(${x(value)}% - 2px)"></div>` : ''}</div>
    <div class="lab"><span>${esc(fmt(lo))}</span><span>${esc(note)}</span><span>${esc(fmt(hi))}</span></div></div>`;
}

// ---------------------------------------------------------------- story
function chapterData() {
  const b = run(), bt = S.meta.backtests['semiannual-free'];
  const out = {};
  const cma = (b.cma || []).filter(a => num(a.final_pct) && num(a.blend_pct));
  if (cma.length) {
    const d = cma.map(a => a.final_pct - a.blend_pct);
    out.shift = d.reduce((a, x) => a + x, 0) / d.length;
    out.below = d.filter(x => x < -0.005).length; out.n = d.length;
  }
  const rows = bt?.summary?.horizons?.['12']?.per_date || [];
  if (rows.length) {
    const blend = rows.filter(r => r.method && r.method !== 'single_method'), single = rows.filter(r => r.method === 'single_method');
    const mean = a => a.length ? a.reduce((s, r) => s + r.excess_return_pct, 0) / a.length : null;
    out.blend = mean(blend); out.single = mean(single); out.nb = blend.length; out.ns = single.length;
  }
  const llm = S.meta.architecture.stages.flatMap(s => s.agents).filter(a => a.kind === 'llm').length;
  out.llmAgents = llm;
  out.calls = Object.values(b.timing || {}).reduce((s, t) => s + (t.calls || 0), 0);
  const sens = S.meta.backtests['sensitivity-2026-10']?.sensitivity || [];
  out.sens9 = sens.find(r => /9/.test(r.run) && /floor/.test(r.run));
  out.sensBase = sens.find(r => r.run === 'baseline');
  return out;
}
function viewStory() {
  const b = run(), d = chapterData(), c = b.cio, g = c?.grounding;
  const repair = c?.repair;
  const chapters = [
    {n: d.llmAgents, cls: '', t: 'Arithmetic in scripts, judgment in the model',
      p: `${d.llmAgents} kinds of LLM agent make choices; scripts compute every number they choose among. This run made ${d.calls} model calls.`, go: 'architecture'},
    {n: repair ? pct(repair.asset_turnover_pct ?? 0, 1) : (c ? 'none' : '–'), cls: 'o', t: 'The volatility floor shapes the portfolio',
      p: d.sens9 && d.sensBase ? `Moved to reach the 8% floor in this run. Raise the floor to 9% and equity jumps from ${pct(d.sensBase.equity_pct, 0)} to ${pct(d.sens9.equity_pct, 0)}.` : 'How much the CIO had to move to meet the IPS volatility band.', go: 'backtests', anchor: 'playground'},
    {n: num(d.blend) ? `${sgn(d.blend, 1)} vs ${sgn(d.single, 1)}` : '–', cls: '', t: 'Blending beats picking',
      p: num(d.blend) ? `Average 12-month excess over 60/30/10, in points: ${d.nb} dates where the CIO blended methods against ${d.ns} where it picked one (free backtest, 2001–2025).` : 'Run a backtest to compare.', go: 'backtests'},
    {n: num(d.shift) ? `${sgn(d.shift, 2)}pp` : '–', cls: 'o', t: 'The CMA judges are cautious',
      p: num(d.shift) ? `Average move from the rule-based blend to the judged return; ${d.below} of ${d.n} assets were set lower.` : 'Needs a paid run to see the judges at work.', go: 'architecture', stage: 'cma'},
    {n: (b.committee?.shortlist || []).length || '–', cls: '', t: 'The committee narrows 15 to 5',
      p: `${(b.committee?.reviews || []).length} peer reviews and ${(b.committee?.ballots || []).length} Borda ballots pick the shortlist that revises before the CIO decides.`, go: 'committee'},
    {n: g ? `${g.checked - g.unsupported.length}/${g.checked}` : '–', cls: '', t: 'Every figure in the memo is checked',
      p: g ? `Figures in the board memo that trace to the evidence the CIO was given${g.source === 'recomputed' ? ' (checked by the explorer for this older run)' : ''}. ${c.rule_choice ? (c.rule_choice === c.method ? 'The CIO agreed with the deterministic rule.' : `The rule would have chosen ${mname(c.rule_choice)}.`) : ''}` : (b.escalation || 'No board memo in this run.'), go: 'trust'},
  ];
  $('#v-story').innerHTML = `
    <div class="hero"><div><h2>${esc(heroTitle(b))}</h2><p class="lead">${esc(heroLead(b))}</p>
      <div class="btns"><a class="btn primary" href="#architecture" style="display:inline-flex;align-items:center;text-decoration:none">Walk the pipeline</a><a class="btn" href="#flow" style="display:inline-flex;align-items:center;text-decoration:none">See where the money goes</a></div></div>
      <div class="panel"><h3>Recommended allocation against 60/30/10</h3>${groupLegend()}${allocCompare(c?.weights, S.meta.benchmark, 'Recommendation', '60/30/10', 6)}</div></div>
    <div class="grid3">${chapters.map((ch, i) => `<div class="panel chapter"><p class="small">Chapter ${i + 1}</p><div class="num ${ch.cls}">${esc(ch.n)}</div><h3>${esc(ch.t)}</h3><p class="muted">${esc(ch.p)}</p>
      <button class="btn" data-go="${ch.go}" data-stage="${ch.stage || ''}" data-anchor="${ch.anchor || ''}">Show me</button></div>`).join('')}</div>`;
  $('#v-story').querySelectorAll('[data-go]').forEach(x => x.onclick = () => {
    if (x.dataset.stage) S.stage = x.dataset.stage;
    location.hash = x.dataset.go;
    if (x.dataset.anchor) setTimeout(() => document.getElementById(x.dataset.anchor)?.scrollIntoView({behavior: 'smooth'}), 60);
  });
}
function heroTitle(b) {
  const c = b.cio;
  if (!c) return b.escalation ? `As of ${b.summary.as_of}, no portfolio met the policy, and the CIO escalated` : `Run ${b.summary.id} is incomplete`;
  const top = Object.entries(weightsByGroup(c.weights)).sort((a, x) => x[1] - a[1])[0];
  return `As of ${b.summary.as_of}, the committee recommends ${pct(c.return_pct, 1)} expected return at ${pct(c.vol_pct, 1)} volatility, ${pct(100 * (top?.[1] || 0), 0)} in ${nice(top?.[0])}`;
}
function heroLead(b) {
  const m = b.macro || {}, n = (b.committee?.candidates || []).length;
  return `The macro agent read ${nice(m.regime || 'no regime')}${m.qualifier ? ` (${m.qualifier})` : ''} at ${f(m.confidence_score, 2)} confidence. ${n} portfolio agents proposed, a risk officer and their peers reviewed, a Borda vote shortlisted five, and the CIO blended them into one allocation inside the investment policy.`;
}
function allocCompare(a, bmk, la, lb, minRows = 18, ghost = false) {
  if (!a) return '<div class="empty">No allocation in this run.</div>';
  const ids = Object.keys({...a, ...(bmk || {})}).sort((x, y) => (b2(y)) - (b2(x)));
  function b2(id) { return Math.max(a[id] || 0, (bmk || {})[id] || 0); }
  const max = Math.max(...ids.map(b2), 0.01);
  return `<div class="legend"><span style="--c:var(--cobalt)">${esc(la)}</span><span style="--c:var(--slate)">${esc(lb)}</span></div><div class="rows">${ids.slice(0, Math.max(minRows, ids.length)).map(id => `
    <div class="row"><span>${esc(short(id))}</span><div style="display:grid;gap:3px"><div class="track" style="height:10px"><div class="bar" style="width:${100 * (a[id] || 0) / max}%"></div></div>
    <div class="track" style="height:10px"><div class="bar g" style="width:${100 * ((bmk || {})[id] || 0) / max}%;${ghost ? 'opacity:1;background:none;border:2px dashed var(--slate)' : ''}"></div></div></div>
    <span class="v">${pct(100 * (a[id] || 0), 1)}</span></div>`).join('')}</div>`;
}

// ---------------------------------------------------------------- architecture
function stageSeconds(b) {
  const order = ['macro', 'cma', 'covariance', 'pc', 'committee', 'cio'], t = b.timing || {}, out = {};
  // Files carry only their finish time, so a stage lasts from the previous stage's last file
  // to its own; the first stage's start is not recorded.
  let prev = null;
  for (const s of order) {
    const x = t[s]; if (!x || !x.last) continue;
    const end = Date.parse(x.last);
    if (prev !== null) out[s] = Math.max(1, (end - prev) / 1000);
    prev = end;
  }
  return out;
}
function viewArchitecture() {
  const b = run(), st = S.meta.architecture.stages, secs = stageSeconds(b), t = b.timing || {};
  const costOf = id => id === 'committee' ? t.committee : id === 'cma' ? t.cma : t[id];
  $('#v-architecture').innerHTML = `
    <h2>Six stations, each ending in a file the next one reads</h2>
    <p class="lead">Click a station to open its agents and what this run produced there. Tokens on the line are the contract files moving downstream; Replay plays the run back at its real pace, compressed.</p>
    <div class="btns"><button class="btn primary" id="replay">Replay this run</button>
      <button class="btn ${S.free ? '' : 'on'}" id="m-paid">Paid: LLM agents</button><button class="btn ${S.free ? 'on' : ''}" id="m-free">Free: rules stand in</button>
      <span class="meter" id="meter" aria-live="polite">$${f(b.summary.cost_usd, 2)}</span></div>
    <div class="route-wrap"><div class="route" id="route">
      <svg aria-hidden="true" id="rsvg"></svg>
      ${st.map(s => { const c = costOf(s.id); return `<button class="station ${S.stage === s.id ? 'on' : ''}" data-stage="${s.id}">
        <span class="n">Station ${s.n}</span><span class="nm">${esc(s.name)}</span><span class="q">${esc(s.question)}</span>
        <span>${[...new Set(s.agents.map(a => a.kind))].map(tagKind).join('')}</span>
        <span class="st">${c ? `${c.calls} calls · $${f(c.cost_usd, 2)}` : 'no files'}${secs[s.id] ? ` · ${secs[s.id] < 90 ? `${f(secs[s.id], 0)}s` : `${f(secs[s.id] / 60, 1)} min`}` : ''}</span>
        <span class="small">→ ${esc(s.out)}</span></button>`; }).join('')}
    </div></div>
    <div id="stagepanel" style="margin-top:18px"></div>`;
  $('#route').querySelectorAll('.station').forEach(x => x.onclick = () => { S.stage = x.dataset.stage; viewArchitecture(); $('#stagepanel').scrollIntoView({behavior: 'smooth', block: 'start'}); });
  $('#m-paid').onclick = () => { S.free = false; viewArchitecture(); };
  $('#m-free').onclick = () => { S.free = true; viewArchitecture(); };
  $('#replay').onclick = () => replay(b, st, secs);
  drawRouteLine(st.length);
  stagePanel();
}
function drawRouteLine(n) {
  // Drawn at the route's real width so the stations sit over their cards and stay round.
  const svg = $('#rsvg'), W = $('#route').clientWidth || 960, gap = 12, colW = (W - gap * (n - 1)) / n;
  const xs = Array.from({length: n}, (_, i) => i * (colW + gap) + colW / 2), path = `M ${xs[0]} 22 L ${xs[n - 1]} 22`;
  svg.setAttribute('viewBox', `0 0 ${W} 60`);
  svg.innerHTML = `<path d="${path}" stroke="var(--cobalt)" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2].map(i => `<circle class="token" r="6" fill="var(--orange)"><animateMotion dur="7s" begin="${i * 2.3}s" repeatCount="indefinite" path="${path}"/></circle>`).join('')}
    ${xs.map(x => `<circle cx="${x}" cy="22" r="12" fill="var(--panel)" stroke="var(--cobalt)" stroke-width="5"/>`).join('')}`;
}
function replay(b, st, secs) {
  const total = Object.values(secs).reduce((a, x) => a + x, 0) || 1, t = b.timing || {};
  const btns = [...document.querySelectorAll('#route .station')], meter = $('#meter');
  let spent = 0, i = 0;
  btns.forEach(x => x.classList.remove('lit'));
  const step = () => {
    if (i >= st.length) { meter.textContent = `$${f(b.summary.cost_usd, 2)} · done`; return; }
    const s = st[i], btn = btns[i];
    btn.classList.add('lit');
    spent += (t[s.id]?.cost_usd || 0);
    meter.textContent = `$${f(spent, 2)} · ${s.name}`;
    i += 1;
    setTimeout(step, Math.max(500, 9000 * (secs[s.id] || 0) / total));
  };
  step();
}
function stagePanel() {
  const b = run(), s = S.meta.architecture.stages.find(x => x.id === S.stage);
  const t = b.timing?.[S.stage === 'cma' ? 'cma' : S.stage];
  const agents = s.agents.map(a => `<div class="panel agent ${a.kind === 'llm' && !S.free ? 'judged' : 'computed'}">
    <h3>${esc(a.name)}</h3>${tagKind(a.kind)}${a.tier ? `<span class="tag t-plain">${esc(a.tier === 'flagship' ? 'Opus tier' : 'Sonnet tier')}</span>` : ''}
    <p class="muted" style="margin-top:6px">${esc(a.role || 'Deterministic: computes every candidate the agents choose among.')}</p>
    <dl><dt>Writes</dt><dd><code>${esc(a.contract)}</code></dd>
    <dt>Skills</dt><dd>${a.skills.map(k => `<details><summary>${esc(nice(k.id))}</summary><p class="small">${esc(k.summary || '')}</p></details>`).join('')}</dd>
    ${a.free ? `<dt>Free path</dt><dd>${esc(a.free)}</dd>` : ''}</dl></div>`).join('');
  const viz = {macro: vizMacro, cma: vizCma, covariance: vizCov, pc: vizPc, committee: vizCommitteeMini, cio: vizCio}[S.stage];
  $('#stagepanel').innerHTML = `<div class="panel zone"><p class="small">Station ${s.n}${t ? ` · ${t.files} files · ${t.calls} model calls · $${f(t.cost_usd, 2)}${t.models?.length ? ` · ${t.models.join(', ')}` : ''}` : ''}</p>
    <h2>${esc(s.name)}</h2><p class="lead">${esc(s.question)}</p>
    <div class="agents">${agents}</div><div id="stageviz">${viz ? viz(b) : ''}</div></div>`;
  if (S.stage === 'cma') bindCma();
  if (S.stage === 'pc') bindPc();
}
function vizMacro(b) {
  const m = b.macro;
  if (!m) return '<div class="empty">No macro view in this run.</div>';
  const hist = m.history || [], years = hist.length ? [hist[0].date.slice(0, 4), hist[hist.length - 1].date.slice(0, 4)] : [];
  return `<div class="grid2"><div class="panel computed"><h3>Four dimension scores (computed)</h3>
    <div class="rows">${m.dimensions.map(d => { const v = Math.max(-1, Math.min(1, d.score)); return `<div class="row"><span>${esc(cap(d.dimension))}</span>
      <div class="track"><div class="mid"></div><div class="bar" style="left:${v < 0 ? 50 + 50 * v : 50}%;width:${50 * Math.abs(v)}%"></div></div><span class="v">${sgn(d.score, 2)}</span></div>`; }).join('')}</div>
    <p class="small" style="margin-top:8px">−1 to +1; each is the average of its indicators' z-scores against ${hist.length ? 'the trailing history' : 'history'}.</p></div>
    <div class="panel judged"><h3>The agent's call (judged)</h3><p><span class="tag t-llm">${esc(cap(m.regime))}</span> ${esc(m.qualifier || '')}</p>
    ${gauge('Confidence', m.confidence_score, 0, 1, {fmt: v => f(v, 2), note: m.confidence ? cap(m.confidence) : ''})}
    ${m.recession ? gauge('12-month recession probability (range)', (m.recession.low_pct + m.recession.high_pct) / 2, 0, 100, {band: [m.recession.low_pct, m.recession.high_pct], fmt: v => pct(v, 0), note: `${pct(m.recession.low_pct, 0)}–${pct(m.recession.high_pct, 0)}`}) : ''}
    <details><summary>Read the narrative</summary><p class="text small">${esc(m.narrative || '')}</p></details></div></div>
    ${hist.length ? `<div class="panel" style="margin-top:16px"><h3>Regime by month, ${years[0]}–${years[1]}</h3><div class="legend">${Object.entries(REG).map(([k, c]) => `<span style="--c:${c}">${cap(k)}</span>`).join('')}<span>Bar height = confidence</span></div>
    <div class="hist" role="img" aria-label="Regime history">${hist.map(h => `<i title="${esc(h.date)}: ${esc(nice(h.regime))}, ${f(h.confidence, 2)}" style="height:${Math.max(6, 100 * h.confidence)}%;background:${REG[h.regime] || 'var(--slate)'}"></i>`).join('')}</div>
    <div class="lab small" style="display:flex;justify-content:space-between"><span>${years[0]}</span><span>${years[1]}</span></div></div>` : ''}`;
}
function vizCma(b) {
  const rows = (b.cma || []).filter(a => a.methods.some(m => m.available));
  if (!rows.length) return '<div class="empty">No CMAs in this run.</div>';
  const all = rows.flatMap(a => a.methods.filter(m => m.available && num(m.pct)).map(m => m.pct).concat(num(a.final_pct) ? [a.final_pct] : []));
  const lo = Math.floor(Math.min(...all)), hi = Math.ceil(Math.max(...all));
  const x = v => 100 * (v - lo) / (hi - lo);
  const pick = S.cmaAsset && rows.find(a => a.asset === S.cmaAsset);
  return `<div class="grid2"><div class="panel"><h3>Candidate returns and the judge's pick, % a year</h3>
    <div class="legend"><span style="--c:var(--cobalt)">Method estimates (computed)</span><span style="--c:var(--slate)">Rule-based blend</span><span style="--c:var(--orange)">Judged CMA</span></div>
    <div class="rows" id="cmarows">${rows.map(a => { const av = a.methods.filter(m => m.available && num(m.pct) && m.method !== 'auto_blend');
      return `<div class="row" data-asset="${esc(a.asset)}" style="cursor:pointer" title="Click for the judge's reasoning"><span>${esc(short(a.asset))}</span>
      <div class="track" style="height:22px;background:none;border-bottom:1px solid var(--line)">
        ${a.range ? `<i style="position:absolute;top:10px;height:2px;left:${x(a.range[0])}%;width:${x(a.range[1]) - x(a.range[0])}%;background:var(--cobalt-2)"></i>` : ''}
        ${av.map(m => `<i title="${esc(nice(m.method))} ${pct(m.pct, 2)}" style="position:absolute;top:6px;width:10px;height:10px;border-radius:50%;left:calc(${x(m.pct)}% - 5px);background:var(--cobalt);opacity:.6"></i>`).join('')}
        ${num(a.blend_pct) ? `<i title="blend ${pct(a.blend_pct, 2)}" style="position:absolute;top:2px;width:3px;height:18px;left:calc(${x(a.blend_pct)}% - 1px);background:var(--slate)"></i>` : ''}
        ${num(a.final_pct) ? `<i title="judged ${pct(a.final_pct, 2)}" style="position:absolute;top:4px;width:13px;height:13px;left:calc(${x(a.final_pct)}% - 6px);background:var(--orange);transform:rotate(45deg)"></i>` : ''}
      </div><span class="v">${pct(a.final_pct, 2)}</span></div>`; }).join('')}</div>
    <div class="row"><span></span>${axis([[lo, `${lo}%`], [hi, `${hi}%`]], x)}<span></span></div></div>
    <div class="panel judged" id="cmadetail">${pick ? cmaDetail(pick) : '<h3>Pick an asset</h3><p class="muted">Each row shows the seven methods (blue), the rule-based confidence-weighted blend (grey) and the judge\'s final number (orange). Click a row to read how the judge weighed them.</p>'}</div></div>`;
}
function cmaDetail(a) {
  return `<h3>${esc(a.name)}: ${pct(a.final_pct, 2)}</h3><p><span class="tag t-llm">${esc(cap(a.selection))}</span><span class="tag t-plain">confidence ${esc(nice(a.confidence))}</span><span class="tag t-plain">dispersion ${esc(nice(a.dispersion))}</span></p>
    <p class="small">Blend ${pct(a.blend_pct, 2)} → judged ${pct(a.final_pct, 2)} (${sgn(a.final_pct - a.blend_pct, 2)}pp)</p>
    <div class="scroll"><table><tr><th>Method</th><th class="r">Estimate</th><th class="r">Judge's weight</th></tr>${a.methods.filter(m => m.method !== 'auto_blend').map(m => { const w = (a.weights || []).find(x => x.method === m.method);
      return `<tr><td>${esc(nice(m.method))}</td><td class="r">${m.available ? pct(m.pct, 2) : 'n/a'}</td><td class="r">${w ? pct(100 * w.weight, 0) : ''}</td></tr>`; }).join('')}</table></div>
    <details open><summary>The judge's rationale</summary><p class="text small">${esc(a.rationale || '')}</p></details>
    <details><summary>Regime, valuation and signals</summary><p class="text small">${esc([a.regime_logic, a.valuation, a.signals].filter(Boolean).join('\n\n'))}</p></details>`;
}
function bindCma() { document.querySelectorAll('#cmarows .row').forEach(r => r.onclick = () => { S.cmaAsset = r.dataset.asset; $('#cmadetail').innerHTML = cmaDetail(run().cma.find(a => a.asset === S.cmaAsset)); }); }
function vizCov(b) {
  const c = b.covariance;
  if (!c) return '<div class="empty">No covariance in this run.</div>';
  const n = c.assets.length, cell = 24, pad = 96, size = pad + n * cell;
  const col = v => v >= 0 ? `color-mix(in srgb, var(--cobalt) ${Math.round(100 * v)}%, var(--panel))` : `color-mix(in srgb, var(--orange) ${Math.round(-100 * v)}%, var(--panel))`;
  const svg = `<svg viewBox="0 0 ${size + 70} ${size}" role="img" aria-label="Correlation matrix" style="max-width:${size + 70}px">
    ${c.assets.map((a, i) => `<text x="${pad - 6}" y="${pad + i * cell + 16}" text-anchor="end">${esc(short(a))}</text><text transform="translate(${pad + i * cell + 16},${pad - 6}) rotate(-60)">${esc(short(a))}</text>`).join('')}
    ${c.corr.map((r, i) => r.map((v, j) => `<rect x="${pad + j * cell}" y="${pad + i * cell}" width="${cell - 1}" height="${cell - 1}" fill="${col(v)}"><title>${esc(short(c.assets[i]))} / ${esc(short(c.assets[j]))}: ${f(v, 2)}</title></rect>`).join('')).join('')}</svg>`;
  const val = c.validation || [], maxE = Math.max(...val.map(v => v.abs_log_error || 0), 0.01);
  return `<div class="grid2"><div class="panel computed"><h3>Correlations, ${esc(nice(c.method))} (${f(c.window_years, 0)} years)</h3>
    <div class="legend"><span style="--c:var(--cobalt)">Move together</span><span style="--c:var(--orange)">Move opposite</span></div><div class="scroll">${svg}</div></div>
    <div><div class="panel computed"><h3>Out-of-sample record of each estimator</h3><p class="small">Mean |log(realised ÷ forecast)| volatility error, lower is better.</p>
    <div class="rows">${val.map(v => `<div class="row"><span>${esc(nice(v.method))}</span><div class="track"><div class="bar ${v.method === c.method ? 'o' : ''}" style="width:${100 * (v.abs_log_error || 0) / maxE}%"></div></div><span class="v">${f(v.abs_log_error, 3)}</span></div>`).join('')}</div></div>
    <div class="panel judged" style="margin-top:14px"><h3>Why ${esc(nice(c.method))} (judged)</h3><p class="text small">${esc(c.rationale || 'Free run: the default estimator.')}</p>
    ${c.what_would_change_it ? `<details><summary>What would change it</summary><p class="text small">${esc(c.what_would_change_it)}</p></details>` : ''}</div></div></div>`;
}
function vizPc(b) {
  const cands = b.committee?.candidates || [];
  if (!cands.length) return '<div class="empty">No proposals in this run.</div>';
  return `${groupLegend()}<div class="grid3" id="pccards">${cands.map(c => { const p = c.revised || c.proposal || {};
    return `<button class="panel station" data-seat="${esc(c.id)}" style="text-align:left"><span class="nm">${esc(mname(c.id))}</span>
      <span><span class="tag" style="background:color-mix(in srgb, ${CAT[c.category] || 'var(--slate)'} 18%, var(--panel));color:${CAT[c.category] || 'var(--slate)'}">${esc(nice(c.category))}</span>${p.compliant ? '<span class="tag t-ok">IPS compliant</span>' : '<span class="tag t-bad">breaches IPS</span>'}${c.revised ? '<span class="tag t-llm">revised</span>' : ''}</span>
      ${groupBar(p.weights)}<span class="st">${pct(p.return_pct, 2)} return · ${pct(p.vol_pct, 2)} vol · eff. N ${f(p.effective_n, 1)}</span></button>`; }).join('')}</div>`;
}
function bindPc() { document.querySelectorAll('#pccards [data-seat]').forEach(x => x.onclick = () => { S.seat = x.dataset.seat; location.hash = 'committee'; }); }
function vizCommitteeMini(b) {
  const c = b.committee || {};
  return `<div class="panel"><p>${(c.reviews || []).length} peer reviews, ${(c.ballots || []).length} ballots, shortlist: ${(c.shortlist || []).map(mname).map(esc).join(', ') || '–'}.</p><a class="btn primary" href="#committee" style="display:inline-flex;align-items:center;text-decoration:none">Open the committee room</a></div>`;
}
function vizCio(b) {
  if (!b.cio) return `<div class="empty">${esc(b.escalation || 'No CIO decision in this run.')}</div>`;
  return `<div class="panel">${ensembleTable(b)}<a class="btn primary" href="#flow" style="display:inline-flex;align-items:center;text-decoration:none;margin-top:10px">Follow the capital</a></div>`;
}
function ensembleTable(b) {
  const e = b.ensembles;
  if (!e) return `<p class="muted">The eight ensembles are rebuilt from the data lake, which this copy of the explorer cannot reach; the chosen one is ${esc(mname(b.cio.method))}.</p>`;
  return `<div class="scroll"><table><tr><th>Ensemble</th><th>Status</th><th class="r">Score</th><th class="r">Return</th><th class="r">Vol</th><th class="r">TE</th><th class="r">Drawdown</th><th class="r">Moved</th></tr>
    ${e.map(x => `<tr class="${x.method === b.cio.method ? 'pick' : ''}"><td>${esc(mname(x.method))}${x.method === b.cio.method ? ' (chosen)' : ''}${x.method === b.cio.rule_choice ? ' · rule' : ''}</td>
    <td>${x.offered ? '<span class="tag t-ok">offered</span>' : x.compliant ? '<span class="tag t-plain">withheld</span>' : '<span class="tag t-bad">breaches</span>'}</td>
    <td class="r">${f(x.score, 3)}</td><td class="r">${pct(x.return_pct, 2)}</td><td class="r">${pct(x.vol_pct, 2)}</td><td class="r">${pct(x.te_pct, 2)}</td><td class="r">${pct(x.drawdown_pct, 1)}</td><td class="r">${pct(x.repair_moved_pct, 1)}</td></tr>`).join('')}</table></div>`;
}

// ---------------------------------------------------------------- capital flow
function currentEnsemble(b) {
  const list = b.ensembles || [];
  const m = S.ens || b.cio?.method;
  const e = list.find(x => x.method === m);
  if (e) return e;
  return b.cio ? {method: b.cio.method, candidate_weights: b.cio.candidate_weights, weights: b.cio.weights, return_pct: b.cio.return_pct, vol_pct: b.cio.vol_pct, te_pct: b.cio.te_pct, effective_n: b.cio.effective_n, compliant: b.cio.compliance?.compliant, offered: true, violations: [], repair_moved_pct: b.cio.repair?.asset_turnover_pct} : null;
}
function candidateWeights(b) {
  const out = {};
  for (const c of b.committee?.candidates || []) out[c.id] = (b.committee.shortlist.includes(c.id) && c.revised ? c.revised : c.proposal)?.weights || {};
  return out;
}
function flowLayout(b, e, W, H) {
  const cw = candidateWeights(b), left = Object.entries(e.candidate_weights || {}).filter(([, v]) => v > 0.002).sort((a, x) => x[1] - a[1]);
  const links = {}, inflow = {};
  for (const [c, v] of left) for (const [a, w] of Object.entries(cw[c] || {})) { const val = v * w; if (val < 1e-4) continue; links[`${c}|${a}`] = {s: c, t: a, v: val}; inflow[a] = (inflow[a] || 0) + val; }
  const repair = {};
  for (const [a, w] of Object.entries(e.weights || {})) { const d = w - (inflow[a] || 0); if (d > 0.003) repair[a] = d; }
  const rTot = Object.values(repair).reduce((s, x) => s + x, 0);
  const leftNodes = left.map(([id, v]) => ({id, v})); if (rTot > 0.003) leftNodes.push({id: '__repair', v: rTot});
  for (const [a, d] of Object.entries(repair)) links[`__repair|${a}`] = {s: '__repair', t: a, v: d};
  const right = Object.keys({...e.weights, ...inflow}).map(id => ({id, v: Math.max(e.weights?.[id] || 0, (inflow[id] || 0) + (repair[id] || 0))}))
    .filter(n => n.v > 0.002).sort((a, x) => GROUPS.indexOf(groupOf(a.id)) - GROUPS.indexOf(groupOf(x.id)) || x.v - a.v);
  const gap = 4, place = (nodes) => { const tot = nodes.reduce((s, n) => s + n.v, 0) || 1, k = (H - gap * (nodes.length - 1)) / tot; let y = 0; const o = {}; for (const n of nodes) { o[n.id] = {y0: y, y1: y + n.v * k, v: n.v, k}; y += n.v * k + gap; } return o; };
  const L = place(leftNodes), R = place(right), lo = {}, ro = {}, out = {};
  const ordered = Object.entries(links).sort((a, x) => (R[a[1].t]?.y0 || 0) - (R[x[1].t]?.y0 || 0));
  for (const [key, l] of ordered) { const ln = L[l.s], rn = R[l.t]; if (!ln || !rn) continue; const h1 = l.v * ln.k, h2 = l.v * rn.k; const sy = ln.y0 + (lo[l.s] || 0), ty = rn.y0 + (ro[l.t] || 0); lo[l.s] = (lo[l.s] || 0) + h1; ro[l.t] = (ro[l.t] || 0) + h2; out[key] = {s: l.s, t: l.t, sy0: sy, sy1: sy + h1, ty0: ty, ty1: ty + h2, v: l.v}; }
  return {L, R, links: out};
}
function viewFlow() {
  const b = run(), el = $('#v-flow');
  if (!b.cio) { el.innerHTML = `<h2>No capital to follow</h2><div class="empty">${esc(b.escalation || 'This run has no CIO decision.')}</div>`; return; }
  const e = currentEnsemble(b), list = b.ensembles || [];
  el.innerHTML = `<h2>From fifteen candidate portfolios to one allocation</h2>
    <p class="lead">Each band is capital: the share of an ensemble given to a candidate, split across the asset classes that candidate holds. Pick an ensemble to re-route the river and watch the policy gauges.</p>
    <div class="btns" id="enspick">${(list.length ? list : [e]).map(x => `<button class="btn ${x.method === e.method ? 'on' : ''}" data-m="${esc(x.method)}">${esc(mname(x.method))}${x.method === b.cio.method ? ' ★' : ''}${list.length && !x.offered ? (x.compliant ? ' · withheld' : ' · breaches') : ''}</button>`).join('')}</div>
    <div class="grid2"><div class="panel"><div class="fig" id="river"></div><div class="legend">${Object.entries(CAT).map(([k, c]) => `<span style="--c:${c}">${cap(k)}</span>`).join('')}<span style="--c:var(--orange)">CIO repair</span></div></div>
      <div class="panel" id="gauges"></div></div>
    <div class="grid2" style="margin-top:18px"><div class="panel"><h3>${esc(mname(e.method))} against 60/30/10</h3>${allocCompare(e.weights, S.meta.benchmark, mname(e.method), '60/30/10')}</div>
      <div class="panel judged"><h3>Why the CIO chose ${esc(mname(b.cio.method))}</h3><p class="text small">${esc(b.cio.rationale)}</p></div></div>`;
  el.querySelectorAll('#enspick .btn').forEach(x => x.onclick = () => { S.prevEns = currentEnsemble(run()); S.ens = x.dataset.m; viewFlow(); });
  drawRiver(b, e);
  gauges(b, e);
}
function drawRiver(b, e) {
  const box = $('#river'), W = width(box), H = Math.max(420, Math.min(640, W * 0.75)), lw = Math.min(150, W * 0.28), rw = Math.min(130, W * 0.26);
  const x0 = lw, x1 = W - rw, nodeW = 10;
  const meta = Object.fromEntries((b.committee?.candidates || []).map(c => [c.id, c]));
  const target = flowLayout(b, e, W, H), from = S.prevEns ? flowLayout(b, S.prevEns, W, H) : null;
  S.prevEns = null;
  const draw = (lay, alpha) => {
    const band = l => { const m = (x0 + nodeW + x1) / 2; return `M${x0 + nodeW},${l.sy0} C${m},${l.sy0} ${m},${l.ty0} ${x1},${l.ty0} L${x1},${l.ty1} C${m},${l.ty1} ${m},${l.sy1} ${x0 + nodeW},${l.sy1} Z`; };
    const colorOf = id => id === '__repair' ? 'var(--orange)' : CAT[meta[id]?.category] || 'var(--slate)';
    return `<svg width="${W}" height="${H + 4}" viewBox="0 -2 ${W} ${H + 4}" role="img" aria-label="Capital flow">
      ${Object.values(lay.links).map(l => `<path d="${band(l)}" fill="${colorOf(l.s)}" fill-opacity="${0.32 * alpha}"><title>${esc(l.s === '__repair' ? 'CIO repair' : mname(l.s))} → ${esc(short(l.t))}: ${pct(100 * l.v, 2)}</title></path>`).join('')}
      ${Object.entries(lay.L).map(([id, n]) => `<rect x="${x0}" y="${n.y0}" width="${nodeW}" height="${Math.max(1, n.y1 - n.y0)}" fill="${colorOf(id)}"/>${n.y1 - n.y0 > 11 ? `<text x="${x0 - 6}" y="${(n.y0 + n.y1) / 2 + 4}" text-anchor="end">${esc(id === '__repair' ? 'CIO repair' : mname(id))} ${pct(100 * n.v, 0)}</text>` : ''}`).join('')}
      ${Object.entries(lay.R).map(([id, n]) => `<rect x="${x1}" y="${n.y0}" width="${nodeW}" height="${Math.max(1, n.y1 - n.y0)}" fill="${GROUPC[groupOf(id)] || 'var(--slate)'}"/>${n.y1 - n.y0 > 11 ? `<text x="${x1 + nodeW + 6}" y="${(n.y0 + n.y1) / 2 + 4}">${esc(short(id))} ${pct(100 * n.v, 1)}</text>` : ''}`).join('')}</svg>`;
  };
  if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) { box.innerHTML = draw(target, 1); return; }
  const keys = new Set([...Object.keys(from.links), ...Object.keys(target.links)]), t0 = performance.now(), D = 700;
  const lerp = (a, x, k) => a + (x - a) * k;
  const frame = now => {
    const k = Math.min(1, (now - t0) / D), e2 = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    const links = {};
    for (const key of keys) {
      const a = from.links[key], z = target.links[key], base = z || a;
      const A = a || {...base, sy1: base.sy0, ty1: base.ty0}, Z = z || {...base, sy1: base.sy0, ty1: base.ty0};
      links[key] = {s: base.s, t: base.t, v: lerp(A.v || 0, Z.v || 0, e2), sy0: lerp(A.sy0, Z.sy0, e2), sy1: lerp(A.sy1, Z.sy1, e2), ty0: lerp(A.ty0, Z.ty0, e2), ty1: lerp(A.ty1, Z.ty1, e2)};
    }
    box.innerHTML = draw({L: k < 1 ? {} : target.L, R: k < 1 ? {} : target.R, links}, 1);
    if (k < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
function gauges(b, e) {
  const ips = S.meta.ips;
  $('#gauges').innerHTML = `<h3>The policy, live</h3><p class="small">${esc(mname(e.method))}: ${e.offered === false ? (e.compliant ? 'compliant but withheld (its repair moved too much)' : 'breaches the IPS, so it could not be offered') : 'offered to the CIO'}${e.method === b.cio.method ? ', and chosen.' : '.'}</p>
    ${gauge('Expected volatility', e.vol_pct, 0, 16, {band: [ips.vol_min_pct, ips.vol_max_pct], note: `band ${ips.vol_min_pct}–${ips.vol_max_pct}%`})}
    ${gauge('Tracking error vs 60/30/10', e.te_pct, 0, 10, {limit: ips.te_max_pct, note: `limit ${ips.te_max_pct}%`})}
    ${gauge('Backtest maximum drawdown', e.drawdown_pct, -40, 0, {limit: ips.drawdown_limit_pct, note: `limit ${ips.drawdown_limit_pct}%`})}
    ${gauge('Effective number of assets', e.effective_n, 0, 18, {fmt: v => f(v, 1)})}
    <p><span class="tag t-plain">return ${pct(e.return_pct, 2)}</span><span class="tag t-plain">Sharpe ${f(e.sharpe, 2)}</span>${num(e.repair_moved_pct) && e.repair_moved_pct > 0.05 ? `<span class="tag t-llm">repair moved ${pct(e.repair_moved_pct, 1)}</span>` : ''}</p>
    ${(e.violations || []).length ? `<p class="small" style="color:var(--bad)">${e.violations.map(esc).join('<br>')}</p>` : '<p class="small" style="color:var(--good)">Every hard limit met.</p>'}
    ${e.note ? `<details><summary>Ensemble notes</summary><p class="small">${esc(e.note)}</p></details>` : ''}`;
}

// ---------------------------------------------------------------- committee
function viewCommittee() {
  const b = run(), c = b.committee || {}, el = $('#v-committee'), cands = c.candidates || [];
  if (!cands.length) { el.innerHTML = '<h2>No committee in this run</h2>'; return; }
  el.innerHTML = `<h2>Fifteen agents review each other and vote</h2>
    <p class="lead">Seats are the portfolio agents, sized by final composite score. Each arc is one peer review, from reviewer to reviewed, coloured by its score. Play the vote to watch the Borda ballots arrive.</p>
    <div class="btns"><button class="btn primary" id="playvote">Play the vote</button><span class="legend"><span style="--c:var(--cobalt)">Review score ≥ 0.7</span><span style="--c:var(--slate)">0.4–0.7</span><span style="--c:var(--orange)">below 0.4</span></span></div>
    <div class="grid2"><div class="panel"><div class="fig" id="room"></div><div class="legend">${Object.entries(CAT).map(([k, x]) => `<span style="--c:${x}">${cap(k)}</span>`).join('')}</div></div>
    <div><div class="panel"><h3>Borda points</h3><div class="rows" id="tally"></div><p class="small" style="margin-top:8px">The shortlist ranks on ${pct(100 * (c.vote_weight || 0), 0)} vote and ${pct(100 * (c.metric_weight || 0), 0)} metric score.</p></div>
    <div class="panel" id="seatpanel" style="margin-top:14px"></div></div></div>`;
  drawRoom(b);
  tallyRows(b, null);
  seatPanel(b);
  $('#playvote').onclick = () => playVote(b);
}
function seatPos(b, W) {
  const cands = b.committee.candidates, R = W / 2 - 92, cx = W / 2, cy = W / 2, o = {};
  cands.forEach((c, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / cands.length; o[c.id] = {x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), a}; });
  return o;
}
function drawRoom(b, chips = '') {
  const box = $('#room'), W = Math.min(640, width(box)), P = seatPos(b, W), cx = W / 2;
  const sc = s => s >= 0.7 ? 'var(--cobalt)' : s < 0.4 ? 'var(--orange)' : 'var(--slate)';
  const arcs = (b.committee.reviews || []).map(r => { const a = P[r.reviewer], z = P[r.reviewed]; if (!a || !z) return '';
    const mx = cx + ((a.x + z.x) / 2 - cx) * 0.25, my = cx + ((a.y + z.y) / 2 - cx) * 0.25;
    return `<path d="M${a.x},${a.y} Q${mx},${my} ${z.x},${z.y}" fill="none" stroke="${sc(r.score)}" stroke-width="${1 + 3 * (r.score || 0)}" stroke-opacity="${S.seat && S.seat !== r.reviewer && S.seat !== r.reviewed ? .08 : .55}"><title>${esc(mname(r.reviewer))} → ${esc(mname(r.reviewed))}: ${f(r.score, 2)}</title></path>`; }).join('');
  const seats = b.committee.candidates.map(c => { const p = P[c.id], r = 9 + 15 * (c.vote.composite || 0), out = Math.cos(p.a) >= 0;
    const lx = p.x + (r + 6) * Math.cos(p.a), ly = p.y + (r + 6) * Math.sin(p.a) + 4;
    return `<g class="seat" data-seat="${esc(c.id)}" tabindex="0" role="button" aria-label="${esc(mname(c.id))}"><circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${CAT[c.category] || 'var(--slate)'}" stroke="${c.vote.shortlisted ? 'var(--ink)' : 'var(--panel)'}" stroke-width="${c.vote.shortlisted ? 3 : 2}" opacity="${S.seat && S.seat !== c.id ? .5 : 1}"/>
      <text x="${lx}" y="${ly}" text-anchor="${Math.abs(Math.cos(p.a)) < .2 ? 'middle' : out ? 'start' : 'end'}">${esc(mname(c.id))}</text></g>`; }).join('');
  box.innerHTML = `<svg viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="Committee room">${arcs}${seats}<g id="chips">${chips}</g></svg>`;
  box.querySelectorAll('.seat').forEach(g => { const go = () => { S.seat = S.seat === g.dataset.seat ? null : g.dataset.seat; drawRoom(b); seatPanel(b); }; g.onclick = go; g.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } }; });
}
function tallyRows(b, live) {
  const cands = [...b.committee.candidates];
  const pts = live || Object.fromEntries(cands.map(c => [c.id, c.vote.points || 0]));
  cands.sort((a, x) => (pts[x.id] || 0) - (pts[a.id] || 0));
  const max = Math.max(1, ...Object.values(pts));
  $('#tally').innerHTML = cands.map(c => `<div class="row"><span>${c.vote.shortlisted && !live ? '<b>' : ''}${esc(mname(c.id))}${c.vote.shortlisted && !live ? '</b>' : ''}</span><div class="track"><div class="bar" style="width:${100 * Math.max(0, pts[c.id] || 0) / max}%;background:${CAT[c.category]}"></div></div><span class="v">${pts[c.id] || 0}${!live && c.vote.rank ? ` · #${c.vote.rank}` : ''}</span></div>`).join('');
}
function playVote(b) {
  const ballots = b.committee.ballots || [], P = seatPos(b, Math.min(640, width($('#room')))), pts = {}, BORDA = [5, 4, 3, 2, 1];
  b.committee.candidates.forEach(c => { pts[c.id] = 0; });
  let i = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const next = () => {
    if (i >= ballots.length) { drawRoom(b); tallyRows(b, null); toast('Vote counted: bold names are the shortlist.'); return; }
    const bl = ballots[i++], from = P[bl.voter];
    bl.top.forEach((t, k) => { pts[t] = (pts[t] || 0) + BORDA[k]; });
    if (bl.bottom) pts[bl.bottom] = (pts[bl.bottom] || 0) - 2;
    const chips = from ? bl.top.map((t, k) => { const to = P[t]; if (!to) return ''; return `<circle r="${7 - k}" fill="var(--orange)"><animate attributeName="cx" from="${from.x}" to="${to.x}" dur="0.5s" fill="freeze"/><animate attributeName="cy" from="${from.y}" to="${to.y}" dur="0.5s" fill="freeze"/></circle>`; }).join('') : '';
    if (!reduce) drawRoom(b, chips);
    tallyRows(b, pts);
    setTimeout(next, reduce ? 60 : 620);
  };
  next();
}
function seatPanel(b) {
  const el = $('#seatpanel'), c = b.committee.candidates.find(x => x.id === S.seat);
  if (!c) { el.innerHTML = '<h3>Pick a seat</h3><p class="muted">Click an agent to see its proposal, the risk officer\'s reading, the reviews it received and the ballot it cast.</p>'; return; }
  const p = c.proposal || {}, got = b.committee.reviews.filter(r => r.reviewed === c.id), ballot = b.committee.ballots.find(x => x.voter === c.id);
  const ids = Object.keys({...(p.weights || {}), ...(c.revised?.weights || {})}).sort((a, x) => ((c.revised?.weights || p.weights)[x] || 0) - ((c.revised?.weights || p.weights)[a] || 0)).slice(0, 8);
  el.innerHTML = `<h3>${esc(mname(c.id))}</h3><p><span class="tag" style="color:${CAT[c.category]}">${esc(nice(c.category))}</span>${c.vote.shortlisted ? '<span class="tag t-ok">shortlisted</span>' : ''}<span class="tag t-plain">rank ${esc(c.vote.rank)} · ${esc(c.vote.points)} pts · composite ${f(c.vote.composite, 2)}</span></p>
    <p class="small">${pct(p.return_pct, 2)} return · ${pct(p.vol_pct, 2)} vol · TE ${pct(p.te_pct, 2)} · risk score ${f(c.risk.score, 2)} · drawdown ${pct(c.risk.drawdown_pct, 1)}</p>
    ${(p.violations || []).length ? `<p class="small" style="color:var(--bad)">${p.violations.map(esc).join('<br>')}</p>` : ''}
    ${c.revised ? `<h3 style="margin-top:10px">Revision after peer review</h3><div class="legend"><span style="--c:var(--slate)">Before</span><span style="--c:var(--orange)">After</span></div><div class="rows">${ids.map(id => `<div class="row"><span>${esc(short(id))}</span><div class="track"><div class="bar g" style="width:${100 * (p.weights?.[id] || 0) / 0.5}%"></div><div class="bar o" style="height:6px;top:5px;width:${100 * (c.revised.weights?.[id] || 0) / 0.5}%"></div></div><span class="v">${sgn(100 * ((c.revised.weights?.[id] || 0) - (p.weights?.[id] || 0)), 1)}</span></div>`).join('')}</div>` : ''}
    <details><summary>Chief risk officer (${(c.risk.key_risks || []).length} key risks)</summary><ul class="small">${(c.risk.key_risks || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <details><summary>Reviews received (${got.length})</summary>${got.map(r => `<p class="small"><b>${esc(mname(r.reviewer))}</b>, score ${f(r.score, 2)}: ${esc((r.weaknesses || [])[0] || r.rationale || '')}</p>`).join('')}</details>
    ${ballot ? `<details><summary>Ballot cast</summary><p class="small">Top five: ${ballot.top.map(mname).map(esc).join(', ')}${ballot.bottom ? `; flagged last: ${esc(mname(ballot.bottom))}` : ''}</p><p class="small text">${esc(ballot.rationale || '')}</p></details>` : ''}
    <details><summary>The agent's case</summary><p class="small text">${esc(p.rationale || '')}</p></details>`;
}

// ---------------------------------------------------------------- backtests
function viewBacktests() {
  const el = $('#v-backtests'), bt = S.meta.backtests, free = bt['semiannual-free']?.summary, paid = bt.paid?.summary;
  const rows = free?.horizons?.[S.horizon]?.per_date || [], sum = free?.horizons?.[S.horizon]?.summary || {};
  const kind = r => r.method === 'single_method' ? 'single' : 'blend';
  const avg = a => a.length ? a.reduce((s, r) => s + r.excess_return_pct, 0) / a.length : null;
  const bl = avg(rows.filter(r => kind(r) === 'blend')), si = avg(rows.filter(r => kind(r) === 'single'));
  el.innerHTML = `<h2>${num(bl) && num(si) ? `When the CIO blended methods it beat 60/30/10 by ${f(bl, 1)} points a year on average; when it picked one, it trailed by ${f(Math.abs(si), 1)}` : 'Backtests'}</h2>
    <p class="lead">The free pipeline (rules stand in for every LLM judgment, so no look-ahead) run every six months from 2001 to 2025, each recommendation held and judged on what happened next. Diamonds are the paid agent runs at the same horizon.</p>
    <div class="btns"><button class="btn ${S.horizon === '12' ? 'on' : ''}" data-h="12">Next 12 months</button><button class="btn ${S.horizon === '36' ? 'on' : ''}" data-h="36">Next 36 months</button>
      <button class="btn ${S.colorBy === 'kind' ? 'on' : ''}" data-c="kind">Colour: blend vs single</button><button class="btn ${S.colorBy === 'regime' ? 'on' : ''}" data-c="regime">Colour: regime</button></div>
    <div class="kpi-row" style="margin-bottom:14px">${[[sum.dates ?? rows.length, 'Windows'], [sgn(sum.mean_excess_return_pct ?? avg(rows), 2), 'Mean excess return, points'], [pct(100 * (sum.rec_beats_bench_return_share ?? (rows.filter(r => r.excess_return_pct > 0).length / (rows.length || 1))), 0), 'Windows ahead of 60/30/10'], [`${f(sum.rec_mean_sharpe, 2)} / ${f(sum.bench_mean_sharpe, 2)}`, 'Mean Sharpe, ours / benchmark']].map(([v, l]) => `<div class="kpi"><div class="num">${esc(v)}</div><p>${esc(l)}</p></div>`).join('')}</div>
    <div class="grid2"><div class="panel"><div class="fig" id="tm"></div><div class="legend" id="tmleg"></div></div><div class="panel" id="tmdetail"><h3>Pick a date</h3><p class="muted">Click a bar to see that recommendation against the benchmark.</p></div></div>
    <div class="grid2" style="margin-top:18px" id="playground">${playground()}${regimesPanel()}</div>`;
  el.querySelectorAll('[data-h]').forEach(x => x.onclick = () => { S.horizon = x.dataset.h; viewBacktests(); });
  el.querySelectorAll('[data-c]').forEach(x => x.onclick = () => { S.colorBy = x.dataset.c; viewBacktests(); });
  el.querySelectorAll('[data-sens]').forEach(x => x.onclick = () => { S.sens = x.dataset.sens; $('#playground').innerHTML = playground() + regimesPanel(); viewBacktestsBind(); });
  drawTimeMachine(rows, paid?.horizons?.[S.horizon]?.per_date || [], kind);
}
function viewBacktestsBind() { document.querySelectorAll('[data-sens]').forEach(x => x.onclick = () => { S.sens = x.dataset.sens; $('#playground').innerHTML = playground() + regimesPanel(); viewBacktestsBind(); }); }
function drawTimeMachine(rows, paid, kind) {
  const box = $('#tm');
  if (!rows.length) { box.innerHTML = '<div class="empty">No backtest summary found in results/backtests.</div>'; return; }
  const W = width(box), H = 320, m = {l: 44, r: 12, t: 14, b: 28};
  const t = r => Date.parse(r.as_of), t0 = Math.min(...rows.map(t)), t1 = Math.max(...rows.map(t), ...paid.map(t));
  const vals = rows.map(r => r.excess_return_pct).concat(paid.map(r => r.excess_return_pct)), ymax = Math.ceil(Math.max(5, ...vals.map(Math.abs)));
  const X = v => m.l + (W - m.l - m.r) * (v - t0) / (t1 - t0 || 1), Y = v => m.t + (H - m.t - m.b) * (ymax - v) / (2 * ymax);
  const bw = Math.max(3, (W - m.l - m.r) / rows.length * 0.7);
  const col = r => S.colorBy === 'kind' ? (kind(r) === 'blend' ? 'var(--cobalt)' : 'var(--orange)') : (REG[r.regime] || 'var(--slate)');
  const years = []; for (let y = new Date(t0).getUTCFullYear() + 1; y <= new Date(t1).getUTCFullYear(); y += W < 520 ? 8 : 4) years.push(y);
  box.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Excess return by date">
    ${[-ymax, -ymax / 2, 0, ymax / 2, ymax].map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${sgn(v, 0)}</text>`).join('')}
    ${years.map(y => `<text x="${X(Date.UTC(y, 0, 1))}" y="${H - 8}" text-anchor="middle">${y}</text>`).join('')}
    ${rows.map((r, i) => `<rect data-i="${i}" x="${X(t(r)) - bw / 2}" y="${Math.min(Y(0), Y(r.excess_return_pct))}" width="${bw}" height="${Math.max(1, Math.abs(Y(0) - Y(r.excess_return_pct)))}" fill="${col(r)}" style="cursor:pointer"><title>${esc(r.as_of)}: ${sgn(r.excess_return_pct, 2)} pts, ${esc(nice(r.method))}</title></rect>`).join('')}
    ${paid.map((r, i) => `<rect data-p="${i}" x="${X(t(r)) - 7}" y="${Y(r.excess_return_pct) - 7}" width="14" height="14" transform="rotate(45 ${X(t(r))} ${Y(r.excess_return_pct)})" fill="var(--panel)" stroke="var(--ink)" stroke-width="2.5" style="cursor:pointer"><title>Paid run ${esc(r.as_of)}: ${sgn(r.excess_return_pct, 2)} pts</title></rect>`).join('')}
    <text x="${m.l + 4}" y="${m.t + 10}">points ahead of 60/30/10, annualised</text></svg>`;
  $('#tmleg').innerHTML = (S.colorBy === 'kind' ? [['var(--cobalt)', 'CIO blended methods'], ['var(--orange)', 'CIO picked one method']] : Object.entries(REG).map(([k, c]) => [c, cap(k)])).concat([['var(--ink)', 'Paid agent run (diamond)']]).map(([c, l]) => `<span style="--c:${c}">${esc(l)}</span>`).join('');
  box.querySelectorAll('[data-i]').forEach(x => x.onclick = () => tmDetail(rows[+x.dataset.i], paid.find(p => p.as_of === rows[+x.dataset.i].as_of), false));
  box.querySelectorAll('[data-p]').forEach(x => x.onclick = () => tmDetail(paid[+x.dataset.p], rows.find(r => r.as_of === paid[+x.dataset.p].as_of), true));
}
function tmDetail(r, other, isPaid) {
  const line = (l, a, b2, d = 2) => `<tr><td>${esc(l)}</td><td class="r">${f(a, d)}</td><td class="r">${f(b2, d)}</td></tr>`;
  $('#tmdetail').innerHTML = `<h3>${isPaid ? 'Paid agents' : 'Free pipeline'}, as of ${esc(r.as_of)}</h3><p><span class="tag t-plain">${esc(nice(r.regime))}</span><span class="tag ${r.method === 'single_method' ? 't-llm' : 't-script'}">${esc(nice(r.method))}</span></p>
    <div class="scroll"><table><tr><th></th><th class="r">Recommendation</th><th class="r">60/30/10</th></tr>${line('Return, % a year', r.rec_return_pct, r.bench_return_pct)}${line('Volatility, %', r.rec_vol_pct, r.bench_vol_pct)}${line('Max drawdown, %', r.rec_dd_pct, r.bench_dd_pct, 1)}${line('Sharpe', r.rec_sharpe, r.bench_sharpe)}</table></div>
    <p class="num" style="font-size:28px;margin-top:10px;color:${r.excess_return_pct >= 0 ? 'var(--good)' : 'var(--bad)'}">${sgn(r.excess_return_pct, 2)} points</p>
    ${other ? `<p class="small">${isPaid ? 'The free pipeline' : 'The paid agents'} at this date: ${pct(other.rec_return_pct, 2)} (${sgn(other.excess_return_pct, 2)} points).</p>` : ''}
    ${isPaid ? '<p class="small">The model has read about what followed this date, so a paid run here is a reasoning case study rather than a clean test.</p>' : ''}`;
}
function playground() {
  const rows = S.meta.backtests['sensitivity-2026-10']?.sensitivity || [];
  if (!rows.length) return '<div class="panel"><h3>Constraint playground</h3><p class="muted">Run saa-backtest sensitivity to fill this.</p></div>';
  const base = rows.find(r => r.run === 'baseline') || rows[0], cur = rows.find(r => r.run === S.sens) || base;
  const d = (k, dd = 1) => cur === base ? '' : ` (${sgn(cur[k] - base[k], dd)})`;
  return `<div class="panel"><h3>Constraint playground</h3><p class="small">Each button is a tested variant of the policy, rerun through stages 4–6 on the same inputs (no interpolation between them).</p>
    <div class="btns">${rows.map(r => `<button class="btn ${r === cur ? 'on' : ''}" data-sens="${esc(r.run)}">${esc(cap(r.run))}</button>`).join('')}</div>
    ${groupLegend()}<div style="height:26px">${groupBarRaw(weightsFromGroups(cur))}</div>
    <div class="kpi-row" style="margin-top:12px">${[[pct(cur.equity_pct, 0) + d('equity_pct', 0), 'Equity'], [pct(cur.return_pct, 2) + d('return_pct', 2), 'Expected return'], [f(cur.effective_n, 1) + d('effective_n'), 'Effective assets'], [pct(cur.stress_global_financial_crisis_pct, 1), '2008 replay']].map(([v, l]) => `<div class="kpi"><div class="num" style="font-size:20px">${esc(v)}</div><p>${esc(l)}</p></div>`).join('')}</div>
    <p class="small" style="margin-top:8px">CIO ensemble: ${esc(mname(cur.ensemble))}${cur.repair ? `; repair ${esc(cur.repair)}${num(cur.repair_turnover_pct) ? `, ${pct(cur.repair_turnover_pct, 1)} moved` : ''}` : ''}.</p></div>`;
}
function weightsFromGroups(r) { return {equity: r.equity_pct / 100, fixed_income: r.bonds_pct / 100, real_assets: r.real_pct / 100, cash: r.cash_like_pct / 100}; }
function regimesPanel() {
  const rows = S.meta.backtests['regimes-2026-10']?.regimes || [];
  if (!rows.length) return '';
  return `<div class="panel"><h3>Force the macro call: how much does the regime matter?</h3>${groupLegend()}
    <div class="rows">${rows.map(r => `<div class="row" style="grid-template-columns:minmax(90px,130px) minmax(0,1fr) 92px"><span>${esc(cap(r.regime))}${r.run === 'as_scored' ? ' (as scored)' : ''}</span><div>${groupBarRaw(weightsFromGroups(r))}</div><span class="v">Sharpe ${f(r.sharpe, 2)}</span></div>`).join('')}</div>
    <p class="small" style="margin-top:8px">Equity stays within ${pct(Math.min(...rows.map(r => r.equity_pct)), 0)}–${pct(Math.max(...rows.map(r => r.equity_pct)), 0)}: the allocation is robust to the regime call.</p></div>`;
}
function axis(ticks, X) {
  // Tick labels pinned at their value, the end ones aligned inward so they stay inside the box.
  return `<div style="position:relative;height:20px" class="small">${ticks.map(([v, l]) => { const x = X(v);
    const tr = x < 5 ? 'translateX(0)' : x > 95 ? 'translateX(-100%)' : 'translateX(-50%)';
    return `<span style="position:absolute;left:${x}%;transform:${tr};white-space:nowrap">${esc(l)}</span>`; }).join('')}</div>`;
}
function groupBarRaw(g) { return `<div style="display:flex;height:16px;border-radius:3px;overflow:hidden">${GROUPS.map(k => g[k] ? `<i title="${nice(k)} ${pct(100 * g[k], 0)}" style="display:block;width:${100 * g[k]}%;background:${GROUPC[k]}"></i>` : '').join('')}</div>`; }

// ---------------------------------------------------------------- stress
function viewStress() {
  const b = run(), el = $('#v-stress'), st = b.evaluation?.stress || {}, sc = st.scenarios || [], oc = st.outcomes || [];
  if (!sc.length) { el.innerHTML = `<h2>No stress tests in this run</h2><div class="empty">${esc(b.escalation || 'Run saa-skill stress for this run.')}</div>`; return; }
  const by = {}; for (const o of oc) (by[o.scenario] ||= []).push(o);
  const all = oc.map(o => o.return_pct), lo = Math.floor(Math.min(...all, -5) / 5) * 5, hi = Math.max(5, Math.ceil(Math.max(...all) / 5) * 5);
  const X = v => 100 * (v - lo) / (hi - lo);
  const rec = s => by[s]?.find(o => o.portfolio === 'recommendation'), ben = s => by[s]?.find(o => o.portfolio === 'benchmark');
  const better = sc.filter(s => (rec(s.name)?.return_pct ?? 0) > (ben(s.name)?.return_pct ?? 0)).length;
  S.scenario ||= sc[0].name;
  el.innerHTML = `<h2>The recommendation loses less than 60/30/10 in ${better} of ${sc.length} crises and shocks</h2>
    <p class="lead">Each row replays a historical window, rebalanced quarterly, or applies a one-step shock. Grey dots are the fifteen candidates, the black tick is the benchmark, the blue diamond is the recommendation.</p>
    <div class="grid2"><div class="panel"><div class="rows" id="srows">${sc.map(s => { const r = rec(s.name), bm = ben(s.name);
      return `<div class="row" data-s="${esc(s.name)}" style="cursor:pointer;grid-template-columns:minmax(110px,170px) minmax(0,1fr) 64px;${S.scenario === s.name ? 'background:var(--zone);border-radius:6px' : ''}"><span>${esc(cap(s.name))}</span>
      <div class="track" style="background:none;height:22px;border-bottom:1px solid var(--line)"><i style="position:absolute;left:${X(0)}%;top:0;bottom:0;border-left:1px dashed var(--soft)"></i>
      ${(by[s.name] || []).filter(o => !['recommendation', 'benchmark', 'equal_weight_18'].includes(o.portfolio)).map(o => `<i title="${esc(mname(o.portfolio))} ${pct(o.return_pct, 1)}" style="position:absolute;top:7px;width:8px;height:8px;border-radius:50%;left:calc(${X(o.return_pct)}% - 4px);background:var(--slate);opacity:.5"></i>`).join('')}
      ${bm ? `<i title="60/30/10 ${pct(bm.return_pct, 1)}" style="position:absolute;top:1px;width:3px;height:20px;left:calc(${X(bm.return_pct)}% - 1px);background:var(--ink)"></i>` : ''}
      ${r ? `<i title="recommendation ${pct(r.return_pct, 1)}" style="position:absolute;top:4px;width:13px;height:13px;left:calc(${X(r.return_pct)}% - 6px);background:var(--cobalt);transform:rotate(45deg)"></i>` : ''}</div>
      <span class="v">${pct(r?.return_pct, 1)}</span></div>`; }).join('')}</div>
      <div class="row" style="grid-template-columns:minmax(110px,170px) minmax(0,1fr) 64px"><span></span>${axis([[lo, `${lo}%`], [0, '0'], [hi, `${hi}%`]], X)}<span></span></div></div>
    <div class="panel" id="sdetail"></div></div>`;
  el.querySelectorAll('#srows .row').forEach(x => x.onclick = () => { S.scenario = x.dataset.s; viewStress(); });
  stressDetail(sc.find(s => s.name === S.scenario), by[S.scenario] || []);
}
function stressDetail(s, rows) {
  if (!s) return;
  const sorted = [...rows].sort((a, x) => x.return_pct - a.return_pct), lo = Math.min(-1, ...rows.map(r => r.return_pct));
  const label = p => p === 'recommendation' ? 'Recommendation' : p === 'benchmark' ? '60/30/10' : p === 'equal_weight_18' ? '1/N, 18 assets' : mname(p);
  $('#sdetail').innerHTML = `<h3>${esc(cap(s.name))}</h3><p class="small">${esc(s.description || '')}${s.start ? ` · ${esc(s.start)} to ${esc(s.end)}` : ' · one-step shock'}</p>
    <div class="rows">${sorted.map(r => `<div class="row"><span>${r.portfolio === 'recommendation' ? '<b>' : ''}${esc(label(r.portfolio))}${r.portfolio === 'recommendation' ? '</b>' : ''}</span><div class="track"><div class="bar ${r.portfolio === 'recommendation' ? '' : 'g'}" style="right:0;left:auto;width:${100 * Math.max(0, -r.return_pct) / -lo}%;${r.portfolio === 'benchmark' ? 'background:var(--ink);opacity:.8' : ''};transition:width .6s"></div></div><span class="v">${pct(r.return_pct, 1)}</span></div>`).join('')}</div>`;
}

// ---------------------------------------------------------------- trust
function viewTrust() {
  const b = run(), el = $('#v-trust'), c = b.cio;
  if (!c) { el.innerHTML = `<h2>No board memo in this run</h2><div class="empty">${esc(b.escalation || '')}</div>${escalationList(b)}`; return; }
  const g = c.grounding, agrees = c.rule_choice ? c.rule_choice === c.method : null;
  const others = S.meta.runs.filter(r => r.id !== b.summary.id && r.status === 'complete');
  S.compareId ||= (others.find(r => r.as_of === b.summary.as_of) || others[0])?.id;
  el.innerHTML = `<h2>${g ? `${g.checked - g.unsupported.length} of ${g.checked} figures in the memo trace to the evidence` : 'The board memo'}</h2>
    <p class="lead">Green underline: the figure matches a number the CIO was given. Orange: no evidence number rounds to it, which is usually correct arithmetic (a difference of two given numbers) and occasionally an invented figure.${g?.source === 'recomputed' ? ` This run predates the check (decision 72), so the explorer checked it against the CIO prompt rebuilt from today's code${c.schema < '5.4' ? '; its inputs changed in later decisions, so some figures may not match for that reason' : ''}.` : ''}</p>
    <div class="grid2"><div class="panel memo">${c.memo.map(s => `<h3>${esc(s.title)}</h3>${s.items.map(i => `<p>${highlight(i.text, i.spans)}</p>`).join('')}`).join('')}</div>
    <div><div class="panel"><h3>Checks</h3>
      <p>${c.compliance?.compliant ? '<span class="tag t-ok">IPS: every hard limit met</span>' : '<span class="tag t-bad">IPS breached</span>'}${agrees === null ? '' : agrees ? '<span class="tag t-ok">CIO agrees with the rule</span>' : `<span class="tag t-llm">rule would choose ${esc(mname(c.rule_choice))}</span>`}</p>
      ${(c.escalations || []).length ? `<p class="small"><b>Escalations triggered:</b> ${c.escalations.map(esc).join('; ')}</p>` : '<p class="small">No IPS escalation rule triggered.</p>'}
      <details><summary>What would make it wrong (${c.invalidation.length})</summary><ul class="small">${c.invalidation.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
      <details><summary>Dissenting views (${c.dissents.length})</summary><ul class="small">${c.dissents.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details></div>
    <div class="panel" style="margin-top:14px"><h3>Run-to-run: ghost overlay</h3><label class="small" for="cmp">Compare with</label>
      <select id="cmp" style="background:var(--panel);color:var(--ink);border-color:var(--line);width:100%;margin:6px 0 10px">${others.map(r => `<option value="${esc(r.id)}" ${r.id === S.compareId ? 'selected' : ''}>${esc(r.id)} · as of ${esc(r.as_of)}</option>`).join('')}</select>
      <div id="ghost"><p class="muted">Loading…</p></div></div></div></div>`;
  const sel = $('#cmp'); if (sel) sel.onchange = () => { S.compareId = sel.value; ghost(b); };
  ghost(b);
}
function escalationList(b) {
  const cands = b.committee?.candidates || [];
  if (!cands.length) return '';
  return `<div class="panel" style="margin-top:16px"><h3>Why nothing could be offered: each candidate's breaches</h3><div class="scroll"><table><tr><th>Candidate</th><th>IPS breaches</th></tr>${cands.map(c => { const p = c.revised || c.proposal || {}; return `<tr><td>${esc(mname(c.id))}</td><td class="small">${(p.violations || []).map(esc).join('<br>') || 'none'}</td></tr>`; }).join('')}</table></div></div>`;
}
function highlight(text, spans) {
  if (!spans?.length) return esc(text);
  let out = '', at = 0;
  for (const s of spans) { out += esc(text.slice(at, s.start)) + `<mark class="${s.supported ? 'ok' : 'no'}" title="${s.supported ? 'traces to the evidence' : 'no evidence number rounds to this'}">${esc(text.slice(s.start, s.end))}</mark>`; at = s.end; }
  return out + esc(text.slice(at));
}
async function ghost(b) {
  const box = $('#ghost'); if (!box || !S.compareId) { if (box) box.innerHTML = '<p class="muted">No other finished run to compare.</p>'; return; }
  const o = await loadRun(S.compareId);
  if (!o?.cio) { box.innerHTML = '<p class="muted">That run has no CIO decision.</p>'; return; }
  const a = b.cio.weights, z = o.cio.weights, keys = new Set([...Object.keys(a), ...Object.keys(z)]);
  const moved = 50 * [...keys].reduce((s, k) => s + Math.abs((a[k] || 0) - (z[k] || 0)), 0);
  box.innerHTML = `<p><span class="tag ${o.cio.method === b.cio.method ? 't-ok' : 't-llm'}">${o.cio.method === b.cio.method ? 'same ensemble' : `${esc(mname(o.cio.method))} vs ${esc(mname(b.cio.method))}`}</span><span class="tag t-plain">${pct(moved, 1)} of holdings differ</span></p>
    <p class="small">Return ${pct(b.cio.return_pct, 2)} vs ${pct(o.cio.return_pct, 2)} · effective assets ${f(b.cio.effective_n, 1)} vs ${f(o.cio.effective_n, 1)}</p>
    ${allocCompare(a, z, b.summary.id, `${o.summary.id} (ghost)`, 0, true)}`;
}

// ---------------------------------------------------------------- routing and boot
function render() {
  if (!run()) return;
  kpis();
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === `#${S.view}`));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === `v-${S.view}`));
  try {
    ({story: viewStory, architecture: viewArchitecture, flow: viewFlow, committee: viewCommittee, backtests: viewBacktests, stress: viewStress, trust: viewTrust})[S.view]();
  } catch (e) {
    $(`#v-${S.view}`).innerHTML = `<div class="empty">This view could not be drawn for ${esc(S.runId)}: ${esc(e.message)}</div>`;
    console.error(e);
  }
}
function route() {
  // #architecture-cma opens a station directly, so a lecture can link to one.
  let h = location.hash.slice(1);
  const m = h.match(/^architecture-(macro|cma|covariance|pc|committee|cio)$/);
  if (m) { S.stage = m[1]; h = 'architecture'; }
  S.view = VIEWS.includes(h) ? h : 'story';
  render();
}
async function boot() {
  try {
    await loadMeta();
    if (!S.meta.runs.length) { $('#kpis').innerHTML = '<p>No runs in results/runs yet. Run <code>uv run saa-run --as-of 2026-10-01 --run-id demo --no-llm</code>.</p>'; return; }
    S.runId = latestId();
    fillPicker();
    await loadRun(S.runId);
    route();
    if (S.api) setInterval(poll, 4000);
  } catch (e) { $('#kpis').innerHTML = `<p>Could not load the explorer's data: ${esc(e.message)}</p>`; }
}
$('#run').onchange = async ev => {
  const v = ev.target.value;
  S.follow = v === '__latest'; S.runId = S.follow ? latestId() : v; S.ens = null; S.seat = null; S.cmaAsset = null; S.scenario = null; S.compareId = null;
  $('#kpis').innerHTML = '<p class="muted">Loading…</p>';
  await loadRun(S.runId);
  render();
};
window.addEventListener('hashchange', route);
let rz, lastW = 0;
// Redraw on a width change only: a redraw changes the height, which would otherwise loop.
const ro = new ResizeObserver(ents => { const w = Math.round(ents[0].contentRect.width); if (w === lastW) return; lastW = w; clearTimeout(rz); rz = setTimeout(() => { if (['flow', 'committee', 'backtests', 'stress'].includes(S.view)) render(); }, 200); });
ro.observe(document.querySelector('main'));
boot();
}
