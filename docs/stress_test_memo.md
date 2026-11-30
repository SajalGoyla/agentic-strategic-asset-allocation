# Stress-test results memo

Phase 4 deliverable (project plan, week 10): how the pipeline's recommendation behaves under
crises, alternate macro regimes and changes to its own settings. All numbers are reproducible
with the commands given; percent throughout.

## 1. Crisis replay and shocks, on the reference run (`claude3`, as of 2026-10-01)

`uv run saa-skill stress --run-id claude3 --as-of 2026-10-01` → `results/runs/claude3/reports/stress.md`.
Historical windows replay actual returns with quarterly rebalancing; shocks are the one-step
moves in `config/stress.yaml`.

| Scenario | Recommendation | 60/30/10 benchmark | 1/N | Rec. − bench. |
|---|---|---|---|---|
| 1994 bond rout | −5.7 | −5.2 | −4.7 | −0.6 |
| 1998 LTCM / Russia | −2.8 | −3.2 | −4.8 | +0.4 |
| Dot-com bust (2000-02) | −3.2 | −19.3 | −4.2 | **+16.1** |
| Global financial crisis (2007-09) | −23.5 | −30.4 | −26.5 | **+6.8** |
| Euro crisis 2011 | −4.4 | −6.0 | −7.6 | +1.6 |
| Taper tantrum 2013 | −4.6 | −1.7 | −4.8 | −2.9 |
| China / oil 2015-16 | −3.7 | −2.6 | −5.9 | −1.1 |
| Q4 2018 | −4.6 | −7.0 | −5.3 | +2.4 |
| COVID crash 2020 | −9.1 | −10.1 | −11.2 | +1.0 |
| Inflation shock 2022 | −17.9 | −17.7 | −17.4 | −0.3 |
| Equity crash (shock) | −12.5 | −17.1 | −13.8 | +4.6 |
| Stagflation (shock) | −10.5 | −15.0 | −10.0 | +4.5 |
| Rates +200bp (shock) | −12.1 | −10.9 | −10.7 | −1.2 |
| Stock-bond correlation flip (shock) | −14.9 | −17.1 | −14.0 | +2.2 |

**Reading.** The recommendation holds about 37% equity against the benchmark's 60%, so it loses
markedly less in equity-led crises: 6.8 points less in 2008, 16 in the dot-com bust. Its
weakness is duration: with intermediate and long Treasuries its largest bond holdings, it loses
slightly more when rates jump (2013, +200bp) and does not escape 2022, when stocks and bonds
fell together. Its real assets (gold, commodities, REITs, about 15%) are what help in the
stagflation shock. The 2008 replay, −23.5%, sits inside the −25% IPS limit; the benchmark's
−30.4% does not.

## 2. Alternate macro regimes (as of 2026-10-01, free pipeline)

`uv run saa-backtest regimes --name regimes-2026-10 --as-of 2026-10-01` →
`results/backtests/regimes-2026-10/regimes.md`. The latest month is forced to each regime and
the whole free pipeline rerun (regime-adjusted CMAs, covariance blend weights, regime-fit
scores and the CIO all see it).

| Regime | CIO ensemble | Return | Vol | Sharpe | Eff. N | Equity | Bonds | Cash-like | Real | GFC replay | 2022 replay |
|---|---|---|---|---|---|---|---|---|---|---|---|
| As scored (expansion, 0.43) | composite | 7.24 | 8.00 | 0.43 | 15.4 | 36 | 42 | 7 | 15 | −23.3 | −18.1 |
| Late cycle | composite | 7.33 | 8.00 | 0.44 | 15.2 | 36 | 38 | 8 | 17 | −22.7 | −17.4 |
| Recession | composite | 7.66 | 8.00 | 0.48 | 16.0 | 33 | 42 | 7 | 18 | −22.9 | −17.9 |
| Recovery | single method | 7.92 | 8.00 | 0.52 | 13.5 | 27 | 32 | 14 | 27 | −22.7 | −16.9 |

**Reading.** The allocation is robust to the regime call: equity moves within 27-36%, the
volatility floor binds in every case, and the crisis replays move by about a point. The regime
reaches the portfolio mainly through the regime-adjusted CMAs (higher expected returns after a
recession or recovery call) and through which ensemble scores best; recovery is the one regime
that tilts materially, toward real assets and cash. The free path shows the machinery's
sensitivity; how strongly an LLM judge leans on the regime is a separate question the paid runs
answer.

## 3. Sensitivity to the pipeline's own settings (as of 2026-10-01, free pipeline)

`uv run saa-backtest sensitivity --name sensitivity-2026-10 --base-run data/backtests/regimes-2026-10/regime-as_scored --as-of 2026-10-01`
→ `results/backtests/sensitivity-2026-10/sensitivity.md`.

| Variant | CIO ensemble | Return | Vol | Sharpe | Eff. N | Equity | Cash-like | GFC replay | Repair |
|---|---|---|---|---|---|---|---|---|---|
| Baseline (floor 8%, repair limit 20%) | composite | 7.24 | 8.00 | 0.43 | 15.4 | 36 | 7 | −23.3 | reweighted, 2.9% |
| Volatility floor 7% | composite | 6.99 | 7.33 | 0.44 | 15.3 | 32 | 11 | −20.1 | none |
| Volatility floor 9% | meta-optimisation | 7.57 | 9.00 | 0.42 | 5.8 | 53 | 3 | −23.8 | none |
| Repair limit 10% / 35% / none | composite | 7.24 | 8.00 | 0.43 | 15.4 | 36 | 7 | −23.3 | reweighted, 2.9% |

Covariance estimator (decisions 64-65, `claude3`'s inputs): exponential and the regime blend
change about a tenth of the holdings; recent volatility about a third; the regime-conditional
estimator half, collapsing to 4.6 effective assets.

**Reading.** The volatility floor is the setting that matters. At 8% the floor binds and the
CIO needs a small repair; lowered to 7% the blend complies as built and is slightly better in a
2008 replay; raised to 9% no averaging ensemble complies and the CIO falls back on a
concentrated meta-optimisation with 53% equity. The repair limit does not bind at this date,
because decision 61's candidates sit close to the floor. The covariance estimator matters
through the same floor: a matrix that sees less risk forces more equity to reach it.

## 4. What the stress tests found that had to be fixed

- The regime-conditional covariance stopped a 2008 run (19 recession months before mid-2008):
  regime estimators are now left off the menu when they lack months (decision 66).
- A calm-period covariance forced 56-59% repairs: the CIO now withholds ensembles whose repair
  exceeds 20% (decision 64), and the regime blend gives the agent a "macro forecasts" option
  that does not condition on calm months alone (decision 65).

## 5. The real 2008, with the paid agents

The replay in §1 applies today's weights to 2008. The paid run as of 2008-06-30
(`results/runs/claude-2008-06`, `docs/final_report.md` §5.3) asks the harder question, what the
pipeline would have held then. On the calm 2003-07 covariance the 8% volatility floor moved
27.6% of the portfolio into emerging-market equity, REITs and EM debt; the allocation realised
29% volatility and lost 18.4% over the next year (drawdown −34.5%) against the benchmark's
−12.6% (−25.0%). The floor is pro-cyclical: it adds risk exactly when measured risk is low.

## 6. Limits

The shocks are ours, sized from history and duration arithmetic, not estimated. The historical
replays apply today's weights to past returns, including pre-ETF proxies before each fund's
launch. The regime and sensitivity tests use the free pipeline; the LLM agents may respond to a
regime or a setting differently, and one paid run per variant would cost about $5.50.
