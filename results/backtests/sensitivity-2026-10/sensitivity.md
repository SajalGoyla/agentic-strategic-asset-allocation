# Sensitivity of the recommendation, as of 2026-10-01

The free pipeline's later stages rerun on one set of stage 1-3 outputs with one policy setting changed in a copy of `config/` (vol floor: stages 4-6; repair limit: the CIO only). Percent.

| run | ensemble | return_pct | vol_pct | sharpe | effective_n | te_pct | equity_pct | bonds_pct | cash_like_pct | real_pct | stress_global_financial_crisis_pct | stress_inflation_shock_2022_pct | stress_equity_crash_pct | stress_stagflation_pct | repair | repair_turnover_pct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 | reweighted | 2.90 |
| vol_floor_7 | composite_score | 6.99 | 7.33 | 0.44 | 15.33 | 4.06 | 31.50 | 43.72 | 10.93 | 13.85 | -20.08 | -17.31 | -10.98 | -9.67 | none | 0.00 |
| vol_floor_9 | meta_optimization | 7.57 | 9.00 | 0.42 | 5.77 | 3.31 | 52.70 | 27.97 | 2.50 | 16.83 | -23.80 | -18.36 | -13.53 | -11.05 | none | 0.00 |
| repair_limit_10 | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 | reweighted | 2.90 |
| repair_limit_35 | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 | reweighted | 2.90 |
| no_repair_limit | composite_score | 7.24 | 8.00 | 0.43 | 15.41 | 3.70 | 36.13 | 42.43 | 6.50 | 14.94 | -23.28 | -18.14 | -12.54 | -10.56 | reweighted | 2.90 |

