# CMA — us_large_cap

**Expected return:** 7.85% (3y, nominal, arithmetic)  
**Volatility:** 13.62%  
**Confidence:** medium  
**Selection:** custom_blend — historical_erp 15%, implied_erp_cape 25%, inverse_gordon 10%, regime_adjusted 30%, survey_consensus 20%  
**Candidate range:** 6.89% to 11.74% (moderate); -0.74pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 7.97 | 0.31 | risk_free_pct +1.64, excess_return_pct +6.33, months +221.00 | +6.33% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.89 | 0.40 | risk_free_pct +1.64, regime_excess_return_pct +3.66, unconditional_excess_return_pct +5.62, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +3.66% a year (all months +5.62%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 11.74 | 0.60 | dividend_yield_pct +1.82, net_buyback_yield_pct +2.77, real_growth_pct +2.75, inflation_pct +2.50, valuation_change_pct +0.97, variance_addback_pct +0.93 | 1.82% dividends +2.77% net buybacks + 2.8% real growth + 2.5% inflation +0.97% valuation change + 0.93% variance add-back (net payout from WRDS 2008-05; CAPE 23.4 reverting to 25.7 over 10y). |
| `implied_erp_cape` | 7.71 | 0.50 | earnings_yield_pct +4.28, inflation_pct +2.50, variance_addback_pct +0.93 | 4.28% real earnings yield (1/CAPE, CAPE 23.4) + 2.5% expected inflation + 0.93% variance add-back. |
| `survey_consensus` | 7.43 | 0.50 | survey_pct +6.50, variance_addback_pct +0.93 | SPF median STOCK10 6.50% a year over 10 years + 0.93% variance add-back. |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 8.59 | 0.48 | weight:historical_erp +0.13, weight:regime_adjusted +0.17, weight:inverse_gordon +0.26, weight:implied_erp_cape +0.22, weight:survey_consensus +0.22 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 17%, inverse_gordon 26%, implied_erp_cape 22%, survey_consensus 22%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure, at medium confidence (0.50, recession probability 55-75%). Growth and financial conditions are both deeply negative, and energy-driven headline inflation limits further Fed easing. For an asset with Growth (+) and Inflation (-) sensitivity, that is the worse combination: earnings face both a demand hit and margin pressure from input costs. Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman. BL is unavailable before 2010, so regime_adjusted takes the largest single weight (30%). I stop short of more because it rests on only 14 past recession months, with a credibility weight of 0.19. Its 3.66% post-recession premium is shrunk most of the way to the unconditional one, so it is a direction more than a precise number. Medium regime confidence argues against going all the way to the 6.89% floor.

**Valuation context.** CAPE of 23.4 sits slightly below the post-1990 anchor of 25.7 but well above the long-run 1881 median of about 16.6. Whether US large caps look cheap therefore depends on the anchor. The Gordon candidate's +0.97pp valuation tailwind depends entirely on the generous post-1990 anchor; against the long-run median it would be a headwind. The 4.28% real earnings yield behind implied_erp_cape uses 10-year average earnings, so it is less exposed to the current earnings collapse than a trailing P/E, and I give it a full quarter of the weight. On key consideration 4, buybacks are a genuine return component, and the Gordon build correctly uses net payout. However, the 2.77% net buyback yield is a trailing WRDS figure from 2008-05 that reflects the 2006-07 buyback peak. Buybacks are discretionary and are the first cash use cut in a recession, especially by the financials that led them. The 2.75% SPF real-growth input is also optimistic for a 3-year window that opens in recession. For these reasons I cut Gordon's weight from 26% in the auto-blend to 10%, rather than treating its 11.74% headline as the asset's expected return.

**Signal alignment.** The composite signal is mildly bearish at -0.09. Technicals are clearly negative: 12-1 momentum -0.59, relative momentum -0.56, trend -0.39. The macro alignments are small negatives, because the measured correlations with the dimension scores are weak. Only mean reversion (+0.21) and CAPE (+0.16) lean positive, and they reflect a weak trailing 10-year return and a CAPE below its post-1990 norm, not improving fundamentals. The signals therefore confirm the methods clustered at 6.9-8.0% rather than the Gordon outlier, which supports pulling the estimate below the 8.59% auto-blend. They are not strong enough to justify sitting at the regime-adjusted floor. On consideration 5, the weak dollar of mid-2008 is a tailwind to the roughly 40% of revenue earned abroad. That partly offsets the domestic slowdown, but the index's return sign should not be read as an earnings sign.

**Rationale.** Final estimate: 7.85%, a custom blend of regime_adjusted 30%, implied_erp_cape 25%, survey_consensus 20%, historical_erp 15% and inverse_gordon 10%. This is 0.74pp below the auto-blend and inside the [6.89, 11.74] range. With a 1.64% T-bill, it implies an arithmetic premium of about 6.2% and a Sharpe ratio near 0.46 at 13.62% volatility. That is a full equity premium, appropriate when entering a downturn with valuations near average, without assuming the buyback-inflated Gordon build holds through a recession.

The main adjustment is cutting the Gordon weight. Its net payout yield is a cyclical peak, and its growth and valuation-reversion inputs are generous for a 3-year recession-start horizon. The other four methods agree within about 1pp of each other, which is the real signal here.

historical_erp gets only 15% because its 1990-2008 sample includes the late-1990s re-rating.

survey_consensus is a fresh SPF read and a 10-year view; it anchors the middle.

On the key considerations:
- (1) As 60% of the IPS benchmark, this estimate drives tracking-error figures across the pipeline, another reason to avoid a large departure from the method cluster.
- (2-3) Concentration and technology dominance are weaker in 2008 than the asset file describes. The index is then heavier in financials and energy, which raises its exposure to the credit-led recession now under way rather than to real-yield duration risk.

Confidence is medium: dispersion is moderate, the regime call is only medium-confidence, and the recession-conditional evidence is thin.

The governing IPS (config/ips.yaml) is ratified for this run.
