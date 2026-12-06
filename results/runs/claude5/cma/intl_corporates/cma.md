# CMA — intl_corporates

**Expected return:** 5.50% (3y, nominal, arithmetic)  
**Volatility:** 9.16%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 25%, regime_adjusted 20%, yield_building_block 55%  
**Candidate range:** 4.99% to 6.28% (tight); -0.15pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.28 | 0.30 | risk_free_pct +4.22, excess_return_pct +2.06, months +443.00 | +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.99 | 0.25 | risk_free_pct +4.22, regime_excess_return_pct +0.51, unconditional_excess_return_pct +1.36, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.51% a year (all months +1.36%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.63 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +1.41, market_weight_pct +0.02, risk_aversion +2.50 | Equilibrium excess return +1.41% at a 0.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.62 | 0.48 | yield_pct +4.36, credit_loss_pct -0.10, variance_addback_pct +0.42, spread_pct +0.94 | 4.36% starting yield + 0.94% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 5.65 | 0.38 | weight:historical_erp +0.21, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.28, weight:yield_building_block +0.34 | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle with stagflationary risk at only medium confidence (0.50). Above-trend inflation and restrictive real rates are the headwinds for this asset: the inflation-alignment signal is the most negative macro score. Wider spreads in a downturn, with 20-30% recession odds, would hit the credit leg. Exhibit 4 tilts late-cycle judgment toward regime-adjusted and valuation methods. I gave regime_adjusted 20%. Its forward-looking late-cycle excess return (+0.51% a year against +1.36% unconditional, 133 months, credibility 0.69) is a fair warning that late-cycle entry points have underdelivered for this asset. I did not weight it more heavily because the regime call is only 50% confident and the starting-yield method already captures the valuation side.

**Valuation context.** The lens is local long yields plus a credit spread, and both are above their own history: the yield_level signal is +0.55 and credit_spread is +0.33. That is the cheap-relative-to-history case, which makes yield_building_block the anchor. Its inputs carry three caveats. (1) The 4.36% base is the mean of the German and UK 10-year yields. The index is mostly EUR issuance, so the GBP weight in that mean likely overstates the euro carry somewhat. (2) The 0.94pp spread is the US IG OAS (BAMLC0A0CM) used as a proxy. European credit cycles correlate with US ones but are not identical, and the estimate inherits that approximation. (3) The yield is in local currency on an unhedged USD holding, so the method implicitly assumes no expected EUR/GBP move against the dollar. The 0.10pp expected credit loss is netted once inside the candidate; I did not subtract any further default allowance, to avoid double counting.

**Signal alignment.** Valuation signals are bullish (yield +0.55, spread +0.33) but the technicals are clearly negative. Trend is -0.45, relative momentum -0.33 and 12-1 momentum -0.27, consistent with a -4.1% trailing year driven by currency and duration. The composite is a flat +0.06. Bond returns over a 3-year horizon near duration are dominated by starting yield, not momentum, so I let valuation set the level. I hedged the poor technicals and the negative regime fit by putting weight on regime_adjusted. That lands the estimate slightly below the yield-based figure rather than at or above it.

**Rationale.** Dispersion is tight (4.99-6.28%, 1.29pp), so the choice moves the number by tenths of a point rather than whole points.

I built a custom blend:
- yield_building_block at 55%: the fixed-income builder, and the strongest single predictor at a horizon near duration.
- bl_equilibrium at 25%: an independent, risk-based cross-check at 5.63%. Its ETF-size market weight is negligible, but it carries no backward bias.
- regime_adjusted at 20%: the late-cycle hedge.
- historical_erp at zero. Its 6.28% reflects 1990-2026, a secular decline in yields that cannot repeat from today's level. Its 443-month excess return is also partly a dollar-cycle artifact.

The result is 5.50%, about 1.3pp over the 4.22% T-bill. At 9.16% volatility that implies a Sharpe ratio of roughly 0.14.

On the key considerations:
- Currency is the dominant risk and the one the estimate cannot forecast. The yield method assumes a flat dollar, so most of the 9.16% volatility is unpriced FX noise around this mean.
- The credit spread input is a US IG proxy, not a European series.
- The index is effectively a euro corporate position, and the thinnest in the fixed-income sleeve. Its noisy history is one more reason not to lean on historical_erp.
- The estimate does not make this asset clearly preferable to holding intl_sovereigns and ig_corporates separately. Its currency leg duplicates the former and its credit leg the latter. Its only modest contribution is euro-denominated credit carry, which a separate allocation can largely replicate.

Confidence is medium: the candidates agree, but the inputs are proxies and the FX exposure is unhedged. The governing IPS (config/ips.yaml) is ratified.
