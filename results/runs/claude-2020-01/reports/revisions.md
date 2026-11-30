# Revisions of the shortlist

As of 2020-01-31. Shortlist: cvar_minimization, resampled_efficient_frontier, risk_parity, tail_risk_parity, volatility_targeting.

| agent | levers | turnover | vol % before → after | Sharpe before → after | eff. N before → after | IPS after |
|---|---|---|---|---|---|---|
| cvar_minimization | capped every weight at 30% | 18.0% | 8.00 → 8.23 | 0.46 → 0.47 | 3.8 → 4.9 | pass |
| resampled_efficient_frontier | no change | 0.0% | 8.00 → 8.00 | 0.45 → 0.45 | 14.7 → 14.7 | pass |
| risk_parity | capped every weight at 12%; shrunk 35% of the way toward equal weight | 9.6% | 6.76 → 7.15 | 0.36 → 0.38 | 14.0 → 16.5 | FAIL |
| tail_risk_parity | shrunk 30% of the way toward equal weight | 8.0% | 6.84 → 7.10 | 0.36 → 0.37 | 14.1 → 16.2 | FAIL |
| volatility_targeting | no change | 0.0% | 8.36 → 8.36 | 0.39 → 0.39 | 17.0 → 17.0 | pass |
