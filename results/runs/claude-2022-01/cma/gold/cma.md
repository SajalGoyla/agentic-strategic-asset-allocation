# CMA — gold

**Expected return:** 2.92% (3y, nominal, arithmetic)  
**Volatility:** 17.90%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 40%, historical_erp 50%, regime_adjusted 10%  
**Candidate range:** 1.24% to 6.13% (moderate); -0.74pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.62 | 0.50 | risk_free_pct +0.19, excess_return_pct +3.43, months +384.00 | +3.43% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.13 | 0.40 | risk_free_pct +0.19, regime_excess_return_pct +6.17, unconditional_excess_return_pct +5.60, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.16% a year (all months +5.60%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.24 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +1.04, market_weight_pct +5.68, risk_aversion +2.50 | Equilibrium excess return +1.04% at a 5.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 3.66 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** The stage-1 regime is late-cycle, with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). For gold the decisive late-cycle variable is the path of real rates, not growth. In January 2022 the 10-year TIPS yield (DFII10) was still deeply negative, near -0.6%, but the market was pricing a hiking cycle. A move from negative toward zero or positive real yields raises the opportunity cost of a zero-coupon asset (Key consideration 2), and a hawkish Fed usually supports the dollar, gold's other '--' exposure. The regime_adjusted candidate (6.13%) averages the 3 years after 88 past late-cycle months. Those months sit mostly in a 1990-2021 sample dominated by the 2001-2011 gold bull and the post-2008 collapse in real yields, which is not the setup ahead of a tightening cycle that starts from negative real yields. Its credibility weight is only 0.59, and the gap between its conditional premium (+6.17%) and the unconditional one (+5.60%) is small, so the regime signal adds little. I cut it to 10%, below its auto-blend share of 31%.

**Valuation context.** Gold has no cash flow, so inverse_gordon and implied_erp_cape are structurally inapplicable and correctly unavailable. survey_consensus and yield_building_block also do not apply (Key consideration 1). The lens is therefore real yields, inflation expectations and the dollar. On real yields, the starting level is very negative, which has already been capitalised into the 2019-2020 rally (3-year return +12.1%), and the direction of travel is up: a headwind. On inflation expectations, the 5y5y forward (T5YIFR) is anchored at roughly 2.0-2.3% despite 7% realised CPI, so markets expect inflation to normalise. That limits the inflation-hedge tailwind to roughly the expected-inflation pass-through. On the dollar, tightening supports the broad dollar, another mild headwind. Central-bank buying is a structural, price-insensitive support absent from the pre-2010 history (Key consideration 3), and it argues against going all the way to the 1.24% floor. Long-run real return is near zero after storage carry (Key consideration 5). With about 2.2% expected inflation and about 1.6pp of variance add-back at 17.9% volatility, a zero-real compound path is near 3.8% arithmetic. My 2.92% implies a modestly negative real compound return over 3 years, which I attribute to the rising-real-yield headwind rather than to a structural claim.

**Signal alignment.** Signals are bearish (composite -0.22). The technical block drives this: 12-1 momentum is -0.52, relative momentum ranks gold near the bottom of the 18 assets at -0.67, price sits below its 10-month average at -0.11, and mean reversion against the strong 36-month run is -0.14. Macro alignment scores are essentially zero, because gold's measured correlation with the stage-1 dimension scores is weak, so the macro signals neither confirm nor contradict. The technical weakness agrees with the real-yield headwind and supports leaning below the auto-blend (3.66%) rather than toward the regime candidate. I do not cut to the 1.24% floor: momentum signals decay over a 3-year horizon, and I have no sourced flow or positioning view to add (no runtime web search, decision 26).

**Rationale.** Custom blend of historical_erp 50%, bl_equilibrium 40% and regime_adjusted 10%, giving 2.92% nominal arithmetic, inside the [1.24, 6.13] range and below the 3.66% auto-blend.

Discarded as structurally inapplicable: inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block, since gold has no dividend, earnings or coupon.

The historical_erp candidate (3.62%) measures a 1990-2021 price trend, not a premium (Key consideration 1). It is still the closest of the three to gold's long-run near-zero real return plus inflation and variance add-back, so it carries half the weight.

The bl_equilibrium candidate (1.24%) is a CAPM equilibrium. Gold's roughly zero correlation with US large cap (-0.02) gives it a small implied premium by construction. That is a statement about gold's diversification value, not a forecast of its price. I weight it at 40% because it anchors the near-zero real-carry view and fits the rising-real-yield, firmer-dollar backdrop of a 2022 tightening cycle.

The regime_adjusted candidate (6.13%) is cut to 10%. It implies a sustained real return of about 4% a year, which Key consideration 5 says would be a claim about a regime change. Its late-cycle sample is dominated by a falling-real-yield era that the coming hikes are unlikely to repeat.

Key consideration 4 bears on use downstream: gold's portfolio role is diversification, so risk-based PC methods will allocate to it even though this modest return estimate would not justify much weight in return-based optimisers. That disagreement is expected and should not be resolved by inflating this CMA.

Confidence is low. The applicable candidates are all weak for a no-cash-flow asset, and gold's 17.9% volatility swamps a 3-year mean estimate.

Governing policy is config/ips.yaml, recorded as ratified for this run.
