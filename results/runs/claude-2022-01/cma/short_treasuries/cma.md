# CMA — short_treasuries

**Expected return:** 1.11% (3y, nominal, arithmetic)  
**Volatility:** 1.61%  
**Confidence:** medium_high  
**Selection:** single_method — yield_building_block 100%  
**Candidate range:** 0.12% to 1.46% (tight); +0.12pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 1.46 | 0.30 | risk_free_pct +0.19, excess_return_pct +1.27, months +384.00 | +1.27% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 1.43 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct +1.32, unconditional_excess_return_pct +1.12, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.32% a year (all months +1.12%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.12 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct -0.07, market_weight_pct +2.04, risk_aversion +2.50 | Equilibrium excess return -0.07% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 1.11 | 0.80 | yield_pct +1.09, credit_loss_pct -0.00, variance_addback_pct +0.01 | 1.09% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 0.99 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** The late-cycle label with an inflation squeeze and imminent Fed tightening matters for this sleeve mainly through the path of short rates. A sharp sell-off at the 1-3 year point has already pushed the starting yield up. With duration near 1.9 years and a 3-year horizon, the price loss from further hikes is largely recovered within the horizon by reinvesting at higher yields. That makes the starting yield a better guide than any regime average. regime_adjusted (1.43%) draws its 88 late-cycle months from a 1990-2021 sample dominated by secular yield declines, when late-cycle episodes were followed by easing and capital gains. A tightening cycle starting from near-zero rates is a poor match for that history, so I give it no weight. Recession odds of 15-25% are the main upside risk to the estimate: cuts would lift prices but cut reinvestment yields, so over three years the net effect is small (consideration 5).

**Valuation context.** Carry is the return (consideration 1). The mean of DGS1, DGS2 and DGS3 is 1.09%, essentially zero credit loss and a negligible variance add-back, giving 1.11%. In January 2022 the 1-3 year curve slopes steeply upward, roughly from 0.8% at 1 year to 1.4% at 3 years. Roll-down is therefore positive (consideration 4), but the market's priced path of hikes offsets it over the horizon, so I make no explicit roll-down add-on. On its own history the yield is still low (yield_level -0.17). historical_erp (1.46%) is structurally inapplicable at this point: its +1.27% excess return reflects price gains from three decades of falling yields that cannot repeat from a 1% starting yield. bl_equilibrium (0.12%) is a CAPM artefact. A hedge asset with a 2% ETF weight gets a near-zero or negative implied premium, so the 0.12% says little about Treasury carry. I set both to zero rather than let the auto-blend average them in.

**Signal alignment.** The bearish technical signals, trend -0.61 and momentum -0.55, reflect the repricing of the front end in late 2021 and early 2022 ahead of liftoff. That repricing is already captured in the higher starting yield the building block uses, so it confirms the yield-based method rather than arguing for a lower number. Mean reversion (+0.17) and a slightly positive regime fit (+0.06) offset part of it. The macro alignment signals are near zero, as expected for a sleeve whose exposure is to the path of the policy rate. The composite of -0.17 points in the same direction as choosing the starting yield over the higher historical candidates. It does not justify going below the yield, because further hikes are reinvested within the horizon.

**Rationale.** I select yield_building_block alone at 1.11%. Its 0.80 confidence and its starting-yield anchor are the strongest single predictor for a bond held over a horizon near or beyond its duration. The estimate sits inside the [0.12, 1.46] range and slightly above the 0.99% auto-blend. The blend is pulled down by the structurally uninformative BL equilibrium, and the backward-looking historical and regime methods inflate it, so the gap between them is not a reason to blend. Downstream flags: (1) Implied Sharpe. Against today's 0.19% T-bill and 1.61% volatility the ex-ante Sharpe is about 0.57, among the highest in the universe (consideration 2). It is arithmetically correct, but it comes from a small term premium over very low volatility and will make return-optimised PC methods crowd into this sleeve. The current T-bill also understates cash returns over a hiking cycle, so the true premium over cash is smaller than it looks. (2) This is a near-substitute for cash (consideration 3). Large weights in both are effectively one position. (3) The real exposure is reinvestment risk, not price risk (consideration 5). The governing IPS is ratified, so no draft caveat applies.
