# Backtest `semiannual-free`

49 runs. Each recommendation and the 60/30/10 benchmark held at their weights after the run's as-of date, rebalanced quarterly; percent, annualised. Only complete windows are counted. Aggregates only; the runs themselves are under `data/backtests/semiannual-free/` (not tracked).

## 12-month windows

- Dates: 47
- Recommendation beat the benchmark's return in 49% of windows; mean excess -0.10pp (median -0.17pp).
- Mean Sharpe 1.16 against 1.09; higher in 53% of windows.
- Mean volatility 8.1% against 8.3%; realised/forecast volatility 0.86 at the median.
- Worst drawdown -30.1% against -25.0%; shallower in 57% of windows; beyond the -25% IPS limit in 2% (benchmark 2%).

### Per date

| as_of | regime | method | rec_return_pct | bench_return_pct | excess_return_pct | rec_vol_pct | bench_vol_pct | rec_dd_pct | bench_dd_pct | rec_sharpe | bench_sharpe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2001-06-30 | recession | composite_score | -2.24 | -7.50 | 5.25 | 6.91 | 7.98 | -5.69 | -7.97 | -0.61 | -1.21 |
| 2001-12-31 | recession | regime_conditional | -2.12 | -8.04 | 5.93 | 7.89 | 9.97 | -8.61 | -12.82 | -0.44 | -0.95 |
| 2002-06-30 | recovery | single_method | 12.01 | 7.22 | 4.79 | 9.33 | 11.69 | -4.08 | -6.80 | 1.11 | 0.53 |
| 2002-12-31 | late_cycle | single_method | 23.20 | 19.27 | 3.93 | 5.46 | 7.85 | -0.62 | -1.79 | 3.70 | 2.17 |
| 2003-06-30 | late_cycle | single_method | 11.60 | 11.57 | 0.03 | 8.31 | 5.99 | -5.98 | -3.13 | 1.26 | 1.72 |
| 2003-12-31 | expansion | meta_optimization | 14.32 | 8.37 | 5.94 | 8.12 | 5.18 | -5.87 | -3.13 | 1.56 | 1.36 |
| 2004-06-30 | expansion | composite_score | 17.93 | 7.34 | 10.59 | 5.13 | 4.72 | -1.48 | -1.79 | 2.86 | 1.11 |
| 2004-12-31 | late_cycle | regime_conditional | 8.62 | 3.85 | 4.77 | 5.32 | 5.04 | -2.35 | -2.16 | 1.04 | 0.19 |
| 2005-06-30 | late_cycle | regime_conditional | 8.64 | 3.67 | 4.97 | 5.38 | 4.57 | -2.42 | -2.16 | 0.83 | -0.05 |
| 2005-12-31 | expansion | meta_optimization | 13.73 | 10.60 | 3.13 | 4.80 | 3.92 | -1.79 | -1.87 | 1.74 | 1.41 |
| 2006-06-30 | late_cycle | regime_conditional | 12.02 | 14.42 | -2.40 | 4.79 | 4.04 | -2.26 | -1.12 | 1.36 | 2.14 |
| 2006-12-31 | late_cycle | meta_optimization | 5.38 | 6.71 | -1.33 | 6.34 | 4.99 | -3.87 | -2.39 | 0.14 | 0.41 |
| 2007-06-30 | late_cycle | regime_conditional | 4.72 | -4.11 | 8.82 | 6.66 | 7.32 | -2.96 | -7.83 | 0.25 | -0.94 |
| 2007-12-31 | late_cycle | composite_score | -12.96 | -18.37 | 5.41 | 20.92 | 13.93 | -23.60 | -21.47 | -0.64 | -1.48 |
| 2008-06-30 | recession | meta_optimization | -15.65 | -12.55 | -3.10 | 28.40 | 18.80 | -30.09 | -25.04 | -0.49 | -0.66 |
| 2008-12-31 | recession | composite_score | 15.74 | 14.50 | 1.25 | 15.89 | 15.09 | -13.47 | -12.91 | 0.98 | 0.95 |
| 2009-06-30 | recovery | composite_score | 14.32 | 13.66 | 0.66 | 8.37 | 9.71 | -3.33 | -5.60 | 1.63 | 1.36 |
| 2009-12-31 | recovery | single_method | 13.69 | 13.56 | 0.12 | 6.55 | 9.93 | -2.18 | -5.60 | 1.99 | 1.33 |
| 2010-06-30 | expansion | single_method | 14.95 | 19.56 | -4.61 | 5.69 | 7.62 | -1.44 | -1.51 | 2.48 | 2.39 |
| 2010-12-31 | late_cycle | single_method | 9.60 | 7.52 | 2.08 | 7.70 | 8.52 | -3.20 | -6.04 | 1.23 | 0.89 |
| 2011-12-31 | expansion | single_method | 10.42 | 11.90 | -1.49 | 4.94 | 5.55 | -2.12 | -2.61 | 2.04 | 2.06 |
| 2012-06-30 | expansion | single_method | 3.46 | 10.89 | -7.43 | 5.38 | 4.64 | -5.15 | -1.87 | 0.66 | 2.26 |
| 2012-12-31 | expansion | single_method | 2.58 | 16.27 | -13.68 | 6.17 | 6.29 | -5.29 | -2.35 | 0.46 | 2.45 |
| 2013-06-30 | late_cycle | single_method | 11.91 | 16.23 | -4.32 | 4.55 | 5.86 | -1.50 | -2.35 | 2.53 | 2.62 |
| 2013-12-31 | expansion | single_method | 12.66 | 11.61 | 1.05 | 5.19 | 5.36 | -2.21 | -1.31 | 2.36 | 2.11 |
| 2014-06-30 | expansion | single_method | 4.25 | 5.41 | -1.16 | 5.94 | 5.56 | -2.83 | -1.90 | 0.75 | 1.00 |
| 2014-12-31 | expansion | single_method | 0.16 | 1.27 | -1.11 | 6.36 | 7.71 | -4.36 | -4.62 | 0.07 | 0.22 |
| 2015-06-30 | late_cycle | inverse_tracking_error | 8.27 | 6.39 | 1.88 | 7.18 | 8.51 | -3.41 | -4.58 | 1.14 | 0.77 |
| 2015-12-31 | expansion | single_method | 7.98 | 8.15 | -0.17 | 5.85 | 5.76 | -3.55 | -1.97 | 1.32 | 1.37 |
| 2016-06-30 | late_cycle | single_method | 4.39 | 9.30 | -4.91 | 5.03 | 4.07 | -4.67 | -1.80 | 0.82 | 2.15 |
| 2016-12-31 | expansion | single_method | 11.85 | 14.25 | -2.40 | 2.18 | 2.40 | -0.18 | 0.00 | 4.90 | 5.27 |
| 2017-06-30 | expansion | single_method | 5.23 | 7.60 | -2.37 | 4.33 | 5.08 | -3.56 | -4.20 | 0.93 | 1.24 |
| 2017-12-31 | expansion | meta_optimization | -2.97 | -2.41 | -0.56 | 6.89 | 8.59 | -4.85 | -7.02 | -0.66 | -0.44 |
| 2018-06-30 | expansion | meta_optimization | 11.13 | 10.93 | 0.20 | 8.54 | 11.03 | -4.98 | -7.02 | 1.04 | 0.80 |
| 2018-12-31 | late_cycle | single_method | 20.54 | 22.67 | -2.13 | 5.76 | 7.17 | -1.00 | -2.84 | 2.94 | 2.62 |
| 2019-06-30 | late_cycle | single_method | 9.94 | 10.96 | -1.02 | 11.52 | 12.24 | -9.41 | -9.95 | 0.76 | 0.79 |
| 2019-12-31 | expansion | meta_optimization | 17.43 | 16.90 | 0.53 | 11.92 | 15.07 | -5.39 | -9.95 | 1.36 | 1.07 |
| 2020-06-30 | late_cycle | single_method | 17.18 | 22.01 | -4.82 | 8.85 | 9.43 | -3.82 | -4.22 | 1.85 | 2.18 |
| 2020-12-31 | late_cycle | single_method | 11.47 | 15.35 | -3.89 | 7.27 | 7.25 | -3.49 | -3.45 | 1.55 | 2.02 |
| 2021-06-30 | late_cycle | single_method | -12.56 | -10.86 | -1.70 | 11.22 | 12.29 | -17.14 | -16.71 | -1.14 | -0.88 |
| 2022-06-30 | late_cycle | composite_score | 5.25 | 10.54 | -5.29 | 15.26 | 16.16 | -11.16 | -11.36 | 0.18 | 0.48 |
| 2022-12-31 | late_cycle | regime_conditional | 11.96 | 17.44 | -5.48 | 12.36 | 12.61 | -7.60 | -7.43 | 0.58 | 0.96 |
| 2023-06-30 | late_cycle | single_method | 11.06 | 14.71 | -3.65 | 10.47 | 12.03 | -6.63 | -7.43 | 0.56 | 0.77 |
| 2023-12-31 | late_cycle | single_method | 12.06 | 14.41 | -2.35 | 8.06 | 8.57 | -3.12 | -3.68 | 0.83 | 1.03 |
| 2024-06-30 | late_cycle | single_method | 13.28 | 11.67 | 1.61 | 7.20 | 8.50 | -3.13 | -3.76 | 1.15 | 0.81 |
| 2024-12-31 | late_cycle | single_method | 16.64 | 13.97 | 2.67 | 4.72 | 6.58 | -1.40 | -3.48 | 2.45 | 1.41 |
| 2025-06-30 | late_cycle | single_method | 15.52 | 14.45 | 1.08 | 8.38 | 8.43 | -4.73 | -3.86 | 1.33 | 1.21 |

