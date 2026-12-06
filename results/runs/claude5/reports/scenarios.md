# Scenarios

Exhibit 3 step 8: "Scenario analysis (bull/bear from method range)". The bounds are the
extreme available candidates, the base is the judge's estimate. The spread is the
methodological disagreement the judge resolved, not a stress test.

| Asset | Bear | Base | Bull | Spread | Bear method | Bull method | Candidates |
|---|---:|---:|---:|---:|---|---|---:|
| us_large_cap | 2.61% | 7.62% | 12.70% | 10.09pp | `inverse_gordon` | `historical_erp` | 7 |
| us_growth | 6.40% | 8.12% | 13.27% | 6.88pp | `inverse_gordon` | `historical_erp` | 6 |
| gold | 5.51% | 6.31% | 12.31% | 6.80pp | `bl_equilibrium` | `regime_adjusted` | 4 |
| us_value | 7.06% | 9.30% | 12.23% | 5.17pp | `inverse_gordon` | `historical_erp` | 6 |
| us_small_cap | 7.46% | 9.86% | 12.48% | 5.02pp | `inverse_gordon` | `historical_erp` | 6 |
| reits | 7.67% | 9.76% | 12.25% | 4.57pp | `implied_erp_cape` | `historical_erp` | 6 |
| usd_em_debt | 6.67% | 7.17% | 10.50% | 3.82pp | `yield_building_block` | `historical_erp` | 5 |
| emerging_markets | 8.87% | 10.18% | 11.93% | 3.06pp | `inverse_gordon` | `implied_erp_cape` | 6 |
| long_treasuries | 4.37% | 5.80% | 7.29% | 2.93pp | `bl_equilibrium` | `historical_erp` | 5 |
| intermediate_treasuries | 4.21% | 5.11% | 6.66% | 2.45pp | `survey_consensus` | `historical_erp` | 6 |
| hy_corporates | 5.97% | 6.27% | 7.92% | 1.95pp | `bl_equilibrium` | `historical_erp` | 5 |
| ig_corporates | 5.19% | 6.11% | 6.94% | 1.75pp | `bl_equilibrium` | `historical_erp` | 5 |
| intl_sovereigns | 3.96% | 4.47% | 5.49% | 1.54pp | `regime_adjusted` | `historical_erp` | 5 |
| intl_developed | 8.12% | 8.57% | 9.59% | 1.47pp | `regime_adjusted` | `implied_erp_cape` | 6 |
| commodities | 6.06% | 6.54% | 7.53% | 1.46pp | `bl_equilibrium` | `regime_adjusted` | 4 |
| intl_corporates | 4.99% | 5.50% | 6.28% | 1.29pp | `regime_adjusted` | `historical_erp` | 5 |
| cash | 3.00% | 3.73% | 4.22% | 1.22pp | `survey_consensus` | `bl_equilibrium` | 6 |
| short_treasuries | 4.22% | 4.80% | 5.07% | 0.86pp | `bl_equilibrium` | `historical_erp` | 5 |

Widest: **us_large_cap** at 10.09pp. Narrowest: **short_treasuries** at 0.86pp. A point estimate carries very different weight across that difference.
