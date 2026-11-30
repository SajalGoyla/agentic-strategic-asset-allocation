# CMA — hy_corporates

**Expected return:** 3.69% (3y, nominal, arithmetic)  
**Volatility:** 8.45%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, regime_adjusted 20%, yield_building_block 60%  
**Candidate range:** 3.20% to 5.91% (tight); -0.40pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.91 | 0.30 | risk_free_pct +1.54, excess_return_pct +4.37, months +360.00 | +4.37% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 4.42 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct +2.44, unconditional_excess_return_pct +3.86, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.44% a year (all months +3.86%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 3.20 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +1.66, market_weight_pct +2.52, risk_aversion +2.50 | Equilibrium excess return +1.66% at a 2.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 3.61 | 0.56 | yield_pct +5.75, credit_loss_pct -2.50, variance_addback_pct +0.36 | 5.75% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield). |
| `auto_blend` | 4.09 | 0.41 | weight:historical_erp +0.20, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.26, weight:yield_building_block +0.37 | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## Judgment

**Regime logic.** The stage-1 view is a mature expansion extended by the 2019 easing, with medium confidence (0.50) and a 20-30% recession probability. For high yield the regime question is about the credit cycle, not the Fed. Duration of about 3-4 years means rate moves matter far less than default and spread risk (consideration 4). Late-cycle conditions argue for valuation-anchored and regime-adjusted methods over long-run averages. The regime-adjusted candidate is informative here: expansion months were followed by weaker forward excess returns (+2.44%) than the unconditional figure (+3.86%), because mature expansions tend to precede spread widening. I keep it at 20% as the regime input. I do not tilt toward the historical premium, which an expansion-default reading would favour.

**Valuation context.** The starting yield is 5.75%. The yield_building_block candidate already nets a 2.50pp expected credit loss, consistent with the roughly 4% default rate and 40% recovery in consideration 1, so the yield is not being used untouched. I did not subtract losses a second time. Spreads in January 2020 are near cycle tights, and at tight spreads the call problem bites hardest (consideration 2): issuers refinance if spreads compress further, which caps upside, while widening hits price in full. That negative convexity, the left skew it creates, and the small variance add-back argue that 3.61% is, if anything, a ceiling-leaning central estimate. They do not support a higher one. The historical premium of 5.91% is excluded. It is built on 1990-2020, a period of secularly falling yields and spread compression, and on a liquid index whose default experience is cleaner than the opportunity set (consideration 5). Both effects inflate backward-looking returns relative to what today's 5.75% yield can deliver.

**Signal alignment.** The composite signal is only +0.09. The bullish part is technical: 12-1 momentum (+0.36) and trend (+0.15) reflect the 14% trailing-year return, which came from spread compression that cannot repeat from current tights. Mean reversion is slightly negative and relative momentum against the other 17 assets is negative. The macro alignment scores are all near zero, consistent with this sleeve being a credit-cycle bet rather than a play on today's dimension levels. Nothing here justifies leaning above the yield anchor. The weak signals are consistent with a carry-like return near the loss-adjusted yield, so I neither add to nor hedge against the yield-based direction.

**Rationale.** For a short-duration bond over a 3-year horizon, the loss-adjusted starting yield is the strongest single predictor, so yield_building_block carries 60% (3.61%). Regime_adjusted takes 20% (4.42%) to reflect the still-expanding economy. BL equilibrium takes 20% (3.20%) because HY behaves like equity in a growth shock (0.72 correlation with US large cap, consideration 3) and the equilibrium view prices that equity-like risk with no hindsight from the yield rally. Historical_erp gets zero weight: its 1990-2020 sample embeds secular yield and spread compression on a survivor-clean index. The auto-blend (4.09%) is not used, because it gives that stale historical figure 20% purely on its self-stated confidence. The result, 0.6×3.61 + 0.2×4.42 + 0.2×3.20 = 3.69%, sits inside [3.20, 5.91] and slightly above the yield anchor. That small uplift is deliberately bounded given the call asymmetry at tight spreads. With 8.45% volatility it implies a modest Sharpe of about 0.25 over 1.54% T-bills, appropriate for a late-cycle credit sleeve. Governing policy is config/ips.yaml, which is ratified.
