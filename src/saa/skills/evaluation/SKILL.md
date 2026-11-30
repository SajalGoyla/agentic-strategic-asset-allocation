# Evaluation Skill

Used by: `saa-run` (its last stage), `saa-backtest`, the dashboard's "Stress & out-of-sample"
and "Backtests" tabs, and the final report. Phase 4; not a stage of the paper's pipeline.

## What it does

Takes a finished run and asks what its portfolios did **after** the run's as-of date: the CIO's
recommendation, the IPS benchmark (60/30/10), 1/N over the 18 assets, and every candidate (the
revised version where the shortlist revised). Each is held at its weights with the CRO's
quarterly rebalancing, over 12, 36 and 60 months, or to date where the data ends sooner.

```bash
uv run saa-skill evaluate --run-id <run> --as-of <the run's date>
```

Writes `evaluation/evaluation.json` (contract `evaluation`) and `reports/evaluation.md`.

## What it reports, per portfolio and horizon

| Field | Meaning |
|---|---|
| `return_pct` | annualised, compounded |
| `volatility_pct` | annualised standard deviation of the monthly returns |
| `max_drawdown_pct` | worst peak-to-trough inside the window |
| `sharpe` | excess over the cash asset's realised returns, per unit of volatility |
| `real_return_pct` | nominal less realised CPI over the same months (Fisher-exact) |
| `forecast_return_pct`, `forecast_volatility_pct` | what the run said ex ante |
| `ips_volatility_ok`, `ips_drawdown_ok`, `ips_return_ok` | the IPS's hard limits checked on what happened; the annual ones only on windows of a year or more |
| `complete` | false when the data ended before the horizon |

## Why it is the only stage that reads past `as_of`

Every other stage filters on `available_from <= as_of`; this one calls `DataStore.asset_returns`
without `as_of`, on purpose, and only after the run is finished. Nothing it writes feeds a
decision. It carries aggregates only, never a return series (CLAUDE.md's licensed-data rule).

## Caveats

- **Proxies.** Before each ETF's inception the returns are its documented proxy
  (`docs/asset_data_map.md`), so an early-2000s window inherits their tracking error.
- **No costs.** Rebalancing is free; at quarterly frequency and these turnovers the effect is
  a few basis points a year.
- **One path.** A 12-month window is one draw. The systematic answer is the backtest across
  many dates (`saa-backtest`), not any single run's evaluation.
