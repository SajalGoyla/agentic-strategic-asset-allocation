# CMA — short_treasuries

**Expected return:** 4.70% (3y, nominal, arithmetic)  
**Volatility:** 1.69%  
**Confidence:** high  
**Selection:** custom_blend — bl_equilibrium 15%, yield_building_block 85%  
**Candidate range:** 4.03% to 4.88% (tight); +0.05pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 4.88 | 0.30 | risk_free_pct +4.03, excess_return_pct +0.85, months +441.00 | +0.85% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 4.79 | 0.25 | risk_free_pct +4.03, regime_excess_return_pct +0.79, unconditional_excess_return_pct +0.69, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.79% a year (all months +0.69%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 4.03 | 0.40 | risk_free_pct +4.03, implied_excess_return_pct +0.00, market_weight_pct +1.56, risk_aversion +2.50 | Equilibrium excess return +0.00% at a 1.6% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.82 | 0.80 | yield_pct +4.81, credit_loss_pct -0.00, variance_addback_pct +0.01 | 4.81% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 4.65 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** The stage-1 regime is marginal expansion at the late-cycle boundary, held at low confidence (0.35), with recession probability at 20-30% and monetary policy scoring -0.22. For a 1-3 year Treasury sleeve the regime matters mainly through reinvestment, not price. With duration near two years, much of the portfolio rolls into new paper within the 3-year horizon. If the late-cycle boundary tips into easing, those rolls happen at lower yields. That is the sleeve's real exposure (key consideration 5), even though falling rates would lift its price in the short run. The regime_adjusted candidate (4.79%) shows that past expansion months were followed by excess returns close to the unconditional figure, so it adds little beyond the yield. At 0.35 confidence the regime label is too uncertain to justify leaning on a regime-conditioned history. I therefore treat regime mainly as a reason for a modest downward haircut to the starting yield for reinvestment risk, not as a separate return source.

**Valuation context.** Carry is almost the whole return (key consideration 1). The starting yield, the mean of DGS1, DGS2 and DGS3, is 4.81%. With zero credit loss and a negligible variance add-back, that gives the 4.82% yield_building_block, the strongest single candidate at a horizon close to duration. The 1-3 year yields sit about 78bp above the 4.03% T-bill, so the very front of the curve slopes up. Roll-down is therefore positive today (key consideration 4) and is not counted in the yield-only figure, which partly offsets the reinvestment haircut. The yield_level signal (+0.73) confirms that yields are high against their own history. historical_erp (4.88%) gets zero weight because its 0.85pp excess return was earned during the secular fall in yields from 1990 to 2026, which carried capital gains that are not repeatable from here. regime_adjusted is dropped for the same reason and because it adds nothing distinctive. bl_equilibrium (4.03%) is a CAPM artifact: a high-quality hedge asset in an equity-heavy ETF market portfolio gets roughly zero equilibrium premium. It is not a literal forecast, but I keep a 15% weight as an explicit, bounded allowance for reinvestment risk if the Fed eases within the horizon.

**Signal alignment.** The composite is +0.17, but the valuation signal dominates economically: yield_level at +0.73 is the best-documented predictor of short bond returns. It supports anchoring on the starting yield. The technical signals are negative: mean_reversion -0.52, trend -0.38 and relative_momentum -0.33. These reflect a recent run in price and weak relative performance, and they carry little information about a carry-driven 3-year return. The macro alignment signals are all near zero (|score| ≤ 0.05), consistent with a low-beta asset. regime_fit at -0.24 mildly agrees with the small downward tilt from the pure yield. Overall the signals confirm the yield anchor and justify, at most, a modest haircut. They do not support departing materially from it.

**Rationale.** Final estimate: 4.70%, a custom blend of 85% yield_building_block (4.82%) and 15% bl_equilibrium (4.03%), within the tight 4.03-4.88% range.

Why the yield anchor: per the fixed-income guidance and key consideration 1, the starting yield is the strongest predictor over a horizon near duration, and this is one of the most reliable CMAs in the universe.

Why the haircut: the 12bp reduction is not a valuation view. It is a specific allowance for reinvestment risk over three years given a late-cycle, easing-leaning backdrop. Positive roll-down from today's upward slope partly offsets it, which is why the haircut is small.

Methods excluded:
- historical_erp: inflated by 35 years of falling yields.
- regime_adjusted: low regime confidence, and it is redundant with the yield.

Sharpe flag for downstream agents (key consideration 2): at 4.70% against a 4.03% T-bill and 1.69% volatility, the implied ex-ante Sharpe is about 0.40, down from about 0.47 at the pure yield figure. On the universe-wide inputs it was about 0.52 against 0.39 for the next best. Even so, it is likely still among the highest in the universe, because a small term premium divided by very low volatility gives a large ratio. Return-optimising PC methods will tend to crowd into this sleeve. That allocation should be read as a near-cash position, not as diversification.

Cash overlap (key consideration 3): short_treasuries is a near-substitute for cash, highly correlated with it. Large combined weights in both amount to one position.

Policy standing: the governing IPS is reported as ratified for this run.
