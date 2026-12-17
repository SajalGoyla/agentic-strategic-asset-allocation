# Portfolio Construction Proposals

As of 2026-12-31, regime **late_cycle**

| agent | category | return % | vol % | Sharpe | eff. N | TE % | IPS |
|---|---|---|---|---|---|---|---|
| equal_weight | heuristic | 6.86 | 8.40 | 0.38 | 18.0 | 4.35 | pass |
| inverse_volatility | heuristic | 6.69 | 8.02 | 0.37 | 14.8 | 4.55 | pass |
| inverse_variance | heuristic | 6.21 | 6.94 | 0.36 | 11.8 | 5.41 | FAIL |
| market_cap_weight | heuristic | 7.52 | 11.73 | 0.33 | 7.1 | 3.55 | pass |
| volatility_targeting | heuristic | 7.05 | 8.89 | 0.38 | 17.0 | 4.39 | pass |
| max_sharpe | return_optimized | 7.57 | 8.00 | 0.48 | 3.1 | 4.06 | pass |
| black_litterman | return_optimized | 6.92 | 8.00 | 0.40 | 5.3 | 3.03 | pass |
| resampled_efficient_frontier | return_optimized | 7.07 | 8.00 | 0.42 | 13.4 | 4.39 | pass |
| risk_parity | risk_structured | 6.53 | 7.56 | 0.37 | 14.3 | 5.06 | FAIL |
| hierarchical_risk_parity | risk_structured | 6.06 | 6.78 | 0.35 | 11.5 | 6.14 | FAIL |
| maximum_diversification | risk_structured | 6.48 | 7.88 | 0.35 | 6.4 | 6.86 | FAIL |
| cvar_minimization | non_traditional | 6.30 | 8.00 | 0.33 | 2.7 | 2.97 | pass |
| tail_risk_parity | non_traditional | 6.55 | 7.66 | 0.37 | 14.4 | 4.95 | FAIL |
| pc_researcher | pc_researcher | 5.52 | 3.37 | 0.54 | 6.4 | 6.63 | FAIL |
| adversarial_diversifier | non_traditional | 4.46 | 1.41 | 0.54 | 1.6 | 9.28 | FAIL |

## Weights

| asset | equal_weight | inverse_volatility | inverse_variance | market_cap_weight | volatility_targeting | max_sharpe | black_litterman | resampled_efficient_frontier | risk_parity | hierarchical_risk_parity | maximum_diversification | cvar_minimization | tail_risk_parity | pc_researcher | adversarial_diversifier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 5.6% | 5.2% | 3.7% | 49.2% | 5.9% | 0.0% | 21.1% | 0.2% | 4.4% | 2.2% | 0.0% | 47.4% | 4.4% | 0.2% | 0.0% |
| us_small_cap | 5.6% | 3.9% | 2.1% | 4.8% | 5.9% | 0.0% | 3.3% | 4.8% | 3.6% | 1.4% | 9.1% | 0.0% | 3.5% | 1.2% | 0.0% |
| us_value | 5.6% | 5.2% | 3.6% | 5.2% | 5.9% | 51.7% | 16.8% | 11.6% | 4.4% | 2.4% | 1.7% | 0.0% | 4.4% | 10.4% | 0.0% |
| us_growth | 5.6% | 4.5% | 2.8% | 7.2% | 5.9% | 0.0% | 0.9% | 7.1% | 4.1% | 1.7% | 9.8% | 0.0% | 4.1% | 1.7% | 0.0% |
| intl_developed | 5.6% | 4.8% | 3.1% | 4.7% | 5.9% | 0.0% | 0.0% | 3.6% | 3.8% | 2.4% | 0.0% | 0.0% | 4.0% | 0.6% | 0.0% |
| emerging_markets | 5.6% | 3.5% | 1.6% | 1.7% | 5.9% | 0.0% | 3.9% | 3.7% | 3.0% | 1.2% | 0.1% | 0.0% | 3.2% | 0.5% | 0.0% |
| short_treasuries | 5.6% | 0.0% | 0.0% | 1.7% | 5.9% | 27.3% | 0.0% | 15.5% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 48.0% | 80.2% |
| intermediate_treasuries | 5.6% | 11.8% | 19.2% | 2.9% | 5.9% | 0.0% | 40.7% | 4.2% | 16.5% | 19.2% | 18.2% | 40.5% | 14.2% | 6.3% | 0.0% |
| long_treasuries | 5.6% | 6.2% | 5.2% | 3.1% | 5.9% | 17.4% | 7.2% | 12.6% | 9.3% | 7.6% | 28.3% | 0.0% | 7.6% | 3.2% | 0.0% |
| ig_corporates | 5.6% | 10.7% | 15.7% | 2.1% | 5.9% | 0.0% | 0.0% | 4.3% | 8.8% | 15.7% | 0.0% | 0.0% | 10.6% | 4.1% | 0.0% |
| hy_corporates | 5.6% | 9.1% | 11.3% | 1.1% | 5.9% | 0.0% | 0.0% | 4.4% | 7.5% | 9.9% | 0.0% | 0.0% | 8.3% | 4.0% | 0.0% |
| intl_sovereigns | 5.6% | 9.1% | 11.2% | 0.1% | 5.9% | 0.0% | 0.0% | 0.2% | 7.7% | 11.8% | 0.0% | 0.0% | 8.9% | 0.2% | 0.0% |
| intl_corporates | 5.6% | 8.3% | 9.5% | 0.0% | 5.9% | 0.0% | 0.0% | 2.9% | 6.7% | 10.0% | 0.0% | 0.0% | 7.8% | 0.6% | 0.0% |
| usd_em_debt | 5.6% | 5.5% | 4.1% | 0.8% | 5.9% | 0.0% | 0.0% | 4.6% | 4.7% | 3.6% | 0.0% | 0.0% | 5.0% | 0.8% | 0.0% |
| reits | 5.6% | 4.0% | 2.2% | 4.4% | 5.9% | 0.0% | 3.9% | 8.6% | 3.7% | 3.3% | 2.9% | 0.0% | 3.7% | 0.8% | 0.0% |
| gold | 5.6% | 4.3% | 2.5% | 7.6% | 5.9% | 3.6% | 2.2% | 5.6% | 6.0% | 4.0% | 12.9% | 12.1% | 5.6% | 2.0% | 0.0% |
| commodities | 5.6% | 4.0% | 2.2% | 0.1% | 5.9% | 0.0% | 0.0% | 6.0% | 5.9% | 3.5% | 17.0% | 0.0% | 4.7% | 1.4% | 0.0% |
| cash | 5.6% | 0.0% | 0.0% | 3.3% | 0.0% | 0.0% | 0.0% | 0.1% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 14.0% | 19.8% |
