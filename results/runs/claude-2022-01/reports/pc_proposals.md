# Portfolio Construction Proposals

As of 2022-01-31, regime **late_cycle**

| agent | category | return % | vol % | Sharpe | eff. N | TE % | IPS |
|---|---|---|---|---|---|---|---|
| equal_weight | heuristic | 3.71 | 8.12 | 0.32 | 18.0 | 4.43 | FAIL |
| inverse_volatility | heuristic | 3.34 | 7.46 | 0.30 | 14.6 | 4.68 | FAIL |
| inverse_variance | heuristic | 2.71 | 6.23 | 0.25 | 11.3 | 5.69 | FAIL |
| market_cap_weight | heuristic | 5.18 | 11.94 | 0.34 | 8.0 | 4.22 | pass |
| volatility_targeting | heuristic | 3.86 | 8.59 | 0.32 | 17.0 | 4.49 | FAIL |
| max_sharpe | return_optimized | 5.08 | 8.89 | 0.44 | 3.3 | 4.14 | pass |
| black_litterman | return_optimized | 5.10 | 10.15 | 0.39 | 6.7 | 2.84 | pass |
| resampled_efficient_frontier | return_optimized | 4.15 | 8.00 | 0.38 | 14.2 | 4.33 | FAIL |
| risk_parity | risk_structured | 3.14 | 6.82 | 0.29 | 13.8 | 5.27 | FAIL |
| hierarchical_risk_parity | risk_structured | 2.48 | 6.04 | 0.22 | 10.4 | 6.41 | FAIL |
| maximum_diversification | risk_structured | 3.21 | 7.06 | 0.29 | 6.5 | 6.68 | FAIL |
| cvar_minimization | non_traditional | 3.82 | 8.00 | 0.34 | 3.3 | 4.84 | FAIL |
| tail_risk_parity | non_traditional | 3.14 | 6.95 | 0.29 | 14.0 | 5.16 | FAIL |
| pc_researcher | pc_researcher | 3.88 | 8.24 | 0.33 | 17.8 | 4.20 | FAIL |
| adversarial_diversifier | non_traditional | 7.30 | 18.50 | 0.33 | 1.9 | 12.81 | FAIL |

## Weights

| asset | equal_weight | inverse_volatility | inverse_variance | market_cap_weight | volatility_targeting | max_sharpe | black_litterman | resampled_efficient_frontier | risk_parity | hierarchical_risk_parity | maximum_diversification | cvar_minimization | tail_risk_parity | pc_researcher | adversarial_diversifier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 5.6% | 5.1% | 3.5% | 44.8% | 5.9% | 0.0% | 29.5% | 1.5% | 4.2% | 2.2% | 0.0% | 42.0% | 4.2% | 5.9% | 0.0% |
| us_small_cap | 5.6% | 3.9% | 2.0% | 6.8% | 5.9% | 0.0% | 3.4% | 4.2% | 3.5% | 1.3% | 10.9% | 0.0% | 3.3% | 5.6% | 0.0% |
| us_value | 5.6% | 5.0% | 3.4% | 5.9% | 5.9% | 56.1% | 19.1% | 13.7% | 4.2% | 2.1% | 5.0% | 0.0% | 4.1% | 7.3% | 37.4% |
| us_growth | 5.6% | 4.5% | 2.7% | 7.8% | 5.9% | 0.0% | 7.8% | 7.3% | 4.0% | 1.7% | 6.9% | 0.0% | 4.0% | 6.1% | 0.0% |
| intl_developed | 5.6% | 4.6% | 2.9% | 5.6% | 5.9% | 0.0% | 0.0% | 2.8% | 3.6% | 1.8% | 0.0% | 0.0% | 3.7% | 5.0% | 0.0% |
| emerging_markets | 5.6% | 3.3% | 1.4% | 2.9% | 5.9% | 0.0% | 0.1% | 4.2% | 2.7% | 0.9% | 0.0% | 0.0% | 2.8% | 5.6% | 62.6% |
| short_treasuries | 5.6% | 0.0% | 0.0% | 2.0% | 5.9% | 0.0% | 0.0% | 4.5% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 5.6% | 0.0% |
| intermediate_treasuries | 5.6% | 12.1% | 19.5% | 1.7% | 5.9% | 15.0% | 0.3% | 6.6% | 18.5% | 19.3% | 22.7% | 4.8% | 15.4% | 5.9% | 0.0% |
| long_treasuries | 5.6% | 6.3% | 5.3% | 1.9% | 5.9% | 20.9% | 20.6% | 14.0% | 10.6% | 5.2% | 28.1% | 41.5% | 8.2% | 6.3% | 0.0% |
| ig_corporates | 5.6% | 11.4% | 17.5% | 3.9% | 5.9% | 0.0% | 0.0% | 3.4% | 9.2% | 21.6% | 0.0% | 0.0% | 11.5% | 5.5% | 0.0% |
| hy_corporates | 5.6% | 8.7% | 10.2% | 2.1% | 5.9% | 0.0% | 0.0% | 1.5% | 6.9% | 8.4% | 0.0% | 0.0% | 7.9% | 4.9% | 0.0% |
| intl_sovereigns | 5.6% | 9.4% | 11.9% | 0.1% | 5.9% | 0.0% | 0.0% | 0.2% | 7.8% | 12.4% | 0.0% | 0.0% | 9.3% | 4.4% | 0.0% |
| intl_corporates | 5.6% | 8.6% | 9.9% | 0.0% | 5.9% | 0.0% | 0.0% | 2.4% | 6.9% | 10.3% | 0.0% | 0.0% | 8.1% | 4.8% | 0.0% |
| usd_em_debt | 5.6% | 5.1% | 3.5% | 2.0% | 5.9% | 0.0% | 5.2% | 5.3% | 4.2% | 4.4% | 0.0% | 0.0% | 4.5% | 5.6% | 0.0% |
| reits | 5.6% | 3.9% | 2.1% | 4.9% | 5.9% | 3.2% | 7.8% | 11.0% | 3.5% | 1.7% | 2.9% | 3.1% | 3.5% | 6.5% | 0.0% |
| gold | 5.6% | 4.2% | 2.3% | 5.7% | 5.9% | 4.8% | 4.1% | 5.9% | 5.5% | 3.7% | 11.2% | 8.6% | 5.3% | 5.4% | 0.0% |
| commodities | 5.6% | 3.8% | 2.0% | 0.3% | 5.9% | 0.0% | 0.0% | 3.6% | 4.8% | 3.1% | 12.3% | 0.0% | 4.1% | 4.1% | 0.0% |
| cash | 5.6% | 0.0% | 0.0% | 1.3% | 0.0% | 0.0% | 2.0% | 7.8% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 5.6% | 0.0% |