### Every portfolio, averaged over the windows

| portfolio | dates | mean_return_pct | mean_vol_pct | mean_sharpe | worst_dd_pct | dd_breach_share |
|---|---|---|---|---|---|---|
| black_litterman | 28 | 9.19 | 7.50 | 1.26 | -17.14 | 0.00 |
| recommendation | 47 | 8.69 | 8.07 | 1.16 | -30.09 | 0.02 |
| market_cap_weight | 28 | 10.84 | 10.58 | 1.15 | -17.81 | 0.00 |
| max_sharpe | 47 | 8.36 | 8.03 | 1.14 | -32.96 | 0.04 |
| maximum_diversification | 47 | 8.30 | 7.46 | 1.11 | -20.19 | 0.00 |
| benchmark | 47 | 8.79 | 8.29 | 1.09 | -25.04 | 0.02 |
| resampled_efficient_frontier | 47 | 8.07 | 8.04 | 1.08 | -31.54 | 0.04 |
| volatility_targeting | 47 | 7.42 | 7.53 | 1.03 | -26.04 | 0.02 |
| equal_weight | 47 | 7.82 | 7.75 | 1.03 | -24.69 | 0.00 |
| equal_weight_18 | 47 | 7.82 | 7.75 | 1.03 | -24.69 | 0.00 |
| risk_parity | 47 | 7.21 | 6.98 | 1.00 | -19.54 | 0.00 |
| tail_risk_parity | 47 | 7.14 | 7.00 | 0.99 | -19.43 | 0.00 |
| inverse_volatility | 47 | 7.32 | 7.33 | 0.98 | -20.59 | 0.00 |
| pc_researcher | 47 | 6.45 | 6.08 | 0.94 | -16.02 | 0.00 |
| adversarial_diversifier | 47 | 8.58 | 10.57 | 0.90 | -27.05 | 0.09 |
| inverse_variance | 47 | 6.18 | 6.42 | 0.89 | -16.77 | 0.00 |
| cvar_minimization | 47 | 6.86 | 8.89 | 0.88 | -32.15 | 0.02 |
| hierarchical_risk_parity | 47 | 6.08 | 6.41 | 0.87 | -17.20 | 0.00 |

