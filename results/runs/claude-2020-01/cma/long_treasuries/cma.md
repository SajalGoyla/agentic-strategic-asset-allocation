# CMA — long_treasuries

**Expected return:** 2.69% (3y, nominal, arithmetic)  
**Volatility:** 11.78%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 10%, regime_adjusted 5%, yield_building_block 85%  
**Candidate range:** 1.23% to 6.74% (moderate); -0.86pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.74 | 0.30 | risk_free_pct +1.54, excess_return_pct +5.20, months +360.00 | +5.20% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 6.32 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct +4.52, unconditional_excess_return_pct +5.35, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +4.52% a year (all months +5.35%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.23 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct -0.31, market_weight_pct +2.28, risk_aversion +2.50 | Equilibrium excess return -0.31% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.65 | 0.80 | yield_pct +1.96, credit_loss_pct -0.00, variance_addback_pct +0.69 | 1.96% starting yield - 0.00% expected credit loss + 0.69% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 3.55 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** The stage-1 call is a mature expansion prolonged by the 2019 Fed cuts, with a flat curve and a 20-30% recession probability, at only medium confidence (0.50). For the longest-duration sleeve this is a two-sided setup. If the expansion holds and inflation (score +0.52) firms, a rise in long yields costs roughly 16% of price per 100bp. If the goods-sector soft patch turns into a downturn, the deflation-hedge role and positive convexity pay off disproportionately. Regime logic does not justify the backward-looking methods: regime_adjusted (6.32%) inherits the same 1990-2019 secular yield decline as historical_erp, because every expansion in that sample also had falling yields. I give it only a token 5% weight, standing in for the late-cycle recession tail and convexity optionality that a symmetric covariance matrix misses. I keep historical_erp at zero.

**Valuation context.** Valuation is the decisive input and it is stretched. DGS20/DGS30 average about 1.96%, near the bottom of their history, and the yield_level signal sits at -0.73. Over a long horizon the starting yield is the dominant predictor of bond return. The 3-year horizon is much shorter than the roughly 17-year duration, though, so yield changes over the window can swamp carry in either direction, which is why confidence is only medium. On the term premium (Key consideration 4): the T-bill is 1.54%, so a 1.96% long yield implies a term premium of only about +0.3-0.4%. Model estimates of the term premium have been near zero or negative for much of the past decade. I assume a small, roughly zero to slightly positive term premium. That is consistent with the yield anchor and with Black-Litterman's slightly negative equilibrium excess return (-0.31%), which reflects long Treasuries' hedging value against an equity-heavy market. The +5.2% historical excess return would require yields to fall a further several hundred basis points from under 2%. That is not repeatable, so historical_erp is excluded rather than averaged in.

**Signal alignment.** The composite signal is mildly bearish at -0.21, and its parts conflict. Strong 12-1 momentum (+0.51) and relative momentum (+0.33) reflect the 2019 rally (1y return +14%), which simply moved the starting yield lower and the forward return with it. Trend (-0.13) is already fading, and the macro alignment signals are essentially zero. The valuation signal (-0.73) is the one with a structural link to forward bond returns. It argues against tilting above the yield anchor, and it is why the blend sits near 2.65% rather than drifting toward the auto-blend's 3.55%. The small Black-Litterman weight hedges toward the low end. The 5% regime weight keeps a modest nod to the recession and deflation upside. These two roughly offset, leaving the estimate a few basis points above the pure yield candidate.

**Rationale.** I anchor on yield_building_block (85%, 2.65%: 1.96% starting yield, zero credit loss, 0.69pp variance add-back), the strongest candidate for a default-free Treasury per the fixed-income guidance. Black-Litterman gets 10% (1.23%), reflecting a near-zero or negative term premium and the CAPM hedge discount. Regime_adjusted gets 5% (6.32%), a small allowance for convexity and late-cycle deflation-shock optionality. The result is 0.85×2.65 + 0.10×1.23 + 0.05×6.32 = 2.69%, within [1.23, 6.74].

I depart from the 3.55% auto-blend deliberately. Its 31% combined weight on historical_erp and regime_adjusted imports the 1990-2019 bull market in duration, which cannot recur from a sub-2% starting yield. Historical_erp therefore gets zero weight. The implied Sharpe is low, about 0.10 (2.69% less a 1.54% T-bill, over 11.78% vol). That fits a sleeve whose value lies mainly in diversification and tail-hedging, not standalone return.

This is not a riskless or defensive return. At roughly 17 years of duration, a 100bp yield rise from these levels would erase about five years of carry and produce equity-like drawdowns. Portfolios holding this sleeve should be sized against the IPS -25% drawdown limit. The governing IPS (config/ips.yaml) is recorded as ratified for this run. Confidence is medium: the yield anchor is reliable, but the 3-year horizon is short relative to duration.
