# CMA — cash

**Expected return:** 3.73% (3y, nominal, arithmetic)  
**Volatility:** 0.62%  
**Confidence:** medium_high  
**Selection:** custom_blend — survey_consensus 40%, yield_building_block 60%  
**Candidate range:** 3.00% to 4.22% (tight); -0.20pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 4.12 | 0.30 | risk_free_pct +4.22, excess_return_pct -0.10, months +443.00 | -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.14 | 0.25 | risk_free_pct +4.22, regime_excess_return_pct -0.08, unconditional_excess_return_pct -0.09, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.08% a year (all months -0.09%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.22 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +0.00, market_weight_pct +3.00, risk_aversion +2.50 | Equilibrium excess return +0.00% at a 3.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 3.00 | 0.50 | survey_pct +3.00, variance_addback_pct +0.00 | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.22 | 0.80 | yield_pct +4.22, credit_loss_pct -0.00, variance_addback_pct +0.00 | 4.22% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.93 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** Stage 1 reads late cycle with stagflationary risk, restrictive real rates (monetary_policy -0.29) and a 20-30% recession probability. For cash this is not a return premium question but a policy-path question: the 3-year return is the average overnight rate over 2027-2029, not today's bill yield. Restrictive policy late in the cycle more often ends in easing than in further tightening, and a recession would bring faster cuts. Above-trend inflation argues against a quick fall, so I assume a gradual glide down from 4.22% rather than a collapse. The regime_adjusted candidate does not capture this. It measures excess return over bills after late-cycle months, which is about zero by construction, and then adds today's 4.22% bill. It holds the rate flat when this regime calls for a declining path.

**Valuation context.** The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF). DTB3 at 4.22% is high against its own history (yield_level +0.61), so cash offers a solid real yield today. A 3-year arithmetic CMA has to average the expected path. Two independent pieces of information are available. The first is the starting yield of 4.22%, the year-1 anchor. The second is the SPF BILL10 median of 3.00%, a 10-year average that implies normalisation toward roughly 3%. A 3-year horizon sits between them, weighted toward the near end. I have no forward curve in the inputs, so I do not claim a market-implied path. The 60/40 blend approximates a path starting near 4.2% and drifting toward the mid-3s by year 3. There is no risk premium, no credit loss and a negligible variance add-back (0.62% vol), so nothing is netted or added beyond the rate path itself.

**Signal alignment.** The composite is +0.41, driven by yield_level (+0.61), trend (+0.52) and momentum (+0.50). For cash these largely restate that bill yields have been elevated, which the 4.22% anchor already reflects. Mean reversion at -0.71 is the more forward-looking signal here: a high 36-month cash return (3y realised 4.37%) tends to revert as policy normalises. It points the same way as the survey. The 1-year realised return of 3.68%, below the 3-year 4.37%, is consistent with the rate path already rolling over. The monetary_policy_alignment of +0.18 reflects cash benefiting from restrictive policy now, not a forecast that policy stays restrictive. On balance the signals support keeping a majority weight on the starting yield while hedging down toward the survey, not adopting either extreme.

**Rationale.** I blend yield_building_block at 60% with survey_consensus at 40%, giving 3.73%, inside the 3.00-4.22% range.

I gave zero weight to historical_erp, regime_adjusted and bl_equilibrium. Each is the current 4.22% T-bill plus an excess return over bills of about zero, which is tautological for the bill asset itself. Weighting them would triple-count today's bill yield. That is exactly what Key consideration 2 warns against: a 3-year CMA must average the expected path, not quote today's yield. The auto-blend's 3.93% inherits that redundancy, putting 78% of its weight on 4.22% restated four ways.

The tight 1.22pp dispersion is not a data problem. It is the gap between today's rate and the long-run consensus rate, which is genuine information about the expected easing path.

Consequences (Key consideration 1): this 3.73% is the risk-free rate for every Sharpe ratio in the pipeline under decision 38. Choosing 3.73% instead of 4.22% raises every other asset's excess return by about 0.5pp, so the cross-asset ranking moves with it. The negative historical Sharpe ratios shown for cash come from a mismatched risk-free series and should not be read as a property of the asset.

Volatility stays at 0.62%, the universe floor. That is why variance-minimising PC methods load heavily on cash when the IPS sets no class floors. The CMA does not cause this, but it should be flagged.

Against the ratified IPS objective of CPI + 3%, 3.73% nominal clears neither that objective nor much beyond above-trend inflation. Cash fails the return objective by construction. Its role is liquidity, funding and optionality, none of which appears in this number.

I rate confidence medium-high. The yield anchor is near-mechanical, but the path assumption (pace of cuts under stagflationary risk) is the main uncertainty: roughly ±0.4pp either side.