## 36-month windows

- Dates: 43
- Recommendation beat the benchmark's return in 40% of windows; mean excess -0.44pp (median -0.99pp).
- Mean Sharpe 0.88 against 0.88; higher in 49% of windows.
- Mean volatility 8.8% against 8.8%; realised/forecast volatility 0.98 at the median.
- Worst drawdown -30.1% against -30.1%; shallower in 53% of windows; beyond the -25% IPS limit in 12% (benchmark 12%).

### Per date

| as_of | regime | method | rec_return_pct | bench_return_pct | excess_return_pct | rec_vol_pct | bench_vol_pct | rec_dd_pct | bench_dd_pct | rec_sharpe | bench_sharpe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2001-06-30 | recession | composite_score | 6.50 | 3.43 | 3.06 | 7.86 | 8.94 | -8.92 | -14.24 | 0.64 | 0.25 |
| 2001-12-31 | recession | regime_conditional | 10.57 | 5.93 | 4.64 | 7.54 | 8.30 | -8.61 | -12.82 | 1.20 | 0.58 |
| 2002-06-30 | recovery | single_method | 13.63 | 8.69 | 4.94 | 7.88 | 7.84 | -6.16 | -6.80 | 1.49 | 0.92 |
| 2002-12-31 | late_cycle | single_method | 14.32 | 10.31 | 4.01 | 6.06 | 6.23 | -4.39 | -3.13 | 1.96 | 1.33 |
| 2003-06-30 | late_cycle | single_method | 11.80 | 7.48 | 4.33 | 6.55 | 5.07 | -5.98 | -3.13 | 1.39 | 0.99 |
| 2003-12-31 | expansion | meta_optimization | 12.48 | 7.57 | 4.90 | 6.28 | 4.67 | -5.87 | -3.13 | 1.45 | 0.97 |
| 2004-06-30 | expansion | composite_score | 12.42 | 8.39 | 4.03 | 5.13 | 4.49 | -2.44 | -2.16 | 1.58 | 1.02 |
| 2004-12-31 | late_cycle | regime_conditional | 9.00 | 7.02 | 1.98 | 5.33 | 4.61 | -4.01 | -2.39 | 0.88 | 0.62 |
| 2005-06-30 | late_cycle | regime_conditional | 8.04 | 4.39 | 3.65 | 5.46 | 5.74 | -3.32 | -7.83 | 0.71 | 0.08 |
| 2005-12-31 | expansion | meta_optimization | 2.14 | -1.23 | 3.37 | 12.36 | 9.40 | -21.81 | -22.83 | -0.06 | -0.47 |
| 2006-06-30 | late_cycle | regime_conditional | 0.31 | -1.37 | 1.68 | 15.34 | 11.94 | -27.76 | -30.14 | -0.10 | -0.30 |
| 2006-12-31 | late_cycle | meta_optimization | 2.38 | -0.09 | 2.46 | 16.18 | 12.58 | -27.72 | -30.14 | 0.09 | -0.11 |
| 2007-06-30 | late_cycle | regime_conditional | 2.68 | -1.59 | 4.27 | 15.64 | 12.92 | -26.93 | -30.14 | 0.16 | -0.16 |
| 2007-12-31 | late_cycle | composite_score | 4.98 | 2.01 | 2.97 | 16.50 | 13.58 | -28.05 | -28.91 | 0.34 | 0.17 |
| 2008-06-30 | recession | meta_optimization | 5.99 | 5.92 | 0.07 | 18.04 | 13.18 | -30.09 | -25.04 | 0.40 | 0.48 |
| 2008-12-31 | recession | composite_score | 12.33 | 11.81 | 0.51 | 11.43 | 11.23 | -13.47 | -12.91 | 1.07 | 1.04 |
| 2009-06-30 | recovery | composite_score | 12.90 | 14.32 | -1.41 | 8.24 | 8.73 | -4.98 | -6.04 | 1.52 | 1.58 |
| 2009-12-31 | recovery | single_method | 11.29 | 10.96 | 0.32 | 6.10 | 7.99 | -3.04 | -6.04 | 1.79 | 1.34 |
| 2010-06-30 | expansion | single_method | 9.14 | 13.38 | -4.24 | 6.25 | 7.32 | -6.07 | -6.04 | 1.44 | 1.76 |
| 2010-12-31 | late_cycle | single_method | 6.56 | 11.84 | -5.28 | 6.39 | 6.76 | -6.03 | -6.04 | 1.03 | 1.70 |
| 2011-12-31 | expansion | single_method | 6.91 | 13.24 | -6.33 | 5.43 | 5.61 | -5.33 | -2.61 | 1.27 | 2.27 |
| 2012-06-30 | expansion | single_method | 6.39 | 10.75 | -4.36 | 5.32 | 5.36 | -5.15 | -2.35 | 1.21 | 1.96 |
| 2012-12-31 | expansion | single_method | 2.72 | 9.53 | -6.82 | 5.73 | 6.56 | -5.68 | -4.62 | 0.51 | 1.44 |
| 2013-06-30 | late_cycle | single_method | 6.39 | 9.24 | -2.84 | 5.86 | 6.70 | -5.94 | -4.62 | 1.10 | 1.37 |
| 2013-12-31 | expansion | single_method | 6.34 | 6.92 | -0.58 | 5.82 | 6.28 | -4.67 | -4.62 | 1.09 | 1.10 |
| 2014-06-30 | expansion | single_method | 6.02 | 7.02 | -1.00 | 5.80 | 6.15 | -4.60 | -4.62 | 1.03 | 1.13 |
| 2014-12-31 | expansion | single_method | 6.42 | 7.76 | -1.33 | 5.18 | 5.74 | -4.36 | -4.62 | 1.19 | 1.30 |
| 2015-06-30 | late_cycle | inverse_tracking_error | 5.90 | 7.76 | -1.86 | 5.57 | 6.01 | -4.72 | -4.58 | 0.97 | 1.19 |
| 2015-12-31 | expansion | single_method | 5.52 | 6.44 | -0.92 | 5.41 | 6.24 | -5.25 | -7.02 | 0.86 | 0.89 |
| 2016-06-30 | late_cycle | single_method | 5.92 | 9.27 | -3.35 | 5.83 | 7.19 | -4.67 | -7.02 | 0.82 | 1.11 |
| 2016-12-31 | expansion | single_method | 9.49 | 11.00 | -1.52 | 5.78 | 7.00 | -5.47 | -7.02 | 1.35 | 1.32 |
| 2017-06-30 | expansion | single_method | 8.83 | 9.82 | -0.99 | 7.98 | 9.68 | -7.91 | -9.95 | 0.91 | 0.85 |
| 2017-12-31 | expansion | meta_optimization | 11.40 | 11.86 | -0.45 | 8.88 | 10.92 | -5.57 | -9.95 | 1.10 | 0.95 |
| 2018-06-30 | expansion | meta_optimization | 13.49 | 14.52 | -1.02 | 8.88 | 10.72 | -5.90 | -9.95 | 1.34 | 1.21 |
| 2018-12-31 | late_cycle | single_method | 14.95 | 18.27 | -3.32 | 9.03 | 10.23 | -8.93 | -9.95 | 1.50 | 1.61 |
| 2019-06-30 | late_cycle | single_method | 3.92 | 6.46 | -2.54 | 10.78 | 11.71 | -16.78 | -16.71 | 0.37 | 0.55 |
| 2019-12-31 | expansion | meta_optimization | 1.30 | 3.80 | -2.50 | 13.02 | 14.10 | -24.23 | -21.11 | 0.12 | 0.29 |
| 2020-06-30 | late_cycle | single_method | 3.00 | 6.33 | -3.33 | 12.54 | 13.12 | -22.61 | -21.11 | 0.20 | 0.44 |
| 2020-12-31 | late_cycle | single_method | 0.94 | 3.96 | -3.02 | 13.25 | 13.33 | -22.67 | -21.11 | -0.02 | 0.20 |
| 2021-06-30 | late_cycle | single_method | 0.44 | 4.17 | -3.73 | 13.34 | 13.63 | -22.50 | -21.11 | -0.12 | 0.15 |
| 2022-06-30 | late_cycle | composite_score | 8.85 | 12.29 | -3.44 | 11.82 | 12.27 | -11.16 | -11.36 | 0.41 | 0.65 |
| 2022-12-31 | late_cycle | regime_conditional | 12.21 | 15.26 | -3.05 | 8.68 | 9.32 | -7.60 | -7.43 | 0.84 | 1.08 |
| 2023-06-30 | late_cycle | single_method | 12.80 | 13.60 | -0.80 | 8.21 | 9.52 | -6.63 | -7.43 | 0.97 | 0.92 |

