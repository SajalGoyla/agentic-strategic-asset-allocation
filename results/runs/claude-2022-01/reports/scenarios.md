# Scenarios

Exhibit 3 step 8: "Scenario analysis (bull/bear from method range)". The bounds are the
extreme available candidates, the base is the judge's estimate. The spread is the
methodological disagreement the judge resolved, not a stress test.

| Asset | Bear | Base | Bull | Spread | Bear method | Bull method | Candidates |
|---|---:|---:|---:|---:|---|---|---:|
| reits | 3.90% | 6.78% | 9.83% | 5.93pp | `bl_equilibrium` | `historical_erp` | 6 |
| long_treasuries | -0.23% | 2.20% | 5.48% | 5.70pp | `bl_equilibrium` | `historical_erp` | 5 |
| intl_developed | 3.05% | 4.90% | 8.63% | 5.58pp | `regime_adjusted` | `inverse_gordon` | 6 |
| usd_em_debt | 2.76% | 4.56% | 8.14% | 5.38pp | `bl_equilibrium` | `regime_adjusted` | 4 |
| us_growth | 4.66% | 6.02% | 9.68% | 5.02pp | `bl_equilibrium` | `historical_erp` | 6 |
| us_large_cap | 3.85% | 5.64% | 8.83% | 4.98pp | `inverse_gordon` | `historical_erp` | 7 |
| gold | 1.24% | 2.92% | 6.13% | 4.89pp | `bl_equilibrium` | `regime_adjusted` | 4 |
| us_small_cap | 4.30% | 6.27% | 9.16% | 4.86pp | `inverse_gordon` | `historical_erp` | 5 |
| us_value | 4.26% | 7.16% | 8.66% | 4.39pp | `bl_equilibrium` | `inverse_gordon` | 6 |
| emerging_markets | 5.52% | 7.39% | 9.60% | 4.08pp | `bl_equilibrium` | `implied_erp_cape` | 6 |
| intermediate_treasuries | -0.01% | 1.66% | 3.79% | 3.81pp | `bl_equilibrium` | `historical_erp` | 6 |
| ig_corporates | 0.92% | 2.15% | 3.98% | 3.06pp | `bl_equilibrium` | `historical_erp` | 5 |
| hy_corporates | 1.82% | 2.30% | 4.55% | 2.73pp | `yield_building_block` | `historical_erp` | 5 |
| intl_corporates | 1.36% | 1.76% | 3.38% | 2.02pp | `bl_equilibrium` | `historical_erp` | 4 |
| intl_sovereigns | 0.80% | 0.88% | 2.80% | 2.00pp | `yield_building_block` | `historical_erp` | 5 |
| cash | 0.10% | 1.13% | 1.75% | 1.66pp | `historical_erp` | `survey_consensus` | 6 |
| short_treasuries | 0.12% | 1.11% | 1.46% | 1.34pp | `bl_equilibrium` | `historical_erp` | 5 |
| commodities | 1.63% | 1.88% | 2.33% | 0.70pp | `historical_erp` | `bl_equilibrium` | 4 |

Widest: **reits** at 5.93pp. Narrowest: **commodities** at 0.70pp. A point estimate carries very different weight across that difference.
