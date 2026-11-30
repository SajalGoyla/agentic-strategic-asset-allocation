# Revisions of the shortlist

As of 2022-01-31. Shortlist: cvar_minimization, resampled_efficient_frontier, risk_parity, max_sharpe, black_litterman.

| agent | levers | turnover | vol % before → after | Sharpe before → after | eff. N before → after | IPS after |
|---|---|---|---|---|---|---|
| cvar_minimization | shrunk 25% of the way toward equal weight | 18.8% | 8.00 → 7.72 | 0.34 → 0.35 | 3.3 → 7.2 | FAIL |
| resampled_efficient_frontier | no change | 0.0% | 8.00 → 8.00 | 0.38 → 0.38 | 14.2 → 14.2 | FAIL |
| risk_parity | capped every weight at 12%; shrunk 50% of the way toward equal weight | 13.2% | 6.82 → 7.38 | 0.29 → 0.31 | 13.8 → 16.9 | FAIL |
| max_sharpe | capped every weight at 50% | 6.1% | 8.89 → 8.28 | 0.44 → 0.44 | 3.3 → 3.6 | FAIL |
| black_litterman | capped every weight at 25%; shrunk 8% of the way toward equal weight | 5.5% | 10.15 → 9.81 | 0.39 → 0.39 | 6.7 → 8.4 | pass |
