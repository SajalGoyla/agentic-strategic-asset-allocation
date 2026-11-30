# CMA — long_treasuries

**Expected return:** 2.20% (3y, nominal, arithmetic)  
**Volatility:** 11.88%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, yield_building_block 80%  
**Candidate range:** -0.23% to 5.48% (moderate); -0.74pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.48 | 0.30 | risk_free_pct +0.19, excess_return_pct +5.29, months +384.00 | +5.29% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 5.37 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct +4.85, unconditional_excess_return_pct +5.68, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +4.85% a year (all months +5.68%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | -0.23 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct -0.42, market_weight_pct +1.95, risk_aversion +2.50 | Equilibrium excess return -0.42% at a 1.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.81 | 0.80 | yield_pct +2.10, credit_loss_pct -0.00, variance_addback_pct +0.71 | 2.10% starting yield - 0.00% expected credit loss + 0.71% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 2.94 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** The stage-1 regime is late-cycle with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). For the most rate-sensitive sleeve in the universe (duration about 16-17 years, so roughly 16% of price per 100bp), that is the worst setup for a long-duration nominal bond. The risk to the starting yield is skewed toward a rise as the policy path reprices and inflation stays high. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods. Here the regime_adjusted candidate (5.37%) is really the same 1990-2021 sample as the historical one, conditioned on late-cycle months. It shrinks heavily toward the unconditional premium, and its 'next 3 years' outcomes were earned while yields fell secularly from about 8% to 2%. It does not describe a late-cycle episode that starts at a 2% yield with inflation above 5%, so I gave it zero weight. The valuation-based candidate for a bond is the starting yield, so the regime tilt goes there. I also put a modest weight on the equilibrium view, which reflects the sleeve's role as an equity hedge.

**Valuation context.** The primary lens is the yield level and the term premium. The 20/30-year yield averages about 2.10%, near the bottom of its post-1980 history, and the yield_level signal is -0.60. The T-bill yield is 0.19%, but markets already price several hikes, so the expected average short rate over the bond's life absorbs most of the roughly 190bp curve slope. My assumption is a term premium near zero to slightly negative, in line with model estimates for much of the past decade. That leaves little compensation for duration risk beyond the starting yield. The yield_building_block candidate, 2.81%, is the 2.10% starting yield plus a 0.71pp arithmetic variance add-back, with no credit loss on Treasuries. Over a 3-year horizon, which is well short of a 17-year duration, a rise in yields is not offset by reinvestment. A 50bp rise over the horizon costs roughly 8% of price, about 2.7pp a year. That is why I shade below the yield block rather than above it. Convexity gives a genuine positive asymmetry for large yield falls, a real tail-hedge value that the symmetric covariance does not capture. It does not justify the 5%+ historical figures.

**Signal alignment.** The signals are clearly bearish (composite -0.33). The yield level is low (-0.60), 12-1 momentum is negative (-0.39), relative momentum is weak (-0.22), and the 36-month mean-reversion score is negative (-0.23) after the strong 2019-2020 run. Regime fit is also negative (-0.11). Trend is only marginally positive (+0.05). The macro alignment signals are essentially zero, because the measured correlations with the dimension scores are tiny. The signals therefore confirm the direction of the yield and equilibrium candidates and contradict the backward-looking historical methods. I hedged by setting the estimate below the yield block (2.20% versus 2.81%). I did not go to the equilibrium floor, because signals are short-horizon and the starting yield still dominates 3-year bond returns.

**Rationale.** Final estimate: 2.20%, weighted 80% yield_building_block (2.81) and 20% bl_equilibrium (-0.23); 0.8*2.81 + 0.2*(-0.23) = 2.20. The governing IPS (config/ips.yaml) is ratified.

**Why the yield block anchors.** For a Treasury at a horizon related to duration, the starting yield is the strongest single predictor. It carries the highest confidence (0.80) and there is no credit loss to net out.

**Why the historical methods get zero weight.** I excluded historical_erp (5.48) and regime_adjusted (5.37) as structurally inapplicable in this environment. Their roughly 5% excess returns were earned during a four-decade secular fall in yields from about 8% to 2%, and that cannot repeat from a 2.1% starting point. Including them would add more than 2pp of hindsight return.

**Why the equilibrium view gets 20%.** The bl_equilibrium estimate (-0.23) is near zero because long Treasuries hedge the equity-heavy market portfolio. The ETF-size weight is only a proxy, which is why it gets a minority weight. It does capture two things: investors pay for that hedge through a low or negative term premium, and late-cycle tightening raises the risk of a rise in yields over a 3-year horizon much shorter than the 16-17 year duration.

**Term premium assumption.** I assume a roughly zero term premium, against an expected short-rate path that is rising. Relative to intermediate Treasuries, that means this sleeve earns little extra expected return for much more rate and inflation risk.

**Risk characterisation.** This sleeve is a deflation and growth-shock hedge with convex upside in a sharp rally. It is a poor inflation hedge, with the largest loss in the universe if inflation surprises upward. Despite its 'safe' label it has equity-like drawdown potential: the 2020-2023 decline of over 45% is the scale of risk, against the IPS limit of -25%. The 11.9% volatility understates that tail. The 2.20% estimate implies a Sharpe ratio near 0.17, which is appropriately poor for the risk.

**Confidence.** Medium: the yield anchor is firm, but the size of the rate-path adjustment is a judgment call.
