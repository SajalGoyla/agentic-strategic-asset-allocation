# Revisions of the shortlist

As of 2026-12-03. Shortlist: cvar_minimization, inverse_volatility, risk_parity, black_litterman, tail_risk_parity.

| agent | levers | turnover | vol % before → after | Sharpe before → after | eff. N before → after | IPS after |
|---|---|---|---|---|---|---|
| cvar_minimization | no change | 0.0% | 8.00 → 8.00 | 0.34 → 0.34 | 2.7 → 2.7 | pass |
| inverse_volatility | no change | 0.0% | 8.02 → 8.02 | 0.38 → 0.38 | 14.8 → 14.8 | pass |
| risk_parity | shrunk 35% of the way toward equal weight | 8.4% | 7.56 → 7.80 | 0.38 → 0.39 | 14.3 → 16.5 | FAIL |
| black_litterman | capped every weight at 36%; shrunk 15% of the way toward equal weight | 9.6% | 8.00 → 8.11 | 0.41 → 0.41 | 5.4 → 8.1 | pass |
| tail_risk_parity | shrunk 25% of the way toward equal weight | 6.1% | 7.66 → 7.81 | 0.38 → 0.38 | 14.4 → 16.1 | FAIL |
