# Scenarios

Exhibit 3 step 8: "Scenario analysis (bull/bear from method range)". The bounds are the
extreme available candidates, the base is the judge's estimate. The spread is the
methodological disagreement the judge resolved, not a stress test.

| Asset | Bear | Base | Bull | Spread | Bear method | Bull method | Candidates |
|---|---:|---:|---:|---:|---|---|---:|
| emerging_markets | 7.83% | 9.71% | 27.68% | 19.85pp | `regime_adjusted` | `implied_erp_cape` | 6 |
| us_large_cap | 3.89% | 7.54% | 13.09% | 9.20pp | `inverse_gordon` | `regime_adjusted` | 7 |
| us_growth | 8.03% | 8.80% | 13.94% | 5.92pp | `inverse_gordon` | `regime_adjusted` | 6 |
| us_small_cap | 6.85% | 9.43% | 12.54% | 5.68pp | `inverse_gordon` | `historical_erp` | 6 |
| reits | 7.74% | 9.10% | 12.31% | 4.56pp | `implied_erp_cape` | `historical_erp` | 6 |
| us_value | 8.23% | 9.83% | 12.29% | 4.06pp | `bl_equilibrium` | `historical_erp` | 6 |
| long_treasuries | 4.44% | 5.76% | 8.47% | 4.04pp | `bl_equilibrium` | `regime_adjusted` | 5 |
| usd_em_debt | 6.71% | 7.30% | 10.56% | 3.84pp | `yield_building_block` | `historical_erp` | 5 |
| gold | 5.54% | 6.04% | 8.75% | 3.21pp | `bl_equilibrium` | `historical_erp` | 4 |
| intermediate_treasuries | 4.21% | 4.94% | 6.79% | 2.58pp | `survey_consensus` | `regime_adjusted` | 6 |
| hy_corporates | 6.03% | 6.37% | 7.98% | 1.95pp | `bl_equilibrium` | `historical_erp` | 5 |
| intl_developed | 7.93% | 8.44% | 9.74% | 1.81pp | `regime_adjusted` | `implied_erp_cape` | 6 |
| intl_sovereigns | 3.80% | 4.46% | 5.55% | 1.76pp | `regime_adjusted` | `historical_erp` | 5 |
| ig_corporates | 5.25% | 5.94% | 7.00% | 1.75pp | `bl_equilibrium` | `historical_erp` | 5 |
| commodities | 4.82% | 5.93% | 6.53% | 1.70pp | `regime_adjusted` | `historical_erp` | 4 |
| intl_corporates | 4.69% | 5.59% | 6.34% | 1.65pp | `regime_adjusted` | `historical_erp` | 5 |
| cash | 3.00% | 3.70% | 4.28% | 1.28pp | `survey_consensus` | `bl_equilibrium` | 6 |
| short_treasuries | 4.28% | 4.65% | 5.13% | 0.86pp | `bl_equilibrium` | `historical_erp` | 5 |

Widest: **emerging_markets** at 19.85pp. Narrowest: **short_treasuries** at 0.86pp. A point estimate carries very different weight across that difference.
