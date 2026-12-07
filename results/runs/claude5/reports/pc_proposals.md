# Portfolio Construction Proposals

As of 2026-12-03, regime **late_cycle**

| agent | category | return % | vol % | Sharpe | eff. N | TE % | IPS |
|---|---|---|---|---|---|---|---|
| equal_weight | heuristic | 6.96 | 8.40 | 0.38 | 18.0 | 4.35 | pass |
| inverse_volatility | heuristic | 6.76 | 8.02 | 0.38 | 14.8 | 4.55 | pass |
| inverse_variance | heuristic | 6.27 | 6.94 | 0.37 | 11.8 | 5.41 | FAIL |
| market_cap_weight | heuristic | 7.59 | 11.77 | 0.33 | 7.0 | 3.61 | pass |
| volatility_targeting | heuristic | 7.15 | 8.89 | 0.38 | 17.0 | 4.39 | pass |
| max_sharpe | return_optimized | 7.42 | 8.00 | 0.46 | 5.0 | 4.19 | pass |
| black_litterman | return_optimized | 7.03 | 8.00 | 0.41 | 5.4 | 3.56 | pass |
| resampled_efficient_frontier | return_optimized | 7.14 | 8.00 | 0.43 | 13.5 | 4.76 | pass |
| risk_parity | risk_structured | 6.62 | 7.56 | 0.38 | 14.3 | 5.06 | FAIL |
| hierarchical_risk_parity | risk_structured | 6.14 | 6.78 | 0.36 | 11.5 | 6.14 | FAIL |
| maximum_diversification | risk_structured | 6.64 | 7.88 | 0.37 | 6.4 | 6.86 | FAIL |
| cvar_minimization | non_traditional | 6.44 | 8.00 | 0.34 | 2.7 | 2.97 | pass |
| tail_risk_parity | non_traditional | 6.63 | 7.66 | 0.38 | 14.4 | 4.95 | FAIL |
| pc_researcher | pc_researcher | 5.38 | 2.86 | 0.58 | 5.7 | 7.18 | FAIL |
| adversarial_diversifier | non_traditional | 4.42 | 1.19 | 0.58 | 1.9 | 9.28 | FAIL |

## Weights

| asset | equal_weight | inverse_volatility | inverse_variance | market_cap_weight | volatility_targeting | max_sharpe | black_litterman | resampled_efficient_frontier | risk_parity | hierarchical_risk_parity | maximum_diversification | cvar_minimization | tail_risk_parity | pc_researcher | adversarial_diversifier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 5.6% | 5.2% | 3.7% | 49.3% | 5.9% | 0.0% | 17.1% | 0.7% | 4.4% | 2.2% | 0.0% | 47.4% | 4.4% | 0.4% | 0.0% |
| us_small_cap | 5.6% | 3.9% | 2.1% | 4.7% | 5.9% | 2.8% | 4.1% | 6.0% | 3.6% | 1.4% | 9.1% | 0.0% | 3.5% | 2.2% | 0.0% |
| us_value | 5.6% | 5.2% | 3.6% | 5.2% | 5.9% | 34.6% | 13.3% | 7.8% | 4.4% | 2.4% | 1.7% | 0.0% | 4.4% | 5.4% | 0.0% |
| us_growth | 5.6% | 4.5% | 2.8% | 7.4% | 5.9% | 0.0% | 0.0% | 5.0% | 4.1% | 1.7% | 9.8% | 0.0% | 4.1% | 0.7% | 0.0% |
| intl_developed | 5.6% | 4.8% | 3.1% | 4.7% | 5.9% | 0.0% | 0.0% | 4.1% | 3.8% | 2.4% | 0.0% | 0.0% | 4.0% | 0.7% | 0.0% |
| emerging_markets | 5.6% | 3.5% | 1.6% | 1.7% | 5.9% | 5.1% | 7.8% | 4.6% | 3.0% | 1.2% | 0.1% | 0.0% | 3.2% | 0.8% | 0.0% |
| short_treasuries | 5.6% | 0.0% | 0.0% | 1.7% | 5.9% | 29.9% | 0.0% | 16.5% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 53.4% | 64.1% |
| intermediate_treasuries | 5.6% | 11.8% | 19.2% | 2.7% | 5.9% | 0.0% | 42.9% | 4.5% | 16.5% | 19.2% | 18.2% | 40.5% | 14.2% | 5.7% | 0.0% |
| long_treasuries | 5.6% | 6.2% | 5.2% | 2.9% | 5.9% | 15.0% | 7.7% | 12.3% | 9.3% | 7.6% | 28.3% | 0.0% | 7.6% | 1.9% | 0.0% |
| ig_corporates | 5.6% | 10.7% | 15.7% | 2.0% | 5.9% | 0.0% | 0.0% | 5.2% | 8.8% | 15.7% | 0.0% | 0.0% | 10.6% | 4.1% | 0.0% |
| hy_corporates | 5.6% | 9.1% | 11.3% | 1.1% | 5.9% | 0.0% | 0.0% | 3.5% | 7.5% | 9.9% | 0.0% | 0.0% | 8.3% | 2.9% | 0.0% |
| intl_sovereigns | 5.6% | 9.1% | 11.2% | 0.1% | 5.9% | 0.0% | 0.0% | 0.1% | 7.7% | 11.8% | 0.0% | 0.0% | 8.9% | 0.1% | 0.0% |
| intl_corporates | 5.6% | 8.3% | 9.5% | 0.0% | 5.9% | 0.0% | 0.0% | 2.4% | 6.7% | 10.0% | 0.0% | 0.0% | 7.8% | 0.4% | 0.0% |
| usd_em_debt | 5.6% | 5.5% | 4.1% | 0.8% | 5.9% | 0.0% | 0.0% | 4.0% | 4.7% | 3.6% | 0.0% | 0.0% | 5.0% | 0.5% | 0.0% |
| reits | 5.6% | 4.0% | 2.2% | 4.3% | 5.9% | 8.8% | 6.0% | 10.5% | 3.7% | 3.3% | 2.9% | 0.0% | 3.7% | 1.6% | 0.0% |
| gold | 5.6% | 4.3% | 2.5% | 8.1% | 5.9% | 3.8% | 1.0% | 5.8% | 6.0% | 4.0% | 12.9% | 12.1% | 5.6% | 1.7% | 0.0% |
| commodities | 5.6% | 4.0% | 2.2% | 0.1% | 5.9% | 0.0% | 0.0% | 7.0% | 5.9% | 3.5% | 17.0% | 0.0% | 4.7% | 2.0% | 0.0% |
| cash | 5.6% | 0.0% | 0.0% | 3.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 15.4% | 35.9% |
