# CMA — commodities

**Expected return:** 1.88% (3y, nominal, arithmetic)  
**Volatility:** 19.45%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 20%, historical_erp 35%, regime_adjusted 45%  
**Candidate range:** 1.63% to 2.33% (tight); -0.04pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 1.63 | 0.50 | risk_free_pct +0.19, excess_return_pct +1.44, months +384.00 | +1.44% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 1.88 | 0.40 | risk_free_pct +0.19, regime_excess_return_pct +1.57, unconditional_excess_return_pct +1.86, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.57% a year (all months +1.86%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 2.33 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +2.14, market_weight_pct +0.27, risk_aversion +2.50 | Equilibrium excess return +2.14% at a 0.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 1.92 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle with an inflation squeeze and imminent tightening, at only medium confidence (0.50). Late-cycle tilts Exhibit 4 toward regime-adjusted methods. For commodities that is the right lean: this is the asset with the strongest inflation sensitivity in the universe, and late-cycle is when it has historically earned its keep. So regime_adjusted carries the largest weight. It is forward-looking (3 years after each late-cycle month, not contemporaneous) and shrunk toward the unconditional premium at a 0.59 credibility weight. I did not push the weight further because the regime confidence is only 0.50 and the 15-25% recession probability is a real tail. Commodities lose heavily in recessions, and the forward window after a late-cycle month often contains one. One regime-specific point the candidates miss: every method adds today's 0.19% T-bill, but a tightening cycle should lift the collateral yield over the 3-year horizon. That argues against anchoring at the bottom of the range.

**Valuation context.** There is no valuation anchor here (key consideration 5). Commodities have no yield or earnings, which is why inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are all structurally unavailable, so nothing is cheap or dear in a cash-flow sense. The closest substitutes would be curve shape, inventories and marginal cost. The roll yield in particular decides long-run returns for a futures index (key consideration 1), but we have no sourced curve or inventory read in this pipeline and I do not claim one. On key consideration 2, the historical candidate uses the fund and index return series, which already net the roll. It does not use WTI, Brent or copper spot appreciation, so it does not carry the spot-proxy overstatement and needs no haircut for it. The 10-year return of -2.25% and the 74.6% maximum drawdown show how punishing contango and roll drag have been. That supports a low single-digit expected return regardless of the recent spot rally.

**Signal alignment.** The composite of +0.29 is driven almost entirely by technicals. Relative momentum ranks first in the universe (+1.00), 12-1 momentum is +0.51 and trend is +0.27, after a 41% one-year return. Against that, mean reversion is -0.40: the 36-month run is stretched, and a commodity rally led by energy (key consideration 4: this is largely an oil position) can reverse quickly. The macro alignment signals are close to zero, apart from a modest +0.16 regime fit. Momentum is a horizon of months, not three years, so I treat the signals as confirming the regime tilt rather than as grounds to move toward the top of the range. They do argue against the bottom.

**Rationale.** Dispersion is tight (0.70pp), so the choice moves the estimate by at most a few tenths of a point. The weighting still reflects which inputs fit the asset. Regime_adjusted gets 45%, as the method best matched to a late-cycle, inflationary backdrop for the most inflation-sensitive asset. Historical_erp gets 35%: it is built on the fund and index return series, so it correctly embeds roll drag rather than spot appreciation. Bl_equilibrium is cut to 20%, below its auto-blend share. Its premium comes from a CAPM equilibrium at a 0.27% ETF-size weight, which is a weak proxy for the commodity futures market and says more about covariance with an equity-heavy portfolio than about commodity returns. The result is 1.88%, inside [1.63, 2.33] and close to the 1.92% blend. Confidence is low, per the shared guidance for no-cash-flow assets and because only three thin candidates exist. At about 19.5% volatility, this implies an ex-ante Sharpe near 0.09. As key consideration 3 says, the case for holding commodities is an inflation-hedging case, especially in this regime, not a return case. Portfolio construction should value it for that diversification rather than for the mean. The governing IPS (config/ips.yaml) is ratified.
