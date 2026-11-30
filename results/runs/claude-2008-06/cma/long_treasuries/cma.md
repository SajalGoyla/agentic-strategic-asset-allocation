# CMA — long_treasuries

**Expected return:** 5.25% (3y, nominal, arithmetic)  
**Volatility:** 9.51%  
**Confidence:** medium  
**Selection:** custom_blend — regime_adjusted 20%, yield_building_block 80%  
**Candidate range:** 5.01% to 6.22% (tight); -0.11pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.70 | 0.18 | risk_free_pct +1.64, excess_return_pct +4.06, months +221.00 | +4.06% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.22 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +5.89, unconditional_excess_return_pct +4.27, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.89% a year (all months +4.27%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.01 | 0.80 | yield_pct +4.55, credit_loss_pct -0.00, variance_addback_pct +0.45 | 4.55% starting yield - 0.00% expected credit loss + 0.45% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 5.36 | 0.60 | weight:historical_erp +0.15, weight:regime_adjusted +0.20, weight:yield_building_block +0.65 | Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%. |

## Judgment

**Regime logic.** Stage 1 calls a recession at medium confidence (0.50), with recession probability of 55-75%, but flags energy-driven stagflationary pressure. For the longest-duration nominal sleeve, this is a bet on which surprise dominates. A deflationary growth shock would pull long yields down: at about 16-17 years of duration, a 50bp fall is roughly +8% of price, and convexity adds to the gain. A headline-inflation surprise that forces the Fed to stop easing would hit this sleeve hardest. Exhibit 4 tilts recession judgements toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable here because the full ETF set had not yet listed in 2008. I therefore give the regime-adjusted candidate (6.22%) a 20% weight to reflect the recession tilt. I keep it modest because it rests on only 14 recession months with a credibility weight of 0.19, and the regime label carries an inflation caveat that cuts against the classic flight-to-quality rally.

**Valuation context.** The primary lens is the yield level. DGS20/DGS30 average about 4.55%, which is low against the asset's own post-1980 history (yield_level signal -0.57). At a duration near 16-17 years, the starting yield is a weaker anchor over a 3-year horizon than it would be at a horizon near duration, because a yield move dominates the carry. It is still the only forward-looking and unbiased input available. Term premium assumption: with T-bills at 1.64% after rapid Fed cuts, the 4.55% long yield implies a modestly positive term premium, roughly 1pp above a plausible average short-rate path of about 3-3.5% over 20-30 years. I assume that premium persists and do not bank on further compression. Historical_erp (5.70%) gets zero weight. Its +4.06% excess return was earned during the 1990-2008 secular decline in yields, a repricing tailwind that cannot repeat from a 4.5% start. Adding it to today's abnormally low bill rate only partly offsets that bias. There is no credit loss for Treasuries, so no deduction applies.

**Signal alignment.** Signals are mixed and net mildly bearish (composite -0.16), with no strong directional call. The valuation signal (low yield versus history) and the negative trend (price below its 10-month average after the spring 2008 back-up in yields) argue against reaching for the upper end of the range. Positive 12-1 momentum, relative momentum and the 36-month mean-reversion score reflect the flight-to-quality rally since mid-2007 and a weak 3-year trailing return. They lean the other way. The macro alignment signals are near zero, so measured history does not confirm a reliable recession-rally relationship for this sleeve. I take this as a reason to stay close to the yield anchor rather than lean into the regime candidate. The estimate sits 0.24pp above the yield building block and below the 5.36% auto-blend.

**Rationale.** I set a custom blend of 80% yield_building_block (5.01%) and 20% regime_adjusted (6.22%), for 5.25%, inside the 5.01-6.22% range. Dispersion is tight at 1.21pp, so the choice mostly concerns which inputs are structurally trustworthy. The starting yield is the strongest single predictor for a Treasury with no credit loss, and it carries the bulk of the weight. The regime candidate adds a small recession and deflation-hedge tilt, consistent with Exhibit 4 and with the sleeve's convex, asymmetric payoff in a growth shock. A covariance matrix does not see that convexity, but it does not justify a large adjustment given the stagflation risk. I dropped historical_erp, and implicitly most of the auto-blend's historical component, because its premium comes from a secular yield decline that cannot recur from these levels. Risks: this sleeve is not a safe asset in drawdown terms. The 9.5% volatility understates the tail; a sustained rise in yields of 100bp would cost about 16% of price. Its later 2020-2023 decline exceeded 45%, so portfolios holding it remain subject to the IPS -25% drawdown limit. Confidence is medium. The 3-year horizon is well short of duration, so realised returns will be driven by the direction of the inflation-versus-growth surprise more than by carry. The governing IPS (config/ips.yaml) is ratified.
