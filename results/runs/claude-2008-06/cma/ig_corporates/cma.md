# CMA — ig_corporates

**Expected return:** 5.61% (3y, nominal, arithmetic)  
**Volatility:** 5.21%  
**Confidence:** medium  
**Selection:** custom_blend — regime_adjusted 20%, yield_building_block 80%  
**Candidate range:** 4.23% to 5.90% (tight); +0.38pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 4.23 | 0.18 | risk_free_pct +1.64, excess_return_pct +2.59, months +221.00 | +2.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.46 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +5.03, unconditional_excess_return_pct +2.30, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.03% a year (all months +2.30%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.90 | 0.56 | yield_pct +5.86, credit_loss_pct -0.10, variance_addback_pct +0.14 | 5.86% starting yield - 0.10% expected credit loss + 0.14% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 5.23 | 0.41 | weight:historical_erp +0.19, weight:regime_adjusted +0.25, weight:yield_building_block +0.56 | Confidence-weighted average of 3 methods: historical_erp 19%, regime_adjusted 25%, yield_building_block 56%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50). That pulls the two legs of an IG return in opposite directions. Exhibit 4's recession tilt is toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable before 2010, so the regime tilt runs through regime_adjusted. Its +5.03% post-recession excess return is supportive: after past recessions IG gained from falling Treasury yields and re-tightening spreads. But it rests on only 14 months, carries a 0.19 credibility weight, and its headline 4.46% is held down by today's unusually low 1.64% T-bill, so it cannot carry much weight on its own. For the Treasury leg, a recession argues for lower yields and duration gains. Energy-driven inflation limits further Fed easing, though, so I take no strong duration view. For the spread leg, recessions bring downgrades and further mark-to-market widening, and an 8-year-duration asset over a 3-year horizon does not fully earn its starting yield if spreads widen first. The 20% weight on regime_adjusted is in effect a ~0.3pp haircut to the starting yield for that recession credit risk.

**Valuation context.** Treasury leg versus spread leg (consideration 1): the ~5.9% starting yield splits into roughly 4% of Treasury yield at the index's ~8-year duration and roughly 2pp of spread. My view is mostly about the spread leg. Credit spreads in mid-2008 are wide by post-1990 standards. Under consideration 4, wide spreads are where the forward return is, which supports anchoring on the yield rather than on backward-looking averages. The yield_level signal (-0.39) reads BAA as low against a history that runs back to 1980's double-digit yields. That is a long-history artifact rather than evidence of rich credit, so I give it little weight. Three things argue for shading below the full 5.90% yield_building_block figure:
- (a) the yield is a proxy (mean of WRDS investment-grade yields), not the iBoxx index yield;
- (b) the 0.10% expected credit loss is a through-the-cycle figure that looks light entering a recession;
- (c) the index's drift toward BBB (consideration 3) raises downgrade and forced-selling losses beyond pure default.
I did not subtract credit loss a second time. The haircut is modest because IG spread is mostly illiquidity and mark-to-market compensation, not default loss (consideration 2).

**Signal alignment.** The composite (-0.16) is mildly bearish and internally split. Trend (-0.52) and 12-1 momentum (-0.11) reflect the credit sell-off already under way. That is consistent with near-term spread widening risk and supports the shading below the full starting yield. Mean reversion (+0.71) points the other way: three years of weak returns (2.7% annualised) and wide spreads have historically preceded recovery, which argues against cutting further toward the historical candidates. The macro alignment signals are near zero, because IG's measured link to the regime dimensions is weak. Net, the signals support a modest hedge against the yield-based estimate rather than overturning it.

**Rationale.** For fixed income at a horizon near duration, yield_building_block is the strongest single candidate, and I anchor on it at 80% weight. I deliberately reject the auto-blend's 44% combined weight on the two historical methods:
- historical_erp (4.23%) adds a 1990-2008 excess return, earned during a secular fall in yields and on a higher-quality index (consideration 3), to an abnormally low T-bill. It therefore misreads a steep curve and is given zero weight.
- regime_adjusted keeps 20% as a deliberate haircut. It stands in for recession-era downgrade and mark-to-market risk that the 0.10% expected credit loss and a proxy yield do not capture.
The result is 0.8 x 5.90 + 0.2 x 4.46 = 5.61%. This sits within the [4.23, 5.90] range, about 0.3pp below the starting yield and 0.4pp above the auto-blend. The view is mainly about the spread leg: spreads are wide enough to pay for further widening risk, but not risk-free over a 3-year horizon shorter than the ~8-year duration. With 5.21% volatility the implied premium over bills is healthy. Per consideration 5, this asset's correlation with equities rises in stress (0.58 with US large cap), so portfolio construction should not treat this return as a Treasury-like hedge. Governing policy is config/ips.yaml, which is ratified. Confidence is medium: tight dispersion and a strong yield anchor, offset by a proxy yield and a recession call held at only 0.50 confidence.
