# CMA — cash

**Expected return:** 2.11% (3y, nominal, arithmetic)  
**Volatility:** 0.47%  
**Confidence:** medium  
**Selection:** custom_blend — survey_consensus 20%, yield_building_block 80%  
**Candidate range:** 1.56% to 4.00% (tight); -0.19pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 1.56 | 0.18 | risk_free_pct +1.64, excess_return_pct -0.08, months +221.00 | -0.08% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 1.58 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct -0.04, unconditional_excess_return_pct -0.06, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged -0.04% a year (all months -0.06%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 4.00 | 0.50 | survey_pct +4.00, variance_addback_pct +0.00 | SPF median BILL10 4.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 1.64 | 0.80 | yield_pct +1.64, credit_loss_pct -0.00, variance_addback_pct +0.00 | 1.64% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 2.30 | 0.57 | weight:historical_erp +0.11, weight:regime_adjusted +0.14, weight:survey_consensus +0.29, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 puts us in recession with 55-75% recession odds, a +0.27 monetary-policy score and stagflationary energy pressure. For cash the regime matters only through the policy path. A recession with deteriorating financial conditions (-0.56) argues for policy held at or below today's level for at least the first year. Headline inflation limits further cuts and rules out a fast move back to neutral. Over a 3-year horizon the realistic path is a low first year and partial normalisation in years two and three as growth recovers. The average therefore sits modestly above today's 1.64% bill yield and well below a full return to a 4% neutral rate. The regime_adjusted candidate rests on only 14 recession months at 0.19 credibility, and it is just today's T-bill plus a near-zero excess return. It adds no independent information about the path, so I give it no weight.

**Valuation context.** The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF), not a premium. Key consideration 2 says there is no risk premium to estimate: the CMA is the expected average bill rate over three years. Today's 1.64% bill yield is low against its own history (yield_level -0.60), and the effective funds rate sits slightly above it, which reflects flight-to-quality demand for bills. The SPF BILL10 figure of 4.00% is a 10-year average. It embeds full normalisation to a neutral rate, so as a 3-year forecast it is horizon-mismatched rather than wrong. That mismatch is the whole of the 2.44pp dispersion, which is a horizon problem, not a data error or genuine disagreement about the asset. historical_erp and regime_adjusted are mechanically today's T-bill plus about -0.06%. Weighting them alongside yield_building_block would triple-count the spot yield and treat the curve as flat for three years. I excluded them on that basis, not for being wrong.

**Signal alignment.** The composite of -0.34 is driven by trend (-0.53), yield_level (-0.60) and monetary-policy alignment (-0.23). These signals say the same thing: bill returns are falling because policy has eased sharply, and the near-term carry is low. That supports anchoring heavily on the low starting yield rather than on the 10-year survey. The modest mean-reversion signal (+0.12) and the stagflation caveat in the macro view are the only reasons to allow some rebound in later years. I take them up through a small survey weight rather than a larger tilt. The signals confirm the downward lean and give no reason to go higher than a partial-normalisation path.

**Rationale.** Final estimate: 2.11%, weighting yield_building_block 80% and survey_consensus 20%. Today's 1.64% bill yield is the right anchor for the recession-dominated near term. A 3-year CMA must average the expected path rather than quote spot (key consideration 2). The 20% survey weight stands in for partial normalisation in years two and three without importing the full 10-year neutral rate. historical_erp and regime_adjusted get zero weight because they restate the spot yield. I depart from the 2.30% auto-blend because it gives the 10-year survey 29% and adds the spot yield three times through near-duplicate methods, which is both too high and conceptually muddled. Volatility of 0.47% is the universe floor (key consideration 3). Variance-minimising PC methods will gravitate to cash absent IPS floors; that is a property of the asset, not of this CMA. This number is also the pipeline's risk-free rate (key consideration 1), so a deliberately unexaggerated 2.11% sets the Sharpe denominator for all eighteen assets. An inflated figure would understate every risky asset's risk-adjusted return. At roughly 2% nominal with energy-driven headline inflation, cash cannot meet the CPI + 3% objective under the ratified IPS (key consideration 4). Its role is funding and liquidity optionality, especially valuable in a recession with tightening financial conditions, and that value does not show in an expected-return figure (key consideration 5). Confidence is medium rather than high: the policy path in a recession with stagflationary pressure is genuinely uncertain in both directions.
