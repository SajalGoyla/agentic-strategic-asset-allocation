# Portfolio Construction Proposals

As of 2020-01-31, regime **expansion**

| agent | category | return % | vol % | Sharpe | eff. N | TE % | IPS |
|---|---|---|---|---|---|---|---|
| equal_weight | heuristic | 4.56 | 7.90 | 0.39 | 18.0 | 4.46 | FAIL |
| inverse_volatility | heuristic | 4.22 | 7.29 | 0.37 | 14.6 | 4.66 | FAIL |
| inverse_variance | heuristic | 3.52 | 6.14 | 0.33 | 11.4 | 5.59 | FAIL |
| market_cap_weight | heuristic | 6.47 | 11.32 | 0.44 | 8.9 | 4.06 | pass |
| volatility_targeting | heuristic | 4.74 | 8.36 | 0.39 | 17.0 | 4.52 | pass |
| max_sharpe | return_optimized | 6.52 | 9.69 | 0.52 | 2.7 | 4.52 | pass |
| black_litterman | return_optimized | 6.48 | 10.19 | 0.49 | 6.6 | 3.06 | pass |
| resampled_efficient_frontier | return_optimized | 5.14 | 8.00 | 0.45 | 14.7 | 4.01 | pass |
| risk_parity | risk_structured | 3.95 | 6.76 | 0.36 | 14.0 | 5.20 | FAIL |
| hierarchical_risk_parity | risk_structured | 3.42 | 6.01 | 0.32 | 10.4 | 5.94 | FAIL |
| maximum_diversification | risk_structured | 3.92 | 7.20 | 0.34 | 6.7 | 6.56 | FAIL |
| cvar_minimization | non_traditional | 5.16 | 8.00 | 0.46 | 3.8 | 4.59 | pass |
| tail_risk_parity | non_traditional | 3.95 | 6.84 | 0.36 | 14.1 | 5.12 | FAIL |
| pc_researcher | pc_researcher | 2.74 | 4.95 | 0.25 | 3.0 | 7.14 | FAIL |
| adversarial_diversifier | non_traditional | 8.14 | 17.09 | 0.39 | 1.6 | 13.62 | FAIL |

## Weights

| asset | equal_weight | inverse_volatility | inverse_variance | market_cap_weight | volatility_targeting | max_sharpe | black_litterman | resampled_efficient_frontier | risk_parity | hierarchical_risk_parity | maximum_diversification | cvar_minimization | tail_risk_parity | pc_researcher | adversarial_diversifier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 5.6% | 5.2% | 3.6% | 40.6% | 5.9% | 0.6% | 32.6% | 7.1% | 4.4% | 2.6% | 0.0% | 36.7% | 4.3% | 3.4% | 0.0% |
| us_small_cap | 5.6% | 4.0% | 2.1% | 6.4% | 5.9% | 0.0% | 3.4% | 4.3% | 3.7% | 1.9% | 9.7% | 0.0% | 3.4% | 1.8% | 0.0% |
| us_value | 5.6% | 5.2% | 3.6% | 5.6% | 5.9% | 60.9% | 18.9% | 13.6% | 4.4% | 2.6% | 4.1% | 6.9% | 4.3% | 2.0% | 17.5% |
| us_growth | 5.6% | 4.6% | 2.8% | 6.5% | 5.9% | 0.0% | 5.9% | 5.6% | 4.1% | 2.3% | 9.8% | 0.0% | 4.0% | 0.0% | 0.0% |
| intl_developed | 5.6% | 4.6% | 2.9% | 8.5% | 5.9% | 0.0% | 0.0% | 2.9% | 3.6% | 2.3% | 0.0% | 0.0% | 3.7% | 0.0% | 0.0% |
| emerging_markets | 5.6% | 3.2% | 1.4% | 4.0% | 5.9% | 0.0% | 0.0% | 2.7% | 2.6% | 2.0% | 0.0% | 0.0% | 2.7% | 0.0% | 0.0% |
| short_treasuries | 5.6% | 0.0% | 0.0% | 2.3% | 5.9% | 0.0% | 0.0% | 3.7% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| intermediate_treasuries | 5.6% | 11.9% | 18.9% | 2.3% | 5.9% | 0.0% | 0.0% | 4.0% | 17.3% | 18.2% | 18.4% | 2.0% | 14.7% | 64.8% | 0.0% |
| long_treasuries | 5.6% | 6.3% | 5.3% | 2.3% | 5.9% | 27.1% | 16.9% | 13.2% | 10.2% | 5.1% | 29.5% | 41.3% | 8.0% | 0.0% | 0.0% |
| ig_corporates | 5.6% | 11.5% | 17.9% | 4.6% | 5.9% | 0.0% | 4.8% | 4.9% | 9.6% | 26.2% | 0.0% | 0.0% | 12.0% | 0.0% | 0.0% |
| hy_corporates | 5.6% | 8.7% | 10.2% | 2.5% | 5.9% | 0.0% | 0.0% | 2.9% | 7.0% | 8.8% | 0.0% | 0.0% | 8.0% | 21.4% | 0.0% |
| intl_sovereigns | 5.6% | 9.2% | 11.4% | 0.1% | 5.9% | 0.0% | 0.0% | 0.1% | 7.7% | 9.4% | 0.0% | 0.0% | 9.1% | 0.1% | 0.0% |
| intl_corporates | 5.6% | 8.7% | 10.2% | 0.0% | 5.9% | 0.0% | 0.0% | 3.3% | 7.2% | 8.4% | 0.0% | 0.0% | 8.4% | 3.3% | 0.0% |
| usd_em_debt | 5.6% | 5.1% | 3.5% | 2.1% | 5.9% | 0.0% | 4.2% | 4.8% | 4.2% | 3.0% | 0.0% | 0.0% | 4.5% | 0.0% | 0.0% |
| reits | 5.6% | 3.9% | 2.1% | 4.9% | 5.9% | 6.4% | 10.1% | 11.0% | 3.6% | 1.8% | 4.3% | 4.3% | 3.5% | 0.0% | 82.5% |
| gold | 5.6% | 4.1% | 2.2% | 5.8% | 5.9% | 5.0% | 3.2% | 5.3% | 5.5% | 2.8% | 11.7% | 8.8% | 5.1% | 0.1% | 0.0% |
| commodities | 5.6% | 3.9% | 2.0% | 0.2% | 5.9% | 0.0% | 0.0% | 2.9% | 5.0% | 2.5% | 12.6% | 0.0% | 4.3% | 3.0% | 0.0% |
| cash | 5.6% | 0.0% | 0.0% | 1.2% | 0.0% | 0.0% | 0.0% | 7.5% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
