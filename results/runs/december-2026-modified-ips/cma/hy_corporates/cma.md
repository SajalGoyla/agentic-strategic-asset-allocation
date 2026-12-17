# CMA — hy_corporates

**Expected return:** 6.37% (3y, nominal, arithmetic)  
**Volatility:** 8.42%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, yield_building_block 80%  
**Candidate range:** 6.03% to 7.98% (tight); -0.32pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 7.98 | 0.30 | risk_free_pct +4.28, excess_return_pct +3.70, months +443.00 | +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.92 | 0.25 | risk_free_pct +4.28, regime_excess_return_pct +2.35, unconditional_excess_return_pct +3.38, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.35% a year (all months +3.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.03 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.75, market_weight_pct +1.09, risk_aversion +2.50 | Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.45 | 0.80 | yield_pct +8.60, credit_loss_pct -2.50, variance_addback_pct +0.35 | 8.60% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY). |
| `auto_blend` | 6.69 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle at low confidence (0.40), with restrictive real rates (monetary policy -0.32), widening HY spreads and a 25-40% recession probability. For high yield this is a credit-cycle question, not a Fed question: duration is about 3-4 years, so spread and default risk dominate. Late-cycle logic tilts toward valuation and regime-aware methods. Here the valuation method is the yield building block. The regime_adjusted candidate cannot do this job, because its conditioning set is the 155 months labelled 'expansion', not late-cycle. Its input is mismatched to the stage-1 regime, so it gets no weight. The regime_fit signal shares the same expansion label and is discounted for the same reason. Recession risk of 25-40% also means realised defaults over the next three years could run above the long-run 4% average. That is a reason to lean slightly below the yield-based figure, not above it.

**Valuation context.** Starting yield-to-worst is 8.60%, high against its own history (yield_level +0.85, credit_spread +0.84). At a 3-year horizon close to the index's 3-4 year duration, starting yield is the dominant predictor of return. The yield building block already nets a 2.50pp expected credit loss, consistent with Key consideration 1 (roughly 4% defaults at 40% recovery is about 2.4pp). I did not subtract it a second time. Key consideration 2 still bites: yield-to-worst understates the call asymmetry. If spreads tighten, issuers refinance and investors keep little of the upside, while the downside stays. The return distribution is therefore left-skewed beyond what the 8.42% volatility shows. Wide spreads compensate for that, but they do not justify reaching above the yield-implied figure.

**Signal alignment.** Valuation signals are strongly positive (+0.84/+0.85) and drive the +0.29 composite. Technicals are negative: trend -0.32, 12-1 momentum -0.23, mean reversion -0.12. The 1-year return of 0.35% is consistent with spreads having widened from tight levels. The macro alignment signals are near zero, adding no directional information. The conflict is the usual late-cycle pattern: carry looks attractive while price action reflects spread widening. I hedge it by not adding the historical premium's upside and by giving 20% to the lower equilibrium estimate. Wide spreads support the yield-based level, and weak trend and recession risk argue against anything above it.

**Rationale.** Governing IPS is ratified. Dispersion is tight (1.95pp). The yield building block (6.45%, confidence 0.80) is the anchor, as the framework prescribes for fixed income at a horizon near duration. It is also the only candidate that explicitly handles Key consideration 1, the credit-loss haircut. I excluded historical_erp (7.98%) for three reasons. First, its 1990-2026 sample rode a secular fall in yields. Second, it reflects the liquid index's cleaner default history, which flatters the asset class (Key consideration 5). Third, it ignores the call-capped upside (Key consideration 2). I excluded regime_adjusted (6.92%) because it conditions on expansion months while the current regime is late-cycle. Black-Litterman (6.03%) gets 20%. Its ETF-AUM weight is only a proxy for market size. Its CAPM logic still captures Key consideration 3: HY correlates 0.72 with US large cap and behaves like equity in a growth shock, so it earns a premium tied to equity-like risk. That tempers the yield figure for late-cycle default and call asymmetry. The blend is 0.8 x 6.45 + 0.2 x 6.03 = 6.37%, inside [6.03, 7.98] and slightly below the 6.69% auto-blend. The auto-blend's 31% combined weight on the two excluded methods is the gap. The 6.37% figure implies about 2.1pp over the 4.28% T-bill, or a Sharpe of about 0.25 at 8.42% volatility, which is plausible for the asset. Confidence is medium: the yield anchor is strong, but the macro regime call is low-confidence and default outcomes over the next three years are path-dependent.
