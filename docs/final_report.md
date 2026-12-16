# The Self-Driving Portfolio, replicated: final report

Sajal Goyal and Shambhawi Bhure · Columbia Business School research project, advised by
Prof. Paul Glasserman · November 2026

## 1. Summary

We built and validated a working replication of Ang, Azimbayev & Kim (2026), *The
Self-Driving Portfolio*: a pipeline of LLM agents that reads the macro regime, forecasts 18
asset classes, chooses a risk model, proposes 15 portfolios, has them risk-reported,
peer-reviewed, voted on and revised, and ends with a CIO agent's IPS-compliant allocation and
board memo. Everything runs from one command (`saa-run`), on public data (licensed WRDS data
optional), for about $5.50 a run on Claude Opus/Sonnet 5.5, or free with rule-based stand-ins
for every LLM judgment.

- **Phase 3 result** (`claude3`, as of 2026-10-01): 6.74% expected return at 8.00% volatility,
  Sharpe 0.39, 14.8 effective assets, backtest drawdown −23.3%, fully IPS-compliant, against
  the paper's 6.87% / 7.54% / 0.43 / 11.2 / −25.6%. The 60/30/10 benchmark on the same
  assumptions: 6.65% / 9.37% / 0.32, with a −29.8% drawdown that breaches the IPS.
- **Out of sample** (§5): across 49 semiannual dates 2001-2025, the free pipeline
  (rule-based stand-ins for every LLM judgment) matched the benchmark rather than beating it:
  over the following 12 months it earned 8.69% a year against 8.79% (better in 49% of windows),
  with lower volatility (8.1% against 8.3%) and a slightly higher Sharpe ratio (1.16 against
  1.09). Its recommendation beat the benchmark when it blended methods (+0.7 to +3.0pp) and
  lagged when the deterministic CIO picked a single method (−1.7pp, 27 of 47 dates). On 2 of
  49 dates (mid-2011, end-2021) no allocation met the IPS, because record-low yields put the
  CMAs below the CPI + 3% floor, and the CIO escalated instead of recommending, as the IPS
  requires.
- **Paid runs at historical dates** (§5.3, $20.8 for four): the LLM CMA judges sit about
  0.4pp below the rule-based blend at every date, enough to make the IPS infeasible in January
  2022 (the CIO escalated); in mid-2008 the volatility floor, measured on calm data, pushed the
  portfolio into growth assets and it lost 18.4% against the benchmark's 12.6%; a repeat of the
  reference run reproduced it within 3.4% of holdings.
- **Stress** (§6, `docs/stress_test_memo.md`): the recommendation loses 6.8 points less than the
  benchmark in a 2008 replay and 16 points less in the dot-com bust; its weakness is duration
  (2013, a 200bp rate shock, 2022). The allocation is robust to the macro regime call; the IPS
  volatility floor is the setting that shapes it most.

## 2. What we built

### 2.1 The pipeline (paper §3)

| Stage | Agents (LLM) | Skills (deterministic) | Output |
|---|---|---|---|
| 1. Macro | macro agent (Opus) | four-dimension scoring of 62 FRED series | regime, confidence, recession probability |
| 2. Asset classes | CMA judge per asset (Opus), with 18 asset description files | historical analysis, 7 CMA methods + auto-blend, signals, scenarios, 13-section case | `cma.json` per asset |
| 3. Covariance | covariance agent (Sonnet) | 5 estimators and their out-of-sample record | `covariance.json` |
| 4. Construction | 13 PC agents, the PC researcher, the adversarial diversifier (Sonnet/Opus) | 16 optimisers | 15 candidate portfolios |
| 5. Review | CRO (Sonnet), peer reviewers ×30, voters ×15, revision of the top 5 (Opus) | risk metrics, review pairing, six-dimension score, Borda tally | reports, ballots, revisions |
| 6. CIO | CIO agent (Opus) | 8 ensemble techniques, IPS repair | allocation, board memo |
| Phase 4 | – | evaluation, stress | `evaluation.json`, `stress.json` |

