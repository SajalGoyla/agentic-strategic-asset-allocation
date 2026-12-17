# CMA — commodities

**Expected return:** 5.93% (3y, nominal, arithmetic)  
**Volatility:** 19.20%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 40%, historical_erp 35%, regime_adjusted 25%  
**Candidate range:** 4.82% to 6.53% (tight); +0.06pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.53 | 0.50 | risk_free_pct +4.28, excess_return_pct +2.25, months +443.00 | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.82 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct -0.49, unconditional_excess_return_pct +3.21, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.11 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.83, market_weight_pct +0.10, risk_aversion +2.50 | Equilibrium excess return +1.83% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 5.87 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40), with a 25-35% recession probability. For commodities this cuts both ways. A late-cycle inflation impulse is historically the best stretch for this asset, its strongest exposure in the universe being inflation (++). A recession, by contrast, hits energy demand hard, as 2008 and 2020 showed in the -74.55% drawdown. Exhibit 4 would normally tilt toward regime-adjusted and valuation methods here, but there is a mismatch. The regime_adjusted candidate (and the regime_fit signal) conditions on past months labelled 'expansion', not late_cycle, so it is not measuring the regime the narrative describes. Its 0.72 credibility weight also already shrinks it heavily toward the unconditional premium. I therefore keep it at 25%, below its blend share of 31%, rather than up-weighting it as the late-cycle rule would suggest. It still carries the realistic point that forward 3-year commodity excess returns from mature-cycle starting points have been weak.

**Valuation context.** Key consideration 5 applies directly: commodities have no yield and no earnings, so there is no valuation anchor. Inverse Gordon, implied ERP/CAPE, survey consensus and the yield building block are correctly unavailable, and I did not try to substitute a spot-price valuation for them. Key consideration 2 also bears on the inputs. The historical_erp candidate is built from the fund's spliced return history, which already includes roll yield and collateral, not from oil or copper spot appreciation. So it does not carry the spot-proxy overstatement and needs no haircut on that ground. The total return here is the 4.28% T-bill collateral rate plus spot change plus roll, as key consideration 1 notes. A 1.6-2.3pp premium over cash is plausible only if the curve is not in deep contango. We have no curve-shape or inventory data in the candidates, which is a further reason for low confidence. The strong recent run (+31.65% over 1 year, 11.95% a year over 3 years) is not a valuation signal in either direction, since there is nothing to be rich or cheap relative to.

**Signal alignment.** Signals are a momentum story, not a fundamental one. Momentum_12_1 (+0.72) and relative momentum (+1.00, top of the 18 classes) are strongly bullish. Mean reversion (-0.37) flags the stretched 36-month run, and trend is flat (-0.03). The macro alignment signals are all near zero, so the measured macro sensitivities give no directional push today. Commodity momentum decays well within a 3-year horizon, and a stretched 3-year run tends to give back. Since the composite +0.25 comes almost entirely from momentum, I treat it as confirming that the estimate should not sit at the bottom of the range. I do not treat it as grounds to move to the historical top. I hedge by keeping the estimate close to the confidence-weighted centre rather than chasing the recent 1-year return.

**Rationale.** Dispersion is tight (1.70pp), so the choice moves the estimate little. Settling on 5.93% rather than the 5.87% auto-blend is a modest re-weighting, not a view.

I weight bl_equilibrium most heavily (40%). It is regime-neutral and anchors the premium to the asset's covariance with the market. The very small 0.1% ETF market weight is a caveat, but it is still the cleanest available prior for an asset with no cash flow.

Historical_erp keeps 35%. Its input is the fund's roll-inclusive return series rather than spot prices, so key consideration 2 does not apply against it. It is held back slightly because the 1990-2026 sample includes the 2000s supercycle.

Regime_adjusted gets 25%. It is trimmed because it conditions on 'expansion' months while stage 1 calls late cycle, a label mismatch the auto-blend cannot see.

The result implies an excess return of about 1.65% over the 4.28% T-bill and an ex-ante Sharpe of about 0.09 at 19.20% volatility. That is consistent with key consideration 3: this is the universe's best inflation hedge and its worst risk-adjusted return. The allocation case should therefore be argued as a hedge against the stagflationary tail flagged in stage 1, not as a return case.

Per key consideration 4, the estimate is largely an oil view, and recession risk is the main downside to it. Confidence is low: no valuation anchor, no curve or inventory data, and every candidate is backward-looking or equilibrium-based. Governing policy is config/ips.yaml, which is ratified.
