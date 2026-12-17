# CMA — us_growth

**Expected return:** 8.83% (3y, nominal, arithmetic)  
**Volatility:** 16.95%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 30%, historical_erp 5%, implied_erp_cape 30%, inverse_gordon 30%, regime_adjusted 5%  
**Candidate range:** 8.03% to 13.94% (moderate); -1.77pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 13.33 | 0.50 | risk_free_pct +4.28, excess_return_pct +9.05, months +443.00 | +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.94 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct +9.86, unconditional_excess_return_pct +9.15, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.79 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +4.51, market_weight_pct +7.23, risk_aversion +2.50 | Equilibrium excess return +4.51% at a 7.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 8.03 | 0.42 | dividend_yield_pct +0.73, net_buyback_yield_pct +1.27, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct +0.00, variance_addback_pct +1.44 | 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.06 | 0.35 | earnings_yield_pct +4.13, inflation_pct +2.49, variance_addback_pct +1.44 | 4.13% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 10.60 | 0.42 | weight:historical_erp +0.24, weight:regime_adjusted +0.19, weight:bl_equilibrium +0.19, weight:inverse_gordon +0.20, weight:implied_erp_cape +0.17 | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle, but only at low confidence (0.40). The scores show restrictive monetary policy (-0.32), soft inflation (-0.17) and widening high-yield spreads, with a 25-40% recession probability. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods, but the regime_adjusted candidate here is mislabeled for this purpose. Its premium (+9.86%) and the regime_fit signal (+0.27) both condition on past 'expansion' months, not late-cycle ones. So 13.94% is the historical premium for the wrong regime, and I cut that method to 5%, well below its 0.40 confidence would imply. Restrictive real rates matter more for US Growth than for any other equity sleeve. It is the longest-duration equity in the universe, so it reprices through the discount-rate channel. That is a reason to lean toward valuation- and equilibrium-based anchors rather than backward-looking ones.

**Valuation context.** The two valuation candidates agree closely. Inverse Gordon gives 8.03% and implied ERP gives 8.06%. That agreement holds although Gordon is built from net payout (0.73% dividends + 1.27% net buybacks) plus nominal growth, and implied ERP from IWF's 4.13% trailing earnings yield. Both sit at the bottom of the range, and the Gordon figure is generous rather than conservative: its valuation-change term is set to zero only because there is no long CAPE history for this sleeve to anchor a reversion. A drift term would push it lower still. The earnings yield is barely below the 4.28% T-bill, so the implied equity premium is close to zero. That is information about how expensive this sleeve is, not a data error (key consideration 4). I give the valuation methods 60% combined, matching the paper's Exhibit 8 judgment. I do not go further, because valuation mean reversion is slow over a 3-year horizon.

**Signal alignment.** Signals point the same way as the valuation methods, not the historical ones. The composite is -0.12, trend is -0.56 (price below its 10-month average), 12-1 momentum is -0.35 and relative momentum is -0.11, and the trailing 1-year return was -6.23%. The macro-alignment signals are all near zero, so the bearish tilt comes mainly from price action. The one positive signal, regime_fit (+0.27), carries the same expansion-label problem as the regime_adjusted candidate and I discount it. No signal argues for moving toward the 13-14% historical and regime figures, so I do not hedge against the valuation-led direction.

**Rationale.** Final estimate: 8.83%. Weights are 30% inverse Gordon, 30% implied ERP, 30% Black-Litterman, 5% historical ERP and 5% regime-adjusted. This is 1.77pp below the 10.60% auto-blend.

The auto-blend weights by each method's own confidence, which puts 43% on two backward-looking estimates (13.33% and 13.94%). Those reflect a 1990-2026 sample of falling rates and multiple expansion that favoured long-duration growth stocks, and the regime candidate conditions on expansion rather than today's late-cycle label. Black-Litterman (8.79%) is a third, independent anchor that agrees with the valuation methods. Its weights are ETF AUM shares, an imperfect proxy for market size, so it does not get more than 30%.

The markdown is a little smaller than the paper's -2.0pp. The reason is mechanical: the valuation candidates sit at the range floor (8.03%), and their agreement with BL leaves little room below them. 8.83% is only 0.8pp above the minimum allowed value.

The implied Sharpe ratio is about 0.27 ((8.83-4.28)/16.95), modest for the most expensive equity sleeve.

Key considerations:
- Duration: this sleeve is the most exposed to the discount-rate channel under restrictive policy.
- Concentration: the top ten mega-cap technology names can exceed half the index. Effective breadth is low, so 16.95% volatility probably understates single-name and factor risk.
- Overlap: US Growth correlates above 0.9 with US Large Cap and should be treated as a tilt on large cap, not an independent diversifier. Portfolio-construction agents should not read the two CMAs as separate bets.

No flow or positioning view is claimed, because none is sourced. The governing IPS (config/ips.yaml) is ratified.
