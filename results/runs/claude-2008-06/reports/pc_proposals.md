# Portfolio Construction Proposals

As of 2008-06-30, regime **recession**

| agent | category | return % | vol % | Sharpe | eff. N | TE % | IPS |
|---|---|---|---|---|---|---|---|
| equal_weight | heuristic | 6.59 | 5.71 | 0.78 | 18.0 | 4.15 | FAIL |
| inverse_volatility | heuristic | 6.95 | 5.14 | 0.94 | 14.4 | 3.97 | FAIL |
| inverse_variance | heuristic | 7.02 | 4.42 | 1.11 | 11.2 | 4.41 | FAIL |
| volatility_targeting | heuristic | 6.85 | 6.05 | 0.78 | 17.0 | 4.19 | FAIL |
| max_sharpe | return_optimized | 11.31 | 4.57 | 2.01 | 1.0 | 6.02 | FAIL |
| resampled_efficient_frontier | return_optimized | 9.84 | 8.00 | 0.97 | 6.1 | 6.24 | FAIL |
| risk_parity | risk_structured | 6.74 | 5.05 | 0.92 | 14.6 | 4.32 | FAIL |
| hierarchical_risk_parity | risk_structured | 6.87 | 4.40 | 1.08 | 10.8 | 4.84 | FAIL |
| maximum_diversification | risk_structured | 6.10 | 5.80 | 0.69 | 8.6 | 5.33 | FAIL |
| cvar_minimization | non_traditional | 8.40 | 8.00 | 0.79 | 4.7 | 7.63 | FAIL |
| tail_risk_parity | non_traditional | 6.29 | 5.14 | 0.81 | 14.1 | 4.48 | FAIL |
| pc_researcher | pc_researcher | 7.42 | 3.50 | 1.52 | 9.7 | 4.85 | FAIL |
| adversarial_diversifier | non_traditional | 3.28 | 0.77 | 1.52 | 1.5 | 6.57 | FAIL |

## Skipped

- **market_cap_weight**: market-cap weight needs market weights; none were supplied
- **black_litterman**: Black-Litterman needs market weights

## Weights

| asset | equal_weight | inverse_volatility | inverse_variance | volatility_targeting | max_sharpe | resampled_efficient_frontier | risk_parity | hierarchical_risk_parity | maximum_diversification | cvar_minimization | tail_risk_parity | pc_researcher | adversarial_diversifier |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 5.6% | 5.3% | 3.7% | 5.9% | 0.0% | 0.5% | 4.5% | 2.5% | 0.0% | 0.0% | 4.1% | 2.0% | 0.0% |
| us_small_cap | 5.6% | 4.1% | 2.2% | 5.9% | 0.0% | 3.8% | 3.7% | 1.9% | 2.0% | 0.0% | 3.2% | 1.2% | 0.0% |
| us_value | 5.6% | 5.5% | 4.0% | 5.9% | 0.0% | 9.2% | 4.6% | 3.4% | 0.2% | 15.3% | 4.3% | 4.2% | 0.0% |
| us_growth | 5.6% | 4.5% | 2.7% | 5.9% | 0.0% | 2.0% | 4.3% | 1.8% | 16.5% | 0.0% | 3.6% | 1.6% | 0.0% |
| intl_developed | 5.6% | 4.5% | 2.7% | 5.9% | 0.0% | 2.9% | 3.7% | 2.1% | 0.0% | 0.0% | 4.0% | 1.1% | 0.0% |
| emerging_markets | 5.6% | 2.7% | 0.9% | 5.9% | 0.0% | 15.1% | 2.3% | 0.7% | 0.7% | 0.0% | 2.4% | 0.1% | 0.0% |
| short_treasuries | 5.6% | 0.0% | 0.0% | 5.9% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 8.6% | 0.0% |
| intermediate_treasuries | 5.6% | 8.7% | 9.9% | 5.9% | 0.0% | 0.0% | 11.0% | 7.2% | 20.0% | 0.0% | 11.8% | 4.6% | 0.0% |
| long_treasuries | 5.6% | 6.8% | 6.1% | 5.9% | 0.0% | 0.0% | 8.5% | 4.4% | 16.7% | 11.5% | 7.5% | 4.3% | 0.0% |
| ig_corporates | 5.6% | 11.4% | 17.2% | 5.9% | 0.0% | 0.0% | 10.1% | 16.6% | 0.0% | 0.0% | 12.6% | 6.4% | 0.0% |
| hy_corporates | 5.6% | 7.9% | 8.1% | 5.9% | 0.0% | 0.6% | 6.9% | 8.0% | 3.8% | 0.0% | 10.6% | 4.3% | 0.0% |
| intl_sovereigns | 5.6% | 8.2% | 9.0% | 5.9% | 0.0% | 0.0% | 7.9% | 15.7% | 1.9% | 0.0% | 9.2% | 3.4% | 0.0% |
| intl_corporates | 5.6% | 8.0% | 8.5% | 5.9% | 0.0% | 0.0% | 7.7% | 8.2% | 1.8% | 0.0% | 9.2% | 4.2% | 0.0% |
| usd_em_debt | 5.6% | 12.5% | 20.7% | 5.9% | 100.0% | 40.7% | 11.0% | 20.3% | 2.6% | 18.0% | 3.5% | 37.4% | 12.7% |
| reits | 5.6% | 3.1% | 1.3% | 5.9% | 0.0% | 14.2% | 3.7% | 2.3% | 9.8% | 30.2% | 4.7% | 1.4% | 0.0% |
| gold | 5.6% | 3.1% | 1.3% | 5.9% | 0.0% | 2.2% | 4.5% | 2.1% | 10.7% | 0.0% | 4.5% | 1.1% | 0.0% |
| commodities | 5.6% | 3.6% | 1.7% | 5.9% | 0.0% | 8.8% | 5.8% | 2.8% | 13.2% | 25.1% | 4.8% | 4.0% | 0.0% |
| cash | 5.6% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 10.1% | 87.3% |
