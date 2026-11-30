# CMA — us_growth

**Expected return:** 6.02% (3y, nominal, arithmetic)  
**Volatility:** 16.48%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 25%, historical_erp 5%, implied_erp_cape 50%, inverse_gordon 10%, regime_adjusted 10%  
**Candidate range:** 4.66% to 9.68% (moderate); -1.14pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 9.68 | 0.50 | risk_free_pct +0.19, excess_return_pct +9.49, months +384.00 | +9.49% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 7.28 | 0.40 | risk_free_pct +0.19, regime_excess_return_pct +6.39, unconditional_excess_return_pct +8.13, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.39% a year (all months +8.13%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 4.66 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +4.47, market_weight_pct +7.84, risk_aversion +2.50 | Equilibrium excess return +4.47% at a 7.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 7.59 | 0.42 | dividend_yield_pct +0.75, net_buyback_yield_pct +0.68, real_growth_pct +2.25, inflation_pct +2.55, valuation_change_pct +0.00, variance_addback_pct +1.36 | 0.75% dividends +0.68% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.36% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 5.76 | 0.35 | earnings_yield_pct +1.85, inflation_pct +2.55, variance_addback_pct +1.36 | 1.85% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.36% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 7.16 | 0.42 | weight:historical_erp +0.24, weight:regime_adjusted +0.19, weight:bl_equilibrium +0.19, weight:inverse_gordon +0.20, weight:implied_erp_cape +0.17 | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## Judgment

**Regime logic.** Late cycle with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). Exhibit 4 tilts this regime toward valuation and regime-adjusted methods. For US Growth the regime matters more than for any other equity sleeve. It is the longest-duration equity in the universe, so a tightening cycle that starts from a 0.19% T-bill hits it through the discount-rate channel first. That channel is distinct from US Small Cap's coverage-ratio channel and acts before any earnings slowdown. The regime-adjusted candidate (7.28%) already conditions on late-cycle history. It is still a credibility-weighted backward estimate drawn from 88 months that mostly began at far lower multiples, so I give it only 10%. The 15-25% recession probability is not high enough to make Black-Litterman the anchor on recession grounds. I weight it for a different reason: it is the only forward-neutral, valuation-free view.

**Valuation context.** This is the most expensive sleeve in the universe, and the lens confirms it. The aggregate earnings yield is 1.85% and the payout yield is 1.43% (dividends plus net buybacks). The inverse-Gordon candidate (7.59%) overstates the return. Its valuation_change term is zero only because there is no long valuation history outside US Large Cap, not because no derating is expected. At these multiples a zero-drift Gordon build carries an implicit assumption that the multiple holds, so I cut it to 10% despite its 0.42 confidence. The implied-ERP/CAPE build (5.76%) is the cleanest valuation read and takes the largest weight, 50%. Valuation methods together carry 60%, matching Exhibit 8's emphasis. The historical ERP (9.68%) is built on a 1990-2021 sample that rode a secular multiple expansion and falling rates for exactly this sleeve, so it gets the paper's 5%. Mean reversion is slow and the horizon is 3 years. I therefore do not push to the 4.66% floor; the earnings yield is still well above the near-zero T-bill, so the implied premium is compressed but not negative.

**Signal alignment.** Signals point both ways and argue against chasing price. Relative momentum (+0.78), 12-1 momentum (+0.39) and trend (+0.37) are all positive, after 3-year returns of 33.8% a year against a since-1990 average of 11.2%. Mean reversion is strongly negative (-0.76), flagging a stretched 36-month run, and the macro alignment signals are essentially zero. The +0.19 composite is driven by momentum, which works over months, not over a 3-year CMA horizon. The 36-month reversion reading is the signal that matches the horizon, and it confirms the valuation methods' direction. I hedge momentum only by not taking the estimate below the CAPE build. I do not raise the estimate on trend.

**Rationale.** Final estimate: 6.02%. This is 1.14pp below the 7.16% auto-blend.

Weights:
- implied ERP/CAPE: 50%
- inverse Gordon: 10%
- Black-Litterman: 25%
- regime-adjusted: 10%
- historical ERP: 5%

The auto-blend weights each method by its own confidence, which takes no view on whether its assumptions hold. Here the historical ERP's sample and the Gordon build's zero valuation drift both quietly assume today's extreme multiple persists.

Key considerations:
- (1) Markdown size. Mine is smaller than the paper's -2.0pp, for three reasons. Our candidate range is narrower (5.0pp, moderate dispersion). No candidate is near zero, since the CAPE build sits at 5.76% and not around 4%. Reaching -2.0pp would require putting most of the weight on the single 4.66% BL figure, an ETF-size CAPM proxy and not a valuation method. The markdown should still be at least as large as the other equity sleeves'. If PC agents find otherwise, this estimate should be treated as an upper bound.
- (2) Duration. The imminent tightening from a 0.19% T-bill is the main near-term risk, and it argues for the low half of the range.
- (3) Concentration. The top ten names can exceed half the index, so effective breadth is low and realised dispersion around 6% will be wider than the 16.48% covariance volatility suggests.
- (4) No single extreme candidate drives the blend. The 9.68% historical figure is held to 5%, and the 7.59% Gordon figure is cut because its drift is zero by construction.
- (5) Overlap with US Large Cap. US Growth correlates above 0.9 with US Large Cap and is a tilt on top of it, not a separate holding. With a lower expected return and higher duration than large cap, it should not earn optimiser weight as a diversifier.

Governing IPS (config/ips.yaml) status: ratified.
