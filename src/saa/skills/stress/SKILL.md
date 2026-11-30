# Stress Skill

Used by: `saa-run` (after the CIO), the dashboard, the stress-test memo
(`docs/stress_test_memo.md`). Phase 4 of the project plan: "stress scenarios (alternate macro
regimes, sensitivity checks)".

## What it does

Applies the scenarios in `config/stress.yaml` to a run's portfolios -- the recommendation, the
60/30/10 benchmark, 1/N and every candidate:

```bash
uv run saa-skill stress --run-id <run> --as-of <the run's date>
```

Writes `evaluation/stress.json` (contract `stress`) and `reports/stress.md`.

| Kind | How | Scenarios |
|---|---|---|
| Historical | Replays the actual monthly returns of the 18 assets over the window, rebalanced quarterly; reports the cumulative return and the worst drawdown inside the window | 1994 bond rout, 1998 LTCM/Russia, dot-com bust, GFC, 2011 euro crisis, 2013 taper tantrum, 2015-16 China/oil, Q4 2018, COVID crash, 2022 inflation shock |
| Hypothetical | One-step percent move per asset class | equity crash, stagflation, +200bp rates, stock-bond correlation flip |

A historical window after the run's as-of date is a what-if applied to the weights, not a
forecast. The hypothetical shocks are ours ([proposed] in the config); the rate shock follows
duration arithmetic (a bond loses about duration x the change in its yield).

## The other two stress tests, and where they live

- **Alternate macro regimes**: `saa-run --no-llm --force-regime <regime>` reruns the whole free
  pipeline as if the macro call were that regime; the regime-adjusted CMAs, the covariance
  blend, the regime-fit scores and the CIO all see it (the run's `regime_history.json` carries
  the forced label to every stage).
- **Sensitivity**: the covariance estimator (decisions 64-65), the volatility floor and the
  repair limit, measured in `docs/stress_test_memo.md`.