Every output is a validated contract (`docs/contracts.md`, 24 JSON schemas): a machine-written
header (data versions, model calls and their cost, IPS version) and a body in which an LLM only
ever fills a nested judgment model. Arithmetic is in scripts; judgment is in the model (paper
§3.2; decision 8).

### 2.2 Where we differ from the paper, and why

| Topic | Paper | Ours | Reason |
|---|---|---|---|
| PC roster | 20 + researcher | 15 (13 + researcher + adversary) | Budget; decision recorded with the faculty |
| Data | Bloomberg indices from 1990 | ETFs spliced with public proxies from 1993-06; optional CRSP | Public data only (§5 of the plan) |
| IPS | 8-12% band; drawdown −25%; TE ≤ 6% vs 60/40 | The same, **hard on both sides**, no leverage, no shorting, benchmark 60/30/10 | Faculty rulings, 2026-09-25 |
| Covariance | "historical data and macro forecasts", unspecified | Agent choosing among 5 validated estimators | Faculty question, 2026-11-10 (decisions 63-65) |
| Risk-only methods | not discussed | built without cash-like assets | Faculty's option 2 (decision 61) |
| Meeting the volatility floor | the paper reports 7.54% | the CIO reweights candidates, at most 20% of the portfolio moved | Hard floor without leverage (decisions 62, 64) |
| Black-Litterman Ω | not specified | Idzorek (2005) from the CMA judge's confidence; He-Litterman at medium | Industry standard (decision 73) |
| CIO prose | trusted | every figure checked against its evidence, sent back once if invented | Hallucination screen (decision 72) |
| Orchestration | not specified (plan: LangGraph/AutoGen) | plain Python `saa-run` over file contracts | A checkpointed DAG needs no agent framework (decision 74) |

## 3. Phase 3 results: three paid runs (as of 2026-10-01)

| | `claude1` | `claude2` | `claude3` | 60/30/10 | Paper §4.4 |
|---|---|---|---|---|---|
| CIO's ensemble | meta-optimisation | composite score | regime-conditional | – | inverse TE |
| Expected return | 7.26% | 6.94% | 6.74% | 6.65% | 6.87% |
| Volatility | 8.00% | 8.00% | 8.00% | 9.37% | 7.54% |
| Sharpe | 0.43 | 0.39 | 0.39 | 0.32 | 0.43 |
| Effective assets | 9.9 | 14.5 | 14.8 | – | 11.2 |
| Backtest max drawdown | −23.1% | −23.2% | −23.3% | −29.8% | −25.6% |
| Cash + short Treasuries | 5.7% | 18.4% | 5.1% | – | 15.4% |
| Moved to meet the IPS | none | 13.5% | 6.1% | – | – |
| Cost | $5.08 | $3.68 (stages 4-6) | $5.49 | – | – |

