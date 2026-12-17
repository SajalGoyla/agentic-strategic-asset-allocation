# CMA — us_value

**Expected return:** 9.78% (3y, nominal, arithmetic)  
**Volatility:** 14.81%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 15%, historical_erp 20%, implied_erp_cape 20%, inverse_gordon 35%, regime_adjusted 10%  
**Candidate range:** 8.23% to 12.29% (moderate); -0.37pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 12.29 | 0.50 | risk_free_pct +4.28, excess_return_pct +8.01, months +443.00 | +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 11.97 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct +7.77, unconditional_excess_return_pct +7.48, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.77% a year (all months +7.48%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.23 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +3.95, market_weight_pct +5.23, risk_aversion +2.50 | Equilibrium excess return +3.95% at a 5.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 9.20 | 0.42 | dividend_yield_pct +1.79, net_buyback_yield_pct +1.72, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct +0.00, variance_addback_pct +1.10 | 1.79% dividends +1.72% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2025-12, rolled forward by IWD's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.37 | 0.35 | earnings_yield_pct +4.78, inflation_pct +2.49, variance_addback_pct +1.10 | 4.78% real earnings yield (IWD trailing earnings yield) + 2.5% expected inflation + 1.10% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 10.15 | 0.42 | weight:historical_erp +0.24, weight:regime_adjusted +0.19, weight:bl_equilibrium +0.19, weight:inverse_gordon +0.20, weight:implied_erp_cape +0.17 | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle, but only at low confidence (0.40): restrictive real rates, above-trend inflation and widening high-yield spreads, with a 25-40% recession probability. Exhibit 4 tilts late-cycle judgment toward valuation methods and away from backward-looking averages, and I apply that tilt. There is a regime mismatch: the regime_adjusted candidate (11.97%) and the regime_fit signal both condition on past 'expansion' months, not late-cycle ones. That candidate is therefore answering a different question from the regime the macro agent identified, so I cut it to 10% weight. I do not zero it, because the regime call is low-confidence and expansion has not been ruled out. For value specifically, the late-cycle mix cuts both ways. Restrictive rates and steeper front-end yields support bank net interest margins and favour short-duration equity over growth. Widening HY spreads and a meaningful recession probability threaten the financials and industrials that dominate the index, through credit losses and earnings cyclicality.

**Valuation context.** The valuation-based candidates cluster at 8.2-9.2%: inverse Gordon 9.20, the earnings-yield build 8.37 and BL 8.23. Per key consideration 4, the inverse-Gordon build is more reliable here than for growth, because cash payout is a large share of value's return: 1.79% dividends plus 1.72% net buybacks, with WRDS data rolled forward by IWD's price. I give it the largest weight. Its valuation-change term is zero for lack of a long valuation history; I neither impose de-rating nor add re-rating. The earnings-yield candidate uses trailing E/P (about 21x), not a cyclically adjusted figure. Late in the cycle, trailing earnings for banks and energy are likely near peak, so the 4.78% yield may flatter normalised earnings. I weight it 20%, not more. On key consideration 3, I take the reading that a wide book-based value-growth spread is partly a measurement artefact of intangible capital. No candidate here is book-based, and I add no spread-reversion premium on top of the cash-flow builds. A strong 3-year run (19.8% annualised) after starting from modest multiples means the cheapness argument is weaker now than it was in 2022.

**Signal alignment.** The composite signal is mildly positive (+0.24), but it is driven almost entirely by technicals. Relative momentum is +0.89 and 12-1 momentum +0.44, consistent with value's 24% one-year return. The 36-month mean-reversion signal (-0.57) argues directly against extrapolating that run. Macro alignment scores are all near zero, so the measured dimension exposures give no directional push. The positive regime_fit (+0.16) again rests on expansion months, not the late-cycle regime. Momentum is a horizon-mismatched signal for a 3-year CMA, while the mean-reversion signal matches the horizon. On balance I hedge rather than follow the signals. The final estimate sits below the auto-blend (10.15%) but above the pure valuation cluster, leaving some room for the documented momentum and positive-rate sensitivity.

**Rationale.** Final estimate 9.78%, a custom blend: inverse Gordon 35%, earnings yield 20%, historical ERP 20%, BL 15%, regime-adjusted 10%. Range check: (8.23 + 12.29) bounds hold, and the weighted sum is 3.22 + 1.674 + 2.458 + 1.2345 + 1.197 = 9.78.

Why I depart from the auto-blend:
- The historical ERP (12.29%) averages a 1990-2026 sample that ends after a strong multi-year run. In a late-cycle setting it overstates forward returns, so I keep it at 20%, as an anchor for value's long-run premium.
- The regime-adjusted figure conditions on expansion, not the identified late-cycle regime, so I down-weight it.
- The payout-based Gordon build deserves extra weight for a dividend- and buyback-heavy sleeve (key consideration 4).

The key considerations bear on the result as follows:
- Short duration and positive rate sensitivity (consideration 1) mean restrictive policy is not by itself a reason to cut the estimate, unlike for US Growth.
- Sector concentration (consideration 2) means the realised outcome will hinge on bank margins, credit losses and oil prices. Widening HY spreads are the main downside risk, so confidence is medium, not higher.
- On book-value measurement (consideration 3), I read the wide book-based spread as partly artefact and add no reversion premium.
- On style overlap (consideration 5), this estimate is not additive with us_growth. Portfolio construction should recognise the names Russell splits across both indices.

Implied excess return is about 5.5% over the 4.28% T-bill at 14.81% volatility, a Sharpe near 0.37, which is plausible for a late-cycle equity sleeve. The governing IPS (config/ips.yaml) is ratified.
