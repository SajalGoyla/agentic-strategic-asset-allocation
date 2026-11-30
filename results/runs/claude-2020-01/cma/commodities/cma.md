# CMA — commodities

**Expected return:** 2.12% (3y, nominal, arithmetic)  
**Volatility:** 19.13%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 25%, historical_erp 45%, regime_adjusted 30%  
**Candidate range:** 1.23% to 3.38% (tight); -0.08pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 2.02 | 0.50 | risk_free_pct +1.54, excess_return_pct +0.48, months +360.00 | +0.48% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 1.23 | 0.40 | risk_free_pct +1.54, regime_excess_return_pct -1.37, unconditional_excess_return_pct +2.02, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -1.37% a year (all months +2.02%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 3.38 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +1.84, market_weight_pct +0.20, risk_aversion +2.50 | Equilibrium excess return +1.84% at a 0.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 2.20 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls a mature expansion at medium confidence (0.50), with a flat curve, a goods-sector soft patch and a 20-30% recession probability, so late-cycle risk is live. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. No valuation method exists for commodities, so the late-cycle tilt can only go to regime_adjusted. I give it 0.30, close to its auto-blend share and not more, for two reasons. First, its -1.37% forward excess return after expansion months leans heavily on 2011-2015, when the commodity supercycle unwound, a single episode rather than a repeatable regime effect. Second, the credibility weight is already 0.69. Commodities are strongly pro-inflation and pro-growth, and a late-cycle inflation score of +0.52 is the textbook setting in which they have historically held up. That argues against leaning fully on the bearish regime figure.

**Valuation context.** Key consideration 5 applies: commodities have no yield and no earnings, so there is no cash-flow anchor. That is why inverse_gordon, implied_erp_cape and yield_building_block are correctly unavailable, and I do not try to substitute for them. The closest substitutes are curve shape (roll yield), inventories and marginal cost. None of these is quantified in the candidates, so I cannot tilt on valuation; I treat valuation as neutral and say so. On key considerations 1 and 2: the historical_erp and regime_adjusted figures are built from the fund/index total-return series, not spot oil or copper. They therefore already include roll drag and collateral, and I make no further roll adjustment, which would subtract it twice. The 10-year return of -3.97% and the 60% drawdown show how damaging contango-heavy periods have been. DBC's optimum-yield rule reduces that drag but does not remove it.

**Signal alignment.** The composite signal is -0.03, effectively neutral, and the macro alignments are all near zero. That is notable for an asset whose nominal sensitivity is Inflation (++): the measured correlation with the inflation score is slightly negative over the sample. In other words, the hedge has not paid off reliably against our inflation measure, which argues against an upward tilt. Trend (+0.13) and mean reversion (+0.13) are mildly positive after a weak 5-year run. Relative momentum (-0.56) ranks commodities near the bottom of the 18 assets. Taken together, the signals neither confirm the higher bl_equilibrium figure nor the low regime figure. That supports staying near the centre of the range, slightly below the auto-blend.

**Rationale.** The final estimate is 2.12%, a custom blend of historical_erp 0.45, regime_adjusted 0.30 and bl_equilibrium 0.25. It sits just below the 2.20% auto-blend and inside the [1.23, 3.38] range. Dispersion is tight at 2.15pp, so the choice of weights matters little. My adjustments move weight between the three methods rather than away from the blend.

historical_erp gets the most weight. It uses 30 years of the index's own total return, so roll and collateral are included (key consideration 2). Its long sample also covers several inflation episodes, which is exactly the hedging environment in which this asset is held.

bl_equilibrium is cut from 0.31 to 0.25. Its 1.84% premium is a CAPM covariance with an equity-heavy ETF market proxy at a 0.2% weight. That makes it a statement about equity beta, not about commodity fundamentals, and the measured macro alignments do not support its being the highest candidate.

regime_adjusted keeps roughly its blend share. The late-cycle regime argues for it, but its sample is dominated by one post-2011 bust.

The resulting excess return over the 1.54% T-bill is about 0.6pp at 19.1% volatility, an ex-ante Sharpe near 0.03 (key consideration 3). The return case is weak; the asset belongs in the portfolio as an inflation and oil-shock hedge, given that much of its variance is crude (key consideration 4). Confidence is low, as the guidance for no-cash-flow assets requires. Governing policy is config/ips.yaml, whose status is ratified.
