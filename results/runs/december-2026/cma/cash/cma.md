# CMA — cash

**Expected return:** 3.70% (3y, nominal, arithmetic)  
**Volatility:** 0.62%  
**Confidence:** medium_high  
**Selection:** custom_blend — survey_consensus 45%, yield_building_block 55%  
**Candidate range:** 3.00% to 4.28% (tight); -0.27pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 4.18 | 0.30 | risk_free_pct +4.28, excess_return_pct -0.10, months +443.00 | -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.18 | 0.25 | risk_free_pct +4.28, regime_excess_return_pct -0.10, unconditional_excess_return_pct -0.09, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.28 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +0.00, market_weight_pct +3.26, risk_aversion +2.50 | Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 3.00 | 0.50 | survey_pct +3.00, variance_addback_pct +0.00 | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.28 | 0.80 | yield_pct +4.28, credit_loss_pct -0.00, variance_addback_pct +0.00 | 4.28% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.97 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** Late-cycle with restrictive policy (monetary_policy -0.32) and a 25-35% recession probability means the 4.28% bill yield is a starting point, not a 3-year average. Restrictive policy is what late cycles end by easing: either a soft-landing glide toward neutral or faster recession cuts. Both pull the 3-year average overnight rate below today's bill. Key consideration 2 requires averaging the expected path, so the spot yield alone overstates the horizon return. The regime_adjusted candidate is also built on months labelled 'expansion', not the stage-1 late_cycle call. That label mismatch, plus the fact that it is just spot T-bill plus a ~0 premium, means it adds no regime information. I gave it zero weight.

**Valuation context.** Cash has no valuation in the equity sense. Its lens is the policy path. yield_building_block (4.28%, the DTB3 mean) is today's rate and is the right anchor for the first part of the horizon. survey_consensus (SPF BILL10, 3.00%) is a 10-year average and sits near a neutral terminal rate. A 3-year path from a restrictive 4.28% toward roughly 3% averages somewhere between them, nearer the start than the end. historical_erp, regime_adjusted and bl_equilibrium are each 4.28% T-bill plus an excess return of about zero, since cash has no premium over itself. Weighting them would triple-count the spot yield, as the auto-blend does: that is why it puts ~67% effective weight on the spot rate. I excluded them. The 1.28pp dispersion is not a data problem. It is a horizon mismatch between a spot rate and a decade-long average, and the blend resolves it explicitly.

**Signal alignment.** yield_level (+0.62) and monetary_policy_alignment (+0.20) confirm that bills currently pay a high yield, because policy is restrictive. That supports keeping substantial weight on the starting yield. mean_reversion (-0.71) flags that the 3-year realised return (4.37%) is stretched against cash's own history. For a T-bill that can only mean rate normalisation, which is consistent with averaging below spot. Momentum and trend (+0.50/+0.52) say only that the accrual is smooth; they carry no forecasting information for a bill. On balance the signals hedge rather than contradict a path-averaged estimate a little below today's yield.

**Rationale.** Final 3.70% = 0.55 x yield_building_block 4.28% + 0.45 x survey_consensus 3.00%. This approximates the average overnight rate along a path that starts restrictive and drifts toward neutral over three years, as key consideration 2 requires. There is no risk premium to estimate. I set the three 'T-bill + ~0 excess' methods to zero weight because they duplicate the spot yield rather than add independent views. This places the estimate 27bp below the 3.97% auto-blend. That is deliberate and consequential. Under decision 38 this number is the pipeline's risk-free rate, so lowering it raises every other asset's Sharpe ratio, by about 0.27pp divided by that asset's volatility. It also keeps cash from being treated as strictly dominated by return-optimisers. Volatility stays at 0.62%, the universe floor. That is why variance-minimising PC methods without IPS floors pile into cash (62-92% in four candidates); the CMA is not the cause, but reviewers should read those allocations with this in mind. Against the ratified IPS, cash at 3.70% nominal cannot clear CPI + 3% in any ordinary inflation state. It fails the return objective by construction. Its role is as the funding and liquidity account: optionality and meeting obligations without forced selling, which no expected-return figure captures. Confidence is medium-high: the first year is nearly mechanical, while the pace of easing in years 2-3 is the main uncertainty.
