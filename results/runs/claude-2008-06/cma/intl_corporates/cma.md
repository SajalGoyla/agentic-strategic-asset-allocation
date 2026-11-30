# CMA — intl_corporates

**Expected return:** 4.82% (3y, nominal, arithmetic)  
**Volatility:** 7.63%  
**Confidence:** low  
**Selection:** custom_blend — historical_erp 30%, regime_adjusted 70%  
**Candidate range:** 4.64% to 5.23% (tight); -0.07pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.23 | 0.18 | risk_free_pct +1.64, excess_return_pct +3.59, months +221.00 | +3.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.64 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +8.90, unconditional_excess_return_pct +1.63, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: BAMLC0A0CM has no observation by 2008-06-30 |
| `auto_blend` | 4.89 | 0.22 | weight:historical_erp +0.42, weight:regime_adjusted +0.58 | Confidence-weighted average of 2 methods: historical_erp 42%, regime_adjusted 58%. |

## Judgment

**Regime logic.** The stage-1 regime is recession with stagflationary pressure, at medium confidence (0.50) and a 55-75% recession probability. Exhibit 4 tilts toward the regime-adjusted method in a recession, and Black-Litterman is unavailable here. For an unhedged EUR-heavy corporate book, a recession has two effects. European IG spreads widen and downgrades rise, which hurts the credit leg. Eventual ECB and Fed easing helps duration. The ECB is still constrained by energy-driven headline inflation, so that relief comes later in Europe than in the US. The regime candidate rests on only 14 past recession months and has a credibility weight of 0.19. It is therefore mostly the unconditional premium shrunk toward the T-bill, so it is a cautious anchor rather than a strong regime signal. I still prefer it to the full-sample history, because that history did not include a credit-led downturn with the euro at a record high.

**Valuation context.** Bond return is driven mainly by starting yield, but `yield_building_block` is unavailable because the credit-spread input has no point-in-time observation. That proxy would have been the US IG spread (BAMLC0A0CM), standing in for European corporate spreads that are correlated with US spreads but not identical. So no forward-looking yield anchor exists for this decision. The yield_level signal (-0.46) uses only the German 10-year yield. It shows local yields low against their post-1986 history even though corporate spreads have widened. For a USD investor the larger valuation issue is currency: EUR/USD is near 1.57, a record high. Over a 3-year horizon, a reversal in the euro is a larger risk to this unhedged, mostly EUR-denominated position than anything in the credit leg. The historical candidate (5.23%) carries two tailwinds that are unlikely to repeat: the secular fall in European yields since 1990 and the 2002-2008 dollar decline. That is why I give it the smaller weight.

**Signal alignment.** The composite signal is -0.06, close to neutral, and the categories conflict. Momentum is strong (12-1 at +0.52, relative momentum at +0.56). It reflects a 14% trailing year driven mostly by euro appreciation, not by credit or carry, and a 3-year forecast should not extend that. Trend is flat (0.00), which suggests the move is stalling. The macro alignment signals are all near zero because measured correlations with the dimension scores are weak (|r| at or below 0.16). That fits an asset driven first by the dollar and second by credit, not by the US macro dimensions. The valuation signal is negative. Overall the signals do not justify leaning toward the top of the range. They are consistent with a modest tilt below the auto-blend.

**Rationale.** Only two candidates are available, and they span a tight 0.59pp (4.64-5.23%). Both are backward-looking, and both are low-confidence for an unhedged foreign corporate bond. I weight regime_adjusted 70% and historical_erp 30%, giving 4.82%. That is slightly below the 4.89% auto-blend and inside the hard range.

The tilt toward the low end has three reasons. First, the historical premium was earned in a period of falling yields and a weakening dollar. Second, EUR/USD at a record high makes a dollar reversal the main 3-year risk, consistent with key consideration 1 that currency dominates, then credit. Third, a recession implies wider European spreads and higher credit losses.

I have not netted any credit loss explicitly. Neither available candidate subtracts one, and the only spread input would have been the US IG proxy, which is unavailable at this date. Under key consideration 2, the estimate therefore carries no Europe-specific credit view, only a qualitative haircut.

The index is thin and less liquid than LQD (key consideration 4), so its history is noisy. Confidence is low and the tight dispersion should not be read as precision: it reflects two similar historical methods, not agreement between independent approaches.

Under key consideration 5, this estimate should not make the asset look clearly preferable to holding intl_sovereigns and ig_corporates separately. Its currency leg duplicates the former and its credit leg duplicates the latter, and 4.82% at 7.63% volatility gives no reason to prefer it.

The governing IPS (config/ips.yaml) is recorded as ratified for this run.
