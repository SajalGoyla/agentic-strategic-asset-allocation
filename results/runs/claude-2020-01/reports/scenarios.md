# Scenarios

Exhibit 3 step 8: "Scenario analysis (bull/bear from method range)". The bounds are the
extreme available candidates, the base is the judge's estimate. The spread is the
methodological disagreement the judge resolved, not a stress test.

| Asset | Bear | Base | Bull | Spread | Bear method | Bull method | Candidates |
|---|---:|---:|---:|---:|---|---|---:|
| emerging_markets | 5.66% | 8.20% | 11.47% | 5.81pp | `regime_adjusted` | `implied_erp_cape` | 6 |
| reits | 4.90% | 8.11% | 10.69% | 5.79pp | `bl_equilibrium` | `historical_erp` | 6 |
| usd_em_debt | 3.98% | 5.29% | 9.67% | 5.68pp | `bl_equilibrium` | `historical_erp` | 4 |
| long_treasuries | 1.23% | 2.69% | 6.74% | 5.50pp | `bl_equilibrium` | `historical_erp` | 5 |
| us_value | 5.21% | 8.31% | 9.89% | 4.69pp | `bl_equilibrium` | `inverse_gordon` | 6 |
| intl_developed | 5.10% | 6.34% | 9.45% | 4.35pp | `historical_erp` | `implied_erp_cape` | 6 |
| us_small_cap | 5.75% | 7.52% | 9.82% | 4.08pp | `implied_erp_cape` | `historical_erp` | 6 |
| us_growth | 5.62% | 7.14% | 9.64% | 4.02pp | `bl_equilibrium` | `historical_erp` | 6 |
| us_large_cap | 5.40% | 7.61% | 9.42% | 4.02pp | `bl_equilibrium` | `regime_adjusted` | 7 |
| intermediate_treasuries | 1.41% | 1.89% | 5.18% | 3.78pp | `bl_equilibrium` | `historical_erp` | 6 |
| intl_sovereigns | 0.68% | 1.20% | 4.33% | 3.64pp | `yield_building_block` | `historical_erp` | 5 |
| ig_corporates | 2.19% | 3.00% | 5.30% | 3.11pp | `bl_equilibrium` | `historical_erp` | 5 |
| hy_corporates | 3.20% | 3.69% | 5.91% | 2.70pp | `bl_equilibrium` | `historical_erp` | 5 |
| intl_corporates | 2.35% | 2.70% | 4.76% | 2.41pp | `regime_adjusted` | `historical_erp` | 4 |
| commodities | 1.23% | 2.12% | 3.38% | 2.15pp | `regime_adjusted` | `bl_equilibrium` | 4 |
| gold | 2.58% | 3.38% | 4.53% | 1.95pp | `bl_equilibrium` | `historical_erp` | 4 |
| short_treasuries | 1.43% | 1.44% | 2.83% | 1.40pp | `yield_building_block` | `historical_erp` | 5 |
| cash | 1.45% | 1.50% | 2.75% | 1.30pp | `historical_erp` | `survey_consensus` | 6 |

Widest: **emerging_markets** at 5.81pp. Narrowest: **cash** at 1.30pp. A point estimate carries very different weight across that difference.
