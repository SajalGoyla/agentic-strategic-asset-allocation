# Regime stress test, as of 2026-10-01

The free pipeline (rule-based macro view, auto-blend CMAs, deterministic vote and CIO) run as scored, then with the latest month forced to each regime (`saa-run --no-llm --force-regime`). The forced label reaches the regime-adjusted CMAs, the covariance blend, the regime-fit scores and the CIO. Percent; stress columns are the recommendation's return in that scenario.

| run | regime | confidence | ensemble | return_pct | vol_pct | sharpe | effective_n | te_pct | equity_pct | bonds_pct | cash_like_pct | real_pct | stress_global_financial_crisis_pct | stress_inflation_shock_2022_pct | stress_equity_crash_pct | stress_stagflation_pct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| as_scored | expansion | 0.43 | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 |
| expansion | expansion | 0.75 | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 |
| late_cycle | late_cycle | 0.75 | composite_score | 7.33 | 8.00 | 0.44 | 15.15 | 3.86 | 36.47 | 38.41 | 7.79 | 17.33 | -22.72 | -17.39 | -12.43 | -9.72 |
| recession | recession | 0.75 | composite_score | 7.66 | 8.00 | 0.48 | 16.02 | 4.13 | 33.26 | 41.89 | 6.90 | 17.94 | -22.91 | -17.87 | -12.18 | -9.73 |
| recovery | recovery | 0.75 | single_method | 7.92 | 8.00 | 0.52 | 13.46 | 4.91 | 27.40 | 31.63 | 13.94 | 27.03 | -22.68 | -16.86 | -12.06 | -8.09 |

