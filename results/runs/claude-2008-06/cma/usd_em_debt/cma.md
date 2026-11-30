# CMA — usd_em_debt

**Expected return:** 11.31% (3y, nominal, arithmetic)  
**Volatility:** 16.42%  
**Confidence:** low  
**Selection:** single_method — historical_erp 100%  
**Candidate range:** 11.31% to 13.02% (tight); -1.07pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 11.31 | 0.15 | risk_free_pct +1.64, excess_return_pct +9.67, months +180.00 | +9.67% mean excess return over T-bills across 180 months since 1993-06, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 13.02 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +13.31, unconditional_excess_return_pct +10.92, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +13.31% a year (all months +10.92%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: BAMLEMCBPIEY has no observation by 2008-06-30 |
| `auto_blend` | 12.38 | 0.21 | weight:historical_erp +0.38, weight:regime_adjusted +0.62 | Confidence-weighted average of 2 methods: historical_erp 37%, regime_adjusted 62%. |

## Judgment

**Regime logic.** The stage-1 call is recession with stagflationary pressure (confidence 0.50, recession probability 55-75%), so the Exhibit 4 default would tilt toward regime-adjusted. Consideration 4 overrides that here. EMBI history starts in 1993, and the regime candidate rests on only 14 recession-labelled months, essentially the 2001 episode, with a credibility weight of 0.19. The 13.31% forward excess return after those months reflects 2002-2005, when EM sovereign spreads compressed from distressed levels toward record tights. That is a one-off repricing, not a recession pattern that can be repeated from mid-2008. The two legs of a recession pull in opposite directions (consideration 3). On the rate leg, a duration near seven years gains if Treasury yields fall as the Fed eases, though energy-driven inflation limits how far easing can go. On the spread leg, a growth shock and tighter dollar funding for EM issuers widen spreads (consideration 1). Sovereign stress is also political, not statistical, so restructuring risk does not fall neatly out of a default-times-recovery calculation (consideration 2). The spread leg dominates the downside, which argues against the higher regime-conditioned figure.

**Valuation context.** No forward-looking valuation candidate exists. yield_building_block is unavailable because the EM corporate yield (BAMLEMCBPIEY) has no observations by 2008-06-30, and the equity-valuation methods do not apply. The only valuation evidence is the signal layer, and its yield_level score (-0.57) uses DGS10, the US Treasury leg, not an EM spread. Its spread inputs are also proxied by US IG (consideration 5), so I relied on neither an EM spread nor the EM yield method. Roughly, a ~4% 10-year Treasury plus a mid-2008 EMBI spread of a few hundred bp implies a starting yield well below both candidates. Both backward-looking figures embed 1993-2008 spread compression and a secular fall in Treasury yields, so the headline numbers overstate the return a starting yield would support. I cannot go below the 11.31% floor, so I take the floor.

**Signal alignment.** The composite signal is -0.24, bearish, which supports the low end of the range. Momentum (-0.26) and trend (-0.17) are negative as spreads started to widen into the 2008 credit stress. Low Treasury yields against their history (-0.57) leave limited rate-leg cushion. The positive mean-reversion score (+0.58) mainly reflects the strong 36-month run (9.2% a year at about 5% volatility), not cheapness. The macro alignment signals are near zero because measured correlations with the dimension scores are weak. The signals do not support the regime-adjusted upside, so I hedge toward the historical floor rather than the 12.38% blend.

**Rationale.** Dispersion is tight (1.70pp), but both available candidates look backward and share the same bias. The 1993-2008 sample captured the post-Brady repricing and falling US yields, neither of which can repeat from mid-2008 starting levels. The regime-adjusted candidate is thin, with 14 recession months, credibility 0.19 and the shortest history in the universe, and its figure is driven by the 2002-05 spread rally. Under consideration 4 I give it zero weight rather than the 62% the auto-blend assigns. With the yield building block unavailable (no EM spread observation yet), the floor of the permissible range, historical_erp at 11.31%, is the closest available approximation to a yield-anchored estimate. Even so, it likely overstates a carry-based return, so confidence is low. Volatility stays at the covariance figure of 16.42%, which includes the 1998 Russia episode. That is far above the trailing 5-year 6.5% and appropriate for a recession with dollar-funding stress. Governing IPS status: ratified.
