# Revisions of the shortlist

As of 2008-06-30. Shortlist: risk_parity, tail_risk_parity, hierarchical_risk_parity, maximum_diversification, inverse_volatility.

| agent | levers | turnover | vol % before → after | Sharpe before → after | eff. N before → after | IPS after |
|---|---|---|---|---|---|---|
| risk_parity | excluded usd_em_debt; shrunk 25% of the way toward equal weight | 11.4% | 5.05 → 5.42 | 0.92 → 0.76 | 14.6 → 15.4 | FAIL |
| tail_risk_parity | excluded hy_corporates; shrunk 25% of the way toward equal weight | 11.6% | 5.14 → 5.31 | 0.81 → 0.79 | 14.1 → 15.0 | FAIL |
| hierarchical_risk_parity | excluded cash, short_treasuries; capped every weight at 12%; shrunk 25% of the way toward equal weight | 16.7% | 4.40 → 4.99 | 1.08 → 0.93 | 10.8 → 14.0 | FAIL |
| maximum_diversification | excluded cash, short_treasuries; shrunk 30% of the way toward equal weight | 14.8% | 5.80 → 5.81 | 0.69 → 0.74 | 8.6 → 12.1 | FAIL |
| inverse_volatility | capped every weight at 10%; shrunk 35% of the way toward equal weight | 8.7% | 5.14 → 5.31 | 0.94 → 0.89 | 14.4 → 16.6 | FAIL |
