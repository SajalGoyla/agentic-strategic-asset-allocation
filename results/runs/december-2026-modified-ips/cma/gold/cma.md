# CMA — gold

**Expected return:** 5.87% (3y, nominal, arithmetic)  
**Volatility:** 17.92%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 80%, regime_adjusted 20%  
**Candidate range:** 5.54% to 8.75% (moderate); -1.41pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 8.75 | 0.50 | risk_free_pct +4.28, excess_return_pct +4.47, months +443.00 | +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 7.20 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct +1.48, unconditional_excess_return_pct +6.64, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +1.48% a year (all months +6.64%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.54 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.26, market_weight_pct +7.60, risk_aversion +2.50 | Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 7.28 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle at low confidence (0.40), with restrictive real rates and monetary policy at -0.32. For a zero-coupon real asset, a restrictive real 10-year yield (DFII10) is the main headwind: it raises the opportunity cost of holding gold. That argues against carrying forward the 1990-2026 price trend. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods, but no valuation method exists for gold. I therefore lean on the equilibrium anchor. I keep only a minority weight on regime_adjusted because its conditioning set is labelled 'expansion' (155 months), not late-cycle. That mismatch with today's stage-1 label is either stale or mislabelled, and the candidate deserves less weight than its 0.40 confidence implies. Even so, its forward-looking regime excess (+1.48%) is far lower than the unconditional +6.64%, which points the same way as BL. A 25-40% recession probability is a modest upside tail for gold through falling real yields and safe-haven demand. That tail is better expressed in the bull scenario than by lifting the base case.

**Valuation context.** Gold has no dividend, earnings or coupon. inverse_gordon, implied_erp_cape and yield_building_block are therefore structurally inapplicable and were already excluded. survey_consensus has no gold series. Gold's lens is real yields, inflation expectations and the dollar. Restrictive real yields make the current carry cost of holding gold high, and the inflation dimension score (-0.17) gives no inflation-hedge tailwind. A long-run real return near zero, plus about 2.5% expected inflation and the roughly 1.6pp variance add-back at 17.9% volatility, implies an arithmetic nominal return of about 4-4.5%. That is below the candidate floor of 5.54%, so the constraint binds and the estimate should sit near the bottom of the range. Price-insensitive central-bank buying supports the market in ways the pre-2010 history does not contain. It is a reason not to go to zero real, but it does not justify the 4.5% real excess embedded in historical_erp. I gave historical_erp zero weight: for gold it measures a 1990-2026 price trend, not a premium, and that window includes the 2000s bull market and the 2020s run.

**Signal alignment.** The composite signal is -0.43. The bearish reading is entirely technical: trend -0.84, relative momentum -0.89 (near the bottom of the 18 assets), 12-1 momentum -0.46, and mean reversion -0.43 after a strong 3-year run (+20.7% annualised) followed by a -14.4% year with a -31% drawdown. The macro alignment signals are essentially zero, since gold's measured link to the dimension scores is weak. regime_fit (-0.20) is negative, but it too conditions on expansion months. The signals confirm leaning to the low end of the range rather than hedging against it. They argue against the auto-blend's 38% weight on historical_erp.

**Rationale.** Custom blend: 80% bl_equilibrium (5.54%) and 20% regime_adjusted (7.20%), giving 5.87%, inside [5.54, 8.75] and 1.4pp below the auto-blend of 7.28%. Reasons, against the asset's Key considerations: (1) The DCF candidates are inapplicable and absent. historical_erp is discarded because, for an asset without cash flow, it extrapolates a price trend. (2) Restrictive real yields are the dominant driver and currently a headwind. (3) Central-bank demand is a support, which keeps me from wanting to go below the range floor even if the constraint allowed it. (4) Gold's role in the portfolio is diversification (correlation of about -0.02 with US large cap), not return. Risk-based PC methods will give it weight that this modest return estimate does not justify, and that disagreement is expected and appropriate. (5) Long-run real return is near zero after a small storage drag. Even 5.87% implies roughly 1.5-2% compound real return, already generous, which is why I sit near the floor. BL is the most defensible anchor: a CAPM equilibrium premium for a low-beta diversifier, with weights as of 2026-12-17. It still rests on ETF AUM as a proxy for asset-class size. Confidence is low given only three weak candidates, a low-confidence regime call, and the regime_adjusted labelling mismatch. Governing IPS (config/ips.yaml) status is ratified.
