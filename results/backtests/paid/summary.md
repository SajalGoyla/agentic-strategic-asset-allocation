# Backtest `paid`

5 runs. Each recommendation and the 60/30/10 benchmark held at their weights after the run's as-of date, rebalanced quarterly; percent, annualised. Only complete windows are counted. Aggregates only; the runs themselves are under `results/runs/` (tracked).

## 12-month windows

- Dates: 2
- Recommendation beat the benchmark's return in 0% of windows; mean excess -4.44pp (median -4.44pp).
- Mean Sharpe 0.10 against 0.10; higher in 50% of windows.
- Mean volatility 20.9% against 16.9%; realised/forecast volatility 2.61 at the median.
- Worst drawdown -34.5% against -25.0%; shallower in 50% of windows; beyond the -25% IPS limit in 50% (benchmark 50%).

### Per date

| as_of | regime | method | rec_return_pct | bench_return_pct | excess_return_pct | rec_vol_pct | bench_vol_pct | rec_dd_pct | bench_dd_pct | rec_sharpe | bench_sharpe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2008-06-30 | recession | composite_score | -18.42 | -12.55 | -5.86 | 29.18 | 18.80 | -34.53 | -25.04 | -0.58 | -0.66 |
| 2020-01-31 | expansion | meta_optimization | 10.01 | 13.03 | -3.02 | 12.61 | 15.00 | -7.18 | -10.14 | 0.79 | 0.86 |

### Every portfolio, averaged over the windows

| portfolio | dates | mean_return_pct | mean_vol_pct | mean_sharpe | worst_dd_pct | dd_breach_share |
|---|---|---|---|---|---|---|
| market_cap_weight | 1 | 15.15 | 21.01 | 0.75 | -16.34 | 0.00 |
| black_litterman | 1 | 11.49 | 18.95 | 0.64 | -14.20 | 0.00 |
| pc_researcher | 2 | 1.67 | 12.40 | 0.63 | -16.32 | 0.00 |
| inverse_variance | 2 | 2.80 | 15.55 | 0.37 | -16.46 | 0.00 |
| maximum_diversification | 2 | 0.38 | 15.32 | 0.35 | -22.69 | 0.00 |
| max_sharpe | 2 | 3.64 | 25.29 | 0.28 | -25.15 | 0.50 |
| hierarchical_risk_parity | 2 | 0.67 | 15.61 | 0.28 | -19.78 | 0.00 |
| inverse_volatility | 2 | 0.49 | 17.34 | 0.20 | -22.08 | 0.00 |
| tail_risk_parity | 2 | 0.62 | 16.15 | 0.20 | -20.41 | 0.00 |
| risk_parity | 2 | 0.24 | 16.19 | 0.18 | -21.69 | 0.00 |
| volatility_targeting | 2 | -0.61 | 18.97 | 0.12 | -26.04 | 0.50 |
| equal_weight | 2 | -0.51 | 17.87 | 0.12 | -24.69 | 0.00 |
| equal_weight_18 | 2 | -0.51 | 17.87 | 0.12 | -24.69 | 0.00 |
| resampled_efficient_frontier | 2 | -4.58 | 24.44 | 0.11 | -35.75 | 0.50 |
| recommendation | 2 | -4.20 | 20.90 | 0.10 | -34.53 | 0.50 |
| benchmark | 2 | 0.24 | 16.90 | 0.10 | -25.04 | 0.50 |
| adversarial_diversifier | 2 | -1.55 | 15.41 | 0.02 | -25.07 | 0.50 |
| cvar_minimization | 2 | -8.22 | 22.97 | 0.01 | -40.18 | 0.50 |

## 36-month windows

- Dates: 2
- Recommendation beat the benchmark's return in 50% of windows; mean excess -0.71pp (median -0.71pp).
- Mean Sharpe 0.32 against 0.42; higher in 0% of windows.
- Mean volatility 16.3% against 13.7%; realised/forecast volatility 2.03 at the median.
- Worst drawdown -34.5% against -25.0%; shallower in 0% of windows; beyond the -25% IPS limit in 50% (benchmark 50%).

### Per date

| as_of | regime | method | rec_return_pct | bench_return_pct | excess_return_pct | rec_vol_pct | bench_vol_pct | rec_dd_pct | bench_dd_pct | rec_sharpe | bench_sharpe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2008-06-30 | recession | composite_score | 6.20 | 5.92 | 0.28 | 19.53 | 13.18 | -34.53 | -25.04 | 0.39 | 0.48 |
| 2020-01-31 | expansion | meta_optimization | 3.09 | 4.78 | -1.70 | 13.01 | 14.25 | -22.17 | -21.24 | 0.25 | 0.35 |

### Every portfolio, averaged over the windows

| portfolio | dates | mean_return_pct | mean_vol_pct | mean_sharpe | worst_dd_pct | dd_breach_share |
|---|---|---|---|---|---|---|
| max_sharpe | 2 | 6.72 | 17.36 | 0.42 | -25.15 | 0.50 |
| benchmark | 2 | 5.35 | 13.71 | 0.42 | -25.04 | 0.50 |
| market_cap_weight | 1 | 6.46 | 17.48 | 0.41 | -22.87 | 0.00 |
| maximum_diversification | 2 | 4.98 | 12.34 | 0.41 | -22.69 | 0.00 |
| adversarial_diversifier | 2 | 2.53 | 12.66 | 0.38 | -27.39 | 0.50 |
| volatility_targeting | 2 | 4.61 | 14.19 | 0.35 | -26.04 | 0.50 |
| equal_weight | 2 | 4.42 | 13.39 | 0.35 | -24.69 | 0.00 |
| equal_weight_18 | 2 | 4.42 | 13.39 | 0.35 | -24.69 | 0.00 |
| black_litterman | 1 | 4.83 | 16.84 | 0.32 | -24.22 | 0.00 |
| risk_parity | 2 | 3.99 | 12.54 | 0.32 | -21.69 | 0.00 |
| recommendation | 2 | 4.65 | 16.27 | 0.32 | -34.53 | 0.50 |
| tail_risk_parity | 2 | 3.93 | 12.47 | 0.32 | -20.64 | 0.00 |
| resampled_efficient_frontier | 2 | 4.74 | 17.43 | 0.32 | -35.75 | 0.50 |
| inverse_volatility | 2 | 3.84 | 13.21 | 0.30 | -22.08 | 0.00 |
| inverse_variance | 2 | 3.32 | 11.95 | 0.26 | -21.92 | 0.00 |
| cvar_minimization | 2 | 3.34 | 17.50 | 0.26 | -40.18 | 0.50 |
| hierarchical_risk_parity | 2 | 3.04 | 12.20 | 0.22 | -21.50 | 0.00 |
| pc_researcher | 2 | 2.79 | 9.87 | 0.19 | -16.32 | 0.00 |

