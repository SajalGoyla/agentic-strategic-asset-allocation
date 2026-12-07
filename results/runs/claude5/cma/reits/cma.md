# CMA — reits

**Expected return:** 9.76% (3y, nominal, arithmetic)  
**Volatility:** 18.96%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 25%, historical_erp 10%, inverse_gordon 40%, regime_adjusted 25%  
**Candidate range:** 7.67% to 12.25% (moderate); -0.18pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 12.25 | 0.50 | risk_free_pct +4.22, excess_return_pct +8.03, months +443.00 | +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 10.18 | 0.40 | risk_free_pct +4.22, regime_excess_return_pct +4.91, unconditional_excess_return_pct +8.28, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +4.91% a year (all months +8.28%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 7.94 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +3.72, market_weight_pct +4.30, risk_aversion +2.50 | Equilibrium excess return +3.72% at a 4.3% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 10.02 | 0.29 | dividend_yield_pct +3.63, net_buyback_yield_pct +0.00, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct +0.00, variance_addback_pct +1.80 | 3.63% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (VNQ distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 7.67 | 0.21 | earnings_yield_pct +3.38, inflation_pct +2.49, variance_addback_pct +1.80 | 3.38% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 9.94 | 0.39 | weight:historical_erp +0.28, weight:regime_adjusted +0.22, weight:bl_equilibrium +0.22, weight:inverse_gordon +0.16, weight:implied_erp_cape +0.12 | Confidence-weighted average of 5 methods: historical_erp 28%, regime_adjusted 22%, bl_equilibrium 22%, inverse_gordon 16%, implied_erp_cape 12%. |

## Judgment

**Regime logic.** Stage 1 calls the regime late cycle with stagflationary risk, at medium confidence (0.50): flat growth, above-trend inflation and restrictive real rates. REITs are rate-sensitive (--) and leveraged, so restrictive real rates press on cap-rate valuations and raise refinancing costs. That outweighs the partial inflation pass-through through rents. Exhibit 4 says late cycle should tilt toward the valuation and regime-adjusted methods. I give the income-based Gordon build the largest weight (40%) and the regime-adjusted candidate 25%. In past late-cycle months, forward 3-year excess returns averaged +4.91% against +8.28% unconditionally, which supports a below-history estimate. With recession probability at 20-30%, a further 25% sits on the equilibrium anchor, which takes no view on the long-run REIT premium.

**Valuation context.** Following key consideration 2, the valuation lens is the dividend yield plus NOI growth, not GAAP earnings. I therefore give implied_erp_cape zero weight. Its 3.38% earnings yield is net of depreciation on long-lived property, so it understates REIT cash earnings, and the candidate itself flags this. The Gordon build is the right structure: a 3.63% VNQ distribution yield, 2.1% real growth and 2.5% inflation as an NOI-growth proxy, and a 1.8% variance add-back. Two cautions apply. First, it counts net buybacks as zero, but REITs are habitual equity issuers because the distribution requirement leaves little retained cash, so net payout is probably a little below the dividend yield. Second, it assumes no valuation drift. Key consideration 3 frames valuation as the spread between cap rates and the real 10-year yield (DFII10). The DFII10 level and current cap rates are not in the inputs I was given, so I cannot quantify that spread. I treat restrictive real rates as a headwind that argues against any positive drift, and I trim the Gordon weight to 40% rather than relying on it alone. I also have no NAV discount or premium data (key consideration 5), so I take no view on public-private convergence.

**Signal alignment.** The composite signal is essentially neutral (+0.02). The macro alignment signals are all near zero because REITs correlate only weakly with the dimension scores. Regime_fit is mildly negative (-0.06), consistent with the regime-adjusted candidate's below-average late-cycle premium. Trend (-0.05) and mean reversion (-0.06) are slightly negative. Relative momentum (+0.33) is the only notable positive, and it reflects ranking against the other 17 assets rather than absolute strength. Signals give no reason to move outside the centre of the range; if anything they confirm a modest markdown from history rather than any upside tilt.

**Rationale.** Final estimate: 9.76%, inside the 7.67-12.25% range and 0.18pp below the 9.94% auto-blend. The weights are inverse_gordon 40%, regime_adjusted 25%, bl_equilibrium 25%, historical_erp 10% and implied_erp_cape 0%.

- implied_erp_cape gets no weight because it is structurally inapplicable: GAAP earnings net of depreciation (key consideration 2).
- historical_erp (12.25%) is cut to 10% for three reasons. Its 1990-2026 sample spans a secular fall in real yields that inflated REIT returns. Key consideration 4 notes the property mix has shifted from office and regional retail toward industrial, data centres and towers, so the long history describes a different asset. Restrictive real rates today make repeating an 8% excess return unlikely. The 5- and 10-year realised returns (1.6% and 5.8%) underline how far recent outcomes have fallen short of that premium.
- The Gordon income build is the anchor, tempered for likely net equity issuance.
- Black-Litterman adds a CAPM equilibrium check, consistent with treating REITs as a levered equity (0.65 correlation with US large cap) rather than a bond substitute (key consideration 1). Its ETF-AUM weights are a proxy, so it is not weighted more heavily.

The markdown is deliberately small. Dispersion is only moderate, and the blend already discounts history; key consideration 4 notes our earlier judge marked REITs down 0.68%, and I see no specific input here that justifies more. At 18.96% volatility the implied Sharpe ratio is about 0.29, plausible for a levered real-asset equity. The governing IPS (config/ips.yaml) is ratified.
