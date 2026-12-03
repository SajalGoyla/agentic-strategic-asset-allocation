# CMA — gold

**Expected return:** 6.31% (3y, nominal, arithmetic)  
**Volatility:** 17.92%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 75%, historical_erp 25%  
**Candidate range:** 5.51% to 12.31% (wide); -2.52pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 8.69 | 0.50 | risk_free_pct +4.22, excess_return_pct +4.47, months +443.00 | +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 12.31 | 0.40 | risk_free_pct +4.22, regime_excess_return_pct +8.75, unconditional_excess_return_pct +6.64, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.75% a year (all months +6.64%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.51 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +1.29, market_weight_pct +8.11, risk_aversion +2.50 | Equilibrium excess return +1.29% at a 8.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 8.83 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle with stagflationary risk at only medium confidence (0.50). In principle this is gold's most supportive backdrop: above-trend inflation, a 20-30% recession probability and an eventual easing cycle that would pull real yields down. Exhibit 4 would tilt toward regime_adjusted here. I give it zero weight for three reasons. First, its +8.75% forward excess return comes from 133 late-cycle months concentrated in 2000-2012 and 2019-2023. Those were gold's secular bull phases, driven by falling real yields and dollar weakness, not by the regime label. Second, the measured macro alignment signals are all near zero (correlations of 0.03-0.14), so the regime classification has little demonstrated predictive grip on gold. Third, 12.31% nominal implies a sustained real return of roughly 9-10%, which Key consideration 5 says is a regime-change claim, not a forecast. The milder regime_fit signal (+0.14) is acknowledged by not dropping to the absolute floor.

**Valuation context.** Gold has no cash flow. inverse_gordon, implied_erp_cape and yield_building_block are structurally inapplicable and correctly unavailable, and survey_consensus has no gold series. The lens is real yields (DFII10), inflation expectations (T5YIFR) and the dollar. Restrictive real rates, with monetary_policy at -0.29, mean a high opportunity cost of holding a zero-coupon asset (Key consideration 2), and that cost is not yet falling. After a strong 3-year run (+20.7% a year) and a sharp 1-year reversal (-14.4%, -31% drawdown), price is not cheap relative to real yields, even allowing for the structural bid from price-insensitive central-bank reserve buying (Key consideration 3). That buying is absent from pre-2010 history and is the main reason I do not push all the way to the floor. historical_erp is also mis-specified for gold. It adds the 4.22% T-bill as if gold earned it, when gold actually carries a small negative storage cost. Its 4.47% 'premium' is a 1990-2026 price trend that started from a depressed 1990s base, not a compensated risk premium. Long-run real return near zero, plus roughly 2.3-2.5% expected inflation, points to a nominal 3-4%. That is below the admissible floor of 5.51, so the estimate is pulled toward the floor.

**Signal alignment.** The signals confirm a low-end estimate. The composite is -0.35, with trend at -0.84 (price below its 10-month average), relative momentum at -0.89 (near the bottom of the 18 assets), 12-1 momentum at -0.46 and mean reversion at -0.43, the last flagging that the 3-year run has room to unwind further. The macro alignment signals are essentially zero and do not offset this; only regime_fit (+0.14) is mildly positive. Technical signals mainly inform the first year of a 3-year horizon, so I use them to justify the low end rather than to go below the method range, which the contract forbids anyway.

**Rationale.** I chose a custom blend of 75% bl_equilibrium (5.51) and 25% historical_erp (8.69), giving 6.31%. I discarded regime_adjusted (12.31) because it depends on gold's bull-phase history and implies an implausible sustained real return. The auto-blend (8.83) was not accepted: it weights the methods by self-stated confidence with no view on their fit for an asset without a yield, and it gives regime_adjusted 31%. BL anchors the estimate because its small +1.29% implied excess return is consistent with gold's low correlation to the equity-heavy market (about -0.02 to US large cap). Gold earns its place through diversification, not return (Key consideration 4). Risk-based PC methods will weight gold for that reason, and this CMA should not be inflated to make return-based optimisers agree with them. A 25% share of historical_erp acknowledges the post-2010 structural demand from central banks and the stagflation-hedge optionality in the current regime. The resulting 6.31% still implies a real return of roughly 3.5-4%. That is above gold's long-run near-zero real return, but the hard range floor of 5.51 prevents going lower, so the estimate sits near the bottom of the admissible range. Confidence is low: all three candidates are weak proxies for an asset with no cash flow, dispersion is wide at 6.8pp, and volatility of 17.92% dwarfs the estimate. The governing IPS (config/ips.yaml) is reported as ratified for this run.