`claude3`'s allocation: intermediate Treasuries 15.1%, US large cap 13.9%, long Treasuries
9.1%, US value 8.8%, gold 6.7%, IG corporates 5.1%, and twelve positions of 0.8-4.3%: 37%
equity, 48% bonds, 15% real assets, 1% cash. The macro call was expansion at low confidence
(0.35), which the memo flags (the IPS's escalation rule).

## 4. Methodological findings that changed the pipeline

1. **Risk-only methods were cash funds** (decision 61). With cash at 0.6% volatility and no
   weight limits, risk parity, HRP, inverse variance and maximum diversification held 63-98% in
   cash and short Treasuries. Removing cash alone moved the weight into short Treasuries
   (41-81%); removing both gives bond-heavy balanced portfolios at 6.8-8.0% volatility.
2. **Meeting a hard floor without leverage needs a repair**, and how it is done matters
   (decisions 62, 64). Averaging candidates lowers volatility; the CIO now shifts weight between
   candidate methods, priced by the peer vote, and never accepts a repair moving more than 20%.
3. **The covariance estimate matters through the floor** (decisions 63-65). Validated against
   realised outcomes 1999-2024, no estimator dominates (errors 0.346-0.385); a calm-month
   regime-conditional matrix concentrates the portfolio, the regime-probability blend does not.
4. **Autocorrelation-adjusted annualisation was rejected**: it made diversified forecasts
   worse, and cash's one-year surprise given the starting yield is only 1.2%.

## 5. Out-of-sample evidence

### 5.1 The free pipeline at 49 dates (`results/backtests/semiannual-free/summary.md`)

`uv run saa-backtest run --name semiannual-free --start 2001-06-30 --end 2025-06-30 --every 6`
ran the whole pipeline with rule-based stand-ins for every LLM judgment (rule-based macro call,
auto-blend CMAs, deterministic vote, revision and CIO choice) at every June and December
month-end, then held each recommendation and the 60/30/10 benchmark, rebalanced quarterly, over
what actually happened next. Everything each run used was available on its as-of date, except
the macro revisions noted in §7. 47 runs produced a recommendation; the other 2 are §5.2.

| Window | Dates | Rec. return | Bench. return | Beat bench. | Rec. vol | Bench. vol | Rec. Sharpe | Bench. Sharpe | Worst DD rec. / bench. |
|---|---|---|---|---|---|---|---|---|---|
| 12 months | 47 | 8.69% | 8.79% | 49% | 8.1% | 8.3% | 1.16 | 1.09 | −30.1% / −25.0% |
| 36 months | 43 | 7.67% | 8.10% | 40% | 8.8% | 8.8% | 0.88 | 0.88 | −30.1% / −30.1% |

**The free pipeline is a benchmark-like portfolio, not an alpha engine.** Over a year it earns
about what 60/30/10 earns with slightly less risk; over three years it trails by 0.4pp a year at
the same risk. Its realised volatility came in at 0.86 of its forecast over a year (the
covariance estimate runs high, as decision 63 measured) and 0.98 over three.

**What explains the difference between dates:**

| Split (12-month windows) | Dates | Mean excess return |
|---|---|---|
| CIO blended methods (composite, regime-conditional, meta-optimisation, inverse TE) | 20 | +0.7 to +3.0pp |
| CIO picked a single method | 27 | −1.7pp |
| After a recession or recovery call | 7 | +1.9 to +2.3pp |
| After an expansion call | 16 | −0.9pp |
| After a late-cycle call | 24 | −0.3pp |

Blending across construction methods beat picking one, which is the paper's case for an
ensemble CIO (§3.6); the deterministic CIO's choice rule (best six-dimension score) often
favoured a single method, which the LLM CIO in the paid runs avoided, citing breadth. The
pipeline holds less equity than the benchmark, so it lags in expansions and leads after
downturns. We report this and did not tune the rule on these dates: changing it now would fit
the test set.

**Crisis dates.** As of 2007-06 the recommendation beat the benchmark by 8.8pp over the next
year; as of 2007-12, by 5.4pp; as of 2008-06 it lost 3.1pp more (−15.7% against −12.6%, a
CVaR- and max-Sharpe-heavy meta-optimisation with a −30.1% drawdown, the one 12-month IPS breach
of the 47). Over three years from 2008-06 the two finished level.

**Method league** (12 months; every candidate held the same way): Black-Litterman had the
highest mean Sharpe (1.26, at the 28 dates with ETF market values), then the recommendation
(1.16), market-cap weight (1.15), max Sharpe (1.14) and maximum diversification (1.11), all
above the benchmark (1.09); HRP, inverse variance and CVaR minimisation were lowest (0.88-0.89).
Over three years the top five are within 0.01 of each other (0.88-0.89).

### 5.2 When the IPS cannot be met

As of 2011-06-30 and 2021-12-31, 13 of 15 candidates failed the CPI + 3% real-return floor:
yields were near record lows, so the yield-based CMAs sat below the roughly 5% nominal hurdle,
and with the volatility floor and the drawdown limit no blend of candidates met every limit. The
CIO raised the IPS's `hard_violation_unresolved` escalation rather than recommend a breaching
portfolio. That is the designed behaviour, and it is a finding about the IPS: a hard real-return
floor is infeasible for a diversified portfolio when real yields are near zero. A committee
would have to relax a limit or accept a breach; the pipeline hands that decision back to people.

### 5.3 The paid runs at historical dates

Four paid runs on 2026-11-29 (`results/runs/claude-2008-06`, `claude-2020-01`, `claude-2022-01`,
`claude4`), $20.8 in all; `results/backtests/paid/summary.md` aggregates them. Each is set
beside the free pipeline at the same date (2008 from the free backtest; 2020 and 2022 rerun
free for this comparison). Realised returns over the next 12 months, percent:

| as of | macro call (confidence) | paid CIO | paid | free | 60/30/10 | cost |
|---|---|---|---|---|---|---|
| 2008-06-30 | recession (0.50) | composite score, 27.6% repaired | −18.4 (DD −34.5) | −15.7 | −12.6 (DD −25.0) | $4.72 |
| 2020-01-31 | expansion (0.50) | meta-optimisation, no repair | 10.0 (DD −7.2) | 10.8 | 13.0 (DD −10.1) | $5.46 |
| 2022-01-31 | late cycle (0.50) | escalated: no compliant ensemble | – | −10.1 | −9.0 | $5.15 |
| 2026-10-01 (`claude4`) | expansion (0.35) | regime-conditional, 5% repaired | not yet observable | – | – | $5.50 |

What the paid runs show:

- **The LLM judges are consistently more conservative than the rule.** At every date the 18 CMA
  judges set expected returns below the confidence-weighted auto-blend, by 0.39-0.45pp on
  average (range −1.95 to +0.61pp). In January 2022 that decided the outcome: the real-return
  floor was 4.9% nominal (expected inflation 1.86% + 3%), the free pipeline's best compliant
  candidate cleared it at 4.97%, and on the judges' lower CMAs none that also met the
  volatility and tracking limits did. The CIO escalated, as the IPS requires (§5.2).
- **The volatility floor is pro-cyclical, and 2008 is the cost.** The covariance agent chose
  the recent-volatility estimator on its record (error 0.19 against 0.27-0.29), and said in its
  rationale that it would understate a volatility spike. On the calm 2003-07 data, every
  averaging ensemble sat near 5% volatility; reaching the 8% floor moved 27.6% of the
  portfolio into emerging-market equity, REITs and EM debt (all ensembles needed more than the
  20% limit, so all were offered, decision 64). The result held 48% equity plus 11% REITs at a
  forecast 8% volatility, realised 29%, and lost 18.4% in the next year against the
  benchmark's 12.6%. The free pipeline made the same mistake for the same reason (−15.7%). The
  memo disclosed the repair and named those positions as the risk to monitor.
- **The repair limit works when there is an alternative.** In 2020 the six averaging ensembles
  needed 23-39% repairs and were withheld; the CIO chose the meta-optimisation, which needed
  none. It lagged the benchmark's rebound (10.0% against 13.0%) with a shallower COVID
  drawdown (−7.2% against −10.1%).
- **Run-to-run variation is small at the reference date.** `claude4` repeats `claude3`'s inputs
  two months later and reproduces it: the same ensemble (regime-conditional), 6.77% against
  6.74% expected return, 8.00% volatility, 14.9 against 14.8 effective assets, 37% equity in
  both, and 3.4% of the portfolio different.
- **LLM look-ahead** (§7) makes the 2008, 2020 and 2022 runs illustrations rather than clean
  tests: the model knows what followed. Their value is in how the pipeline reasons and where its
  rules bind, which is the same with or without hindsight.

## 6. Stress tests

See `docs/stress_test_memo.md`: crisis replays and shocks on `claude3`, the four forced macro
regimes, and the sensitivity to the volatility floor, the repair limit and the covariance
estimator.

## 7. Limitations

- **LLM look-ahead.** A model trained on data through 2025 has read about 2008, 2020 and 2022,
  so paid runs at those dates are not clean out-of-sample tests (paper §5.1). The free backtest
  is, apart from the next point.
- **Macro vintages.** 8 of the 62 FRED series carry real-time vintages; the rest use the
  latest revision, so a past regime call sees some revisions it could not have seen.
- **Proxies.** Before each ETF's launch, returns are documented proxies with 0.3-7%
  tracking error (`docs/asset_data_map.md`); commodities is the weakest (S&P GSCI).
- **Run-to-run variation.** Two early runs on the same inputs chose different ensembles
  (claude1, claude2) with similar risk profiles. Variation is accepted when each run is
  compliant, reasoned and grounded (decision 72): the CIO's prose is checked figure by figure
  against its evidence, and `claude3`, `claude4` and a CIO rerun chose the same ensemble with
  3.4% of holdings different (`results/backtests/repeat-2026-10/compare.md`).
- **Costs and taxes** are ignored; quarterly rebalancing at these turnovers costs a few basis
  points a year.
- **Proposed thresholds.** About a dozen scoring and voting thresholds are ours and tagged
  `[proposed]` in `config/`; the sensitivity tests cover the two that shape the result most.

## 8. How to validate

Each step lists the command and what to expect. No step needs an API key except 7.

1. **Install.** `uv sync` (Python ≥ 3.11; versions locked in `uv.lock`).
2. **Data.** `uv run saa-data ingest`, then `uv run saa-data validate`: expect all checks to
   pass with one warning (USD EM debt history starts 1993-06). Without WRDS credentials the
   licensed links fall back to public proxies and the counts differ slightly.
3. **Unit and integration tests.** `uv run pytest -n 8 --dist loadfile`: expect every test to
   pass (about 5 minutes). LLM calls are faked; nothing touches the network.
4. **One free run end to end.** `uv run saa-run --as-of 2026-10-01 --run-id check --run-dir
   data/check --no-llm` (about 2 minutes): every stage `ok`, `cma-validate` possibly
   `warning`. Read `data/check/reports/board_memo.md`, `stress.md` and the run's
   `cio_ensembles.md`. Expect an IPS-compliant allocation at 8.00% volatility.
5. **A historical run.** The same with `--as-of 2008-06-30 --run-dir data/check-2008`: the
   evaluation report shows what the recommendation did through the crisis.
6. **The backtest.** `uv run saa-backtest run --name check --start 2016-06-30 --end
   2022-06-30 --every 12` (about 10 minutes): its per-date rows should match the same dates in
   `results/backtests/semiannual-free/summary.md`: the free pipeline is deterministic (seeded by
   run id), so on the same data versions the rows repeat exactly; a fresh ingest that revised
   history moves them slightly.
7. **A paid run.** `uv run saa-agent llm-check`, then `uv run saa-run --as-of 2026-10-01
   --run-id claude5 --cap-usd 8` (about $5.50, 15-25 minutes). Compare with `claude3`: expect
   the same order of magnitude everywhere, not identical choices (§7).
8. **The dashboard.** `uv run saa-showcase`; it opens on the newest run and every section
   renders (`tests/test_showcase.py` checks the page, its engine against a tracked run's own
   vote and statistics, and the reference lists).
9. **Provenance.** Any tracked run's headers list the dataset versions used
   (`header.provenance`) and every model call with its cost (`header.model_calls`);
   `DataStore(run_ids=...)` reloads those exact versions.

## 9. Technical appendix

- **Presentation**: the 13-slide deck for the adviser, https://claude.ai/artifact/3u5rshFcMe1rt3bZU9P6Ni (source:
  `docs/presentation/professor-deck/`, decision 75); `docs/demo_script.md` for the live demo.
- **Dashboard**: `uv run saa-showcase`, the interactive view of the architecture, the policy
  and every run, live over `results/` (decisions 78 and 80). It is the only demonstration
  surface: the Streamlit dashboard, the Explorer and the Agent Studio were removed on
  2026-12-16.

- **Commands**: `CLAUDE.md` (every stage), `README.md` (quickstart, backtests).
- **Architecture**: `DESIGN.md`; decisions with their evidence: `docs/decisions.md` (80
  entries); IPS: `docs/ips.md`; contracts: `docs/contracts.md`, `schemas/`.
- **Code**: `src/saa/` (agents, skills, contracts, data, orchestration, backtest, viz);
  tests: `tests/` (all offline).
- **Runs**: `results/runs/` (tracked: claude1-4 and the three historical paid runs);
  `results/backtests/` (tracked aggregates); `data/backtests/` (throwaway runs, git-ignored).
- **Spend**: about $38-40 of the $210-290 budget: $17-19 across Phase 3 and earlier
  development calls, $20.8 for the four Phase 4 paid runs; each run's own spend is in its
  headers.