### Every portfolio, averaged over the windows

| portfolio | dates | mean_return_pct | mean_vol_pct | mean_sharpe | worst_dd_pct | dd_breach_share |
|---|---|---|---|---|---|---|
| max_sharpe | 43 | 7.53 | 8.66 | 0.89 | -32.96 | 0.09 |
| black_litterman | 24 | 7.25 | 8.14 | 0.88 | -22.67 | 0.00 |
| recommendation | 43 | 7.67 | 8.81 | 0.88 | -30.09 | 0.12 |
| maximum_diversification | 43 | 7.63 | 8.05 | 0.88 | -21.60 | 0.00 |
| benchmark | 43 | 8.10 | 8.81 | 0.88 | -30.14 | 0.12 |
| resampled_efficient_frontier | 43 | 7.24 | 8.86 | 0.82 | -31.54 | 0.12 |
| risk_parity | 43 | 6.42 | 7.62 | 0.78 | -21.59 | 0.00 |
| equal_weight_18 | 43 | 6.91 | 8.43 | 0.77 | -26.87 | 0.09 |
| equal_weight | 43 | 6.91 | 8.43 | 0.77 | -26.87 | 0.09 |
| volatility_targeting | 43 | 6.69 | 8.27 | 0.77 | -28.31 | 0.12 |
| tail_risk_parity | 43 | 6.31 | 7.65 | 0.76 | -21.38 | 0.00 |
| market_cap_weight | 24 | 9.15 | 11.31 | 0.76 | -22.79 | 0.00 |
| inverse_volatility | 43 | 6.46 | 8.02 | 0.76 | -22.96 | 0.00 |
| pc_researcher | 43 | 5.71 | 6.72 | 0.73 | -24.98 | 0.00 |
| cvar_minimization | 43 | 6.48 | 9.80 | 0.71 | -38.50 | 0.19 |
| inverse_variance | 43 | 5.45 | 7.04 | 0.69 | -21.90 | 0.00 |
| hierarchical_risk_parity | 43 | 5.38 | 7.04 | 0.68 | -21.54 | 0.00 |
| adversarial_diversifier | 43 | 8.02 | 11.84 | 0.67 | -30.63 | 0.30 |

