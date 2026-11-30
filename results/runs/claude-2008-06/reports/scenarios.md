# Scenarios

Exhibit 3 step 8: "Scenario analysis (bull/bear from method range)". The bounds are the
extreme available candidates, the base is the judge's estimate. The spread is the
methodological disagreement the judge resolved, not a stress test.

| Asset | Bear | Base | Bull | Spread | Bear method | Bull method | Candidates |
|---|---:|---:|---:|---:|---|---|---:|
| reits | 5.29% | 8.30% | 13.34% | 8.04pp | `inverse_gordon` | `regime_adjusted` | 5 |
| intl_developed | 5.30% | 7.45% | 10.44% | 5.14pp | `historical_erp` | `implied_erp_cape` | 5 |
| us_growth | 5.03% | 7.30% | 10.07% | 5.04pp | `regime_adjusted` | `inverse_gordon` | 5 |
| us_large_cap | 6.89% | 7.85% | 11.74% | 4.84pp | `regime_adjusted` | `inverse_gordon` | 6 |
| commodities | 6.41% | 6.95% | 10.03% | 3.61pp | `historical_erp` | `regime_adjusted` | 3 |
| gold | 3.21% | 4.28% | 6.76% | 3.55pp | `historical_erp` | `regime_adjusted` | 3 |
| hy_corporates | 4.42% | 6.70% | 7.92% | 3.50pp | `regime_adjusted` | `yield_building_block` | 4 |
| us_value | 8.93% | 9.90% | 11.55% | 2.62pp | `historical_erp` | `inverse_gordon` | 5 |
| cash | 1.56% | 2.11% | 4.00% | 2.44pp | `historical_erp` | `survey_consensus` | 5 |
| us_small_cap | 7.46% | 8.64% | 9.90% | 2.44pp | `inverse_gordon` | `implied_erp_cape` | 5 |
| emerging_markets | 10.32% | 11.08% | 12.13% | 1.81pp | `inverse_gordon` | `regime_adjusted` | 5 |
| usd_em_debt | 11.31% | 11.31% | 13.02% | 1.70pp | `historical_erp` | `regime_adjusted` | 3 |
| ig_corporates | 4.23% | 5.61% | 5.90% | 1.66pp | `historical_erp` | `yield_building_block` | 4 |
| intl_sovereigns | 3.93% | 4.07% | 5.26% | 1.34pp | `yield_building_block` | `historical_erp` | 4 |
| long_treasuries | 5.01% | 5.25% | 6.22% | 1.21pp | `yield_building_block` | `regime_adjusted` | 4 |
| intermediate_treasuries | 3.99% | 4.21% | 5.19% | 1.20pp | `yield_building_block` | `survey_consensus` | 5 |
| intl_corporates | 4.64% | 4.82% | 5.23% | 0.59pp | `regime_adjusted` | `historical_erp` | 3 |
| short_treasuries | 2.66% | 2.77% | 3.23% | 0.57pp | `yield_building_block` | `historical_erp` | 4 |

Widest: **reits** at 8.04pp. Narrowest: **short_treasuries** at 0.57pp. A point estimate carries very different weight across that difference.
