# CMA — ig_corporates

**Expected return:** 2.15% (3y, nominal, arithmetic)  
**Volatility:** 6.51%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, yield_building_block 80%  
**Candidate range:** 0.92% to 3.98% (moderate); -0.41pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.98 | 0.30 | risk_free_pct +0.19, excess_return_pct +3.79, months +384.00 | +3.79% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.66 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct +3.25, unconditional_excess_return_pct +3.78, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.25% a year (all months +3.78%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.92 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +0.73, market_weight_pct +3.86, risk_aversion +2.50 | Equilibrium excess return +0.73% at a 3.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.46 | 0.56 | yield_pct +2.35, credit_loss_pct -0.10, variance_addback_pct +0.21 | 2.35% starting yield - 0.10% expected credit loss + 0.21% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 2.56 | 0.41 | weight:historical_erp +0.20, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.26, weight:yield_building_block +0.37 | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## Judgment

**Regime logic.** The late-cycle read (medium confidence, 0.50) comes with an inflation squeeze and imminent Fed tightening. For an asset with roughly eight years of duration and a three-year horizon, that matters mainly through the Treasury leg. Rising yields over a horizon shorter than duration bring mark-to-market losses early, and higher reinvestment yields only partly recoup them by year three. So the realised return is more likely to fall short of the starting yield than exceed it. Late cycle also tends to precede spread widening, with recession probability put at 15-25%, which adds downside on the spread leg. On regime-adjusted logic I would normally tilt toward the regime_adjusted candidate here, but it is still built from 1990-2021 excess returns. Over that period yields fell secularly, which inflates its 3.66%, so I did not weight it.

**Valuation context.** Through the asset's lens both legs are expensive. The yield_level signal is -0.71, meaning the starting BAA yield sits near the bottom of its history, and the IG spread is near cycle tights. Decomposed, the roughly 2.35% proxy starting yield is mostly the Treasury leg, with only around a percentage point of spread. Expected credit loss is just 0.10%, consistent with consideration 2 that IG losses are small and the spread mostly pays for illiquidity and mark-to-market risk. That makes the yield the right anchor, and the 0.10% loss is netted once and not subtracted again. Consideration 4 applies directly: tight spreads cap the upside from compression while leaving widening risk intact. Consideration 3 also applies: the index is now about half BBB, so the 3.8% historical excess return was earned on a higher-quality index during a secular rate decline. Both points argue against historical_erp, which I excluded. The valuation view here is chiefly about the Treasury leg, rates rising from low levels, with the spread leg as an asymmetric secondary risk.

**Signal alignment.** The composite is -0.42 and every technical signal is negative: momentum -0.56, mean reversion -0.46, trend -0.24. The 1-year return of -1.84% shows the rate repricing has already begun. The macro alignment signals are essentially zero, so the bearish tilt rests on valuation and technicals rather than factor exposure. These signals argue against the two backward-looking candidates near 3.7-4.0% and support shading the estimate slightly below the starting-yield building block. I used a 20% weight on the 0.92% equilibrium figure as a hedge for that, not as a standalone forecast.

**Rationale.** For a duration-near-horizon bond asset the starting yield is the strongest single candidate. I anchor 80% on yield_building_block (2.46%: 2.35% yield, less 0.10% credit loss, plus the 0.21% variance add-back). I add 20% bl_equilibrium (0.92%) to shade for a specific reason. Over a three-year horizon shorter than the ~8-year duration, the late-cycle tightening and rising-rate path implies capital losses that the starting yield does not capture. Tight spreads also cap upside (consideration 4). The BL figure is a CAPM artifact driven by ETF-size weights, so it gets only a small hedging weight. I gave historical_erp and regime_adjusted zero weight. Both embed the 1990-2021 secular fall in yields and a higher-quality, pre-BBB-heavy index (consideration 3), so their 3.7-4.0% would flatter IG today. One caveat on the anchor: it uses a WRDS proxy yield rather than ICE, which lowers my confidence slightly. The result, 0.8 x 2.46 + 0.2 x 0.92 = 2.15%, sits within [0.92, 3.98] and slightly below the auto-blend's 2.56%. It represents a Treasury-leg view of rising rates plus a thin credit kicker. Consideration 5 is noted for portfolio construction: equity correlation of 0.58, rising in stress, means this is not a Treasury substitute for hedging. Governing policy is config/ips.yaml, whose status is ratified.
