# CMA — commodities

**Expected return:** 5.61% (3y, nominal, arithmetic)  
**Volatility:** 19.10%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 20%, historical_erp 40%, regime_adjusted 40%  
**Candidate range:** 4.56% to 6.54% (tight); -0.11pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.54 | 0.50 | risk_free_pct +4.03, excess_return_pct +2.51, months +441.00 | +2.51% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 4.56 | 0.40 | risk_free_pct +4.03, regime_excess_return_pct -0.49, unconditional_excess_return_pct +3.17, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.17%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 5.87 | 0.40 | risk_free_pct +4.03, implied_excess_return_pct +1.84, market_weight_pct +0.11, risk_aversion +2.50 | Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 5.72 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls a marginal expansion at the late-cycle boundary, with sticky above-trend inflation, but only at low confidence (0.35). It also puts recession probability at 20-30%. For commodities this cuts both ways. Late-cycle, inflation-heavy phases are historically where an energy-weighted futures basket does best, which argues against leaning fully on regime_adjusted. That method's -0.49% forward excess return after expansion months is also conditioned on a label the macro view itself holds weakly. Against that, the forward-looking construction (3 years after each expansion month) captures what tends to follow broad expansions for commodities, including the 2008 and 2014-15 collapses, and a 20-30% recession probability is a real downside for a growth-positive, oil-dominated asset. I therefore give regime_adjusted equal weight with the historical premium rather than discounting it. The credibility weighting already shrinks it toward the +3.17% unconditional premium.

**Valuation context.** Per key consideration 5, commodities have no yield or earnings, so no valuation anchor exists. Inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are correctly unavailable, and nothing here is cheap or expensive in a cash-flow sense. The closest substitutes are curve shape, inventories and marginal cost, and we have no sourced curve or inventory data, so I make no roll-yield or backwardation claim. On key considerations 1 and 2: the historical_erp candidate is built from the fund/index total-return series, so it already embeds roll yield and collateral, not spot appreciation. The oil and copper spot series enter only the signal layer and were not used to raise the estimate. Because T-bills are 4.03% today, the collateral leg is mechanically higher than its post-1990 average. The excess-return-plus-current-T-bill construction handles that correctly. On key consideration 4, the basket is largely an oil position, so its equity-beta-driven Black-Litterman premium is a weak description of its risk. That premium also rests on a 0.1% ETF market weight, a thin proxy for asset-class size. I cut its weight from the blend's 31% to 20%.

**Signal alignment.** The composite is +0.34, but it is almost entirely technical. The 1-year return is +48%, relative momentum ranks first of 18 (+1.00), trend is +0.56 and 12-1 momentum is +0.67. The macro alignment signals are near zero, and inflation alignment is only +0.01 despite this being the most inflation-sensitive asset in the universe. Momentum in commodity futures decays well inside a 3-year horizon. The 36-month mean-reversion signal (-0.42) flags that the run is stretched and that the recent 13-14% 3- and 5-year returns are unlikely to repeat. I therefore do not chase the signals toward the 6.54% top of the range. I hedge against them by keeping the regime-adjusted figure at full equal weight, which lands slightly below the auto-blend.

**Rationale.** The final estimate is 5.61%, a custom blend of 40% historical_erp (6.54), 40% regime_adjusted (4.56) and 20% bl_equilibrium (5.87). That is within [4.56, 6.54] and 0.11pp below the 5.72% auto-blend.

Dispersion is tight (1.98pp), so the choice matters little numerically. The adjustments are deliberate but small:
- Black-Litterman is down-weighted because its premium comes from a 0.1% ETF-size weight and CAPM covariance with an equity-heavy market. This is a poor fit for an oil-dominated basket.
- Historical and regime-adjusted are set equal. The low-confidence regime call is roughly offset by the post-rally mean-reversion risk and the 20-30% recession probability.

None of the candidates uses spot price appreciation as the return history, so the roll trap in key consideration 2 does not inflate the number.

At 19.1% volatility, the estimate implies a Sharpe of about 0.08, consistent with the roughly 0.09 ex-ante figure in key consideration 3. The case for holding commodities should be made as an inflation hedge, not a return case, and the estimate deliberately takes no credit for the strong momentum.

Confidence is low:
- there is no valuation anchor;
- only three historical or equilibrium candidates exist;
- the regime call is weak.

Governing policy is config/ips.yaml, which the header records as ratified.
