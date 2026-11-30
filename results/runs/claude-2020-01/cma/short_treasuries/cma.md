# CMA — short_treasuries

**Expected return:** 1.44% (3y, nominal, arithmetic)  
**Volatility:** 1.63%  
**Confidence:** medium_high  
**Selection:** custom_blend — bl_equilibrium 15%, yield_building_block 85%  
**Candidate range:** 1.43% to 2.83% (tight); -0.40pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 2.83 | 0.30 | risk_free_pct +1.54, excess_return_pct +1.29, months +360.00 | +1.29% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 2.48 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct +0.86, unconditional_excess_return_pct +1.12, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.86% a year (all months +1.12%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.49 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct -0.05, market_weight_pct +2.34, risk_aversion +2.50 | Equilibrium excess return -0.05% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 1.43 | 0.80 | yield_pct +1.42, credit_loss_pct -0.00, variance_addback_pct +0.01 | 1.42% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 1.84 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** The stage-1 view is a mature expansion that 2019 policy easing has prolonged, with medium confidence and a 20-30% recession probability. Exhibit 4 tilts late-cycle judgments toward valuation and regime methods. For a 1-3 year Treasury sleeve, the valuation method is the starting yield. The regime_adjusted candidate (2.48%) averages the three years after past expansion months, and most of those windows sit inside the 1990-2020 secular fall in yields, so it carries the same tailwind as the historical premium. If the late-cycle risk turns into Fed cuts, the sleeve would gain a little in price. With duration near 2 years against a 3-year horizon, that gain is largely given back as coupons and maturities are reinvested at lower short rates (Key consideration 5). The regime view therefore does not justify moving materially above carry. Rate cuts are a reinvestment risk for this asset, not a source of upside.

**Valuation context.** Carry is almost the whole return (Key consideration 1). The mean of DGS1, DGS2 and DGS3 is 1.42%, which is below the 1.54% T-bill. The front of the curve is flat to inverted out to 3 years, so roll-down is zero to slightly negative (Key consideration 4). The yield_building_block figure of 1.43% includes no roll and needs no upward adjustment for it. Credit loss is zero for Treasuries and the variance add-back is negligible at this volatility. The yield_level signal (-0.20) puts the 2-year yield low against its own history, and a low starting yield predicts low bond returns over a horizon near duration. The historical_erp candidate (2.83%) embeds a +1.29% term premium earned while yields fell for three decades. That is not repeatable from a 1.4% starting point, so I give it zero weight. I drop regime_adjusted for the same reason.

**Signal alignment.** The composite signal is -0.18 and points the same way as the low-yield candidates. Macro alignments are all near zero, which fits the asset's small factor exposures. Regime_fit is -0.38: short Treasuries have historically lagged their unconditional mean in expansions. Relative momentum is weak (-0.78) because risk assets have outrun this sleeve. Mean reversion (+0.27) and 12-1 momentum (+0.12) reflect the 3.4% 1-year return from 2019's rally. That rally is a one-off repricing and has already pulled yields down to the levels that now cap forward returns. The signals therefore support the bottom of the candidate range and give no reason to move toward the historical figures.

**Rationale.** I anchor on yield_building_block at 85% weight, following the fixed-income guidance that the starting yield is the strongest single predictor at a horizon near duration. I add Black-Litterman at 15% (1.49%) as an independent cross-check, which lands almost on the same number. The result is 1.44%. I set historical_erp and regime_adjusted to zero because both are inflated by the 1990-2020 secular decline in yields. I leave out the auto-blend for the same reason, since it gives those two methods 31% of its weight on their own confidence scores and reaches 1.84%. That figure would overstate expected carry by about 40bp. Dispersion is tight (1.40pp), and for a near-mechanical asset the remaining gap reflects stale historical inputs rather than genuine disagreement.

Key consideration 2 needs restating for this date. At 1.44% against a 1.54% T-bill and 1.63% volatility, the implied ex-ante Sharpe is about -0.06, not the 0.52 seen in other runs. Downstream return-optimised PC methods should therefore not crowd into this sleeve. They should find it weakly dominated by cash, which has a higher yield, lower volatility and very high correlation with it.

Key consideration 3 still holds: this sleeve and cash are effectively one position and should not be read as diversification. Its role is liquidity and modest recession protection, not return.

Confidence is medium_high rather than high. The main uncertainty is the path of short rates for reinvestment, given a 20-30% recession probability.

The governing IPS (config/ips.yaml) is ratified.
