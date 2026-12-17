# CMA — short_treasuries

**Expected return:** 4.65% (3y, nominal, arithmetic)  
**Volatility:** 1.69%  
**Confidence:** medium_high  
**Selection:** custom_blend — bl_equilibrium 15%, yield_building_block 85%  
**Candidate range:** 4.28% to 5.13% (tight); -0.08pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.13 | 0.30 | risk_free_pct +4.28, excess_return_pct +0.85, months +443.00 | +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 5.04 | 0.25 | risk_free_pct +4.28, regime_excess_return_pct +0.79, unconditional_excess_return_pct +0.68, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.79% a year (all months +0.68%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.28 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct -0.00, market_weight_pct +1.70, risk_aversion +2.50 | Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.71 | 0.80 | yield_pct +4.70, credit_loss_pct -0.00, variance_addback_pct +0.01 | 4.70% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 4.73 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle at low confidence (0.40): restrictive real rates, monetary_policy at -0.32, and a 25-40% recession probability. For a 1-3 year Treasury sleeve this matters through the expected short-rate path. In a late-cycle turn the Fed eases, which is Key consideration 5. Over a 3-year horizon longer than the sleeve's ~1.9-year duration, the early price gain from falling rates is partly given back as coupons and maturities roll into lower yields. That argues for shading slightly below the starting yield, not above it. The regime_adjusted candidate (5.04) conditions on months labelled 'expansion', not on today's late-cycle call. Its conditioning does not match the stage-1 regime, so I give it zero weight. Its premium (+0.79% vs +0.68% unconditional) is also too close to the unconditional figure to carry independent information.

**Valuation context.** The yield level is the valuation lens here, and it is attractive. The yield_level signal is +0.71, with DGS2 high against its own history. Carry is the return (Key consideration 1). The mean of DGS1/2/3 is 4.70%, against a 4.28% T-bill, so the front end slopes upward. Roll-down is therefore positive rather than a drag (Key consideration 4), and the starting yield is a sound anchor with no credit loss to net out. historical_erp (5.13) is a 1990-2026 average earned during a secular fall in yields. It embeds capital gains that cannot repeat from today's starting point, so I give it zero weight. bl_equilibrium (4.28) is a CAPM artefact: a ~0 premium for a market-portfolio hedge at a 1.7% ETF weight. It is not a valuation view, but it is a useful floor that equals cash carry. I use it at a small weight to represent reinvestment risk, not as a co-equal estimate.

**Signal alignment.** Composite +0.22, driven almost entirely by yield_level (+0.71). The macro alignment signals are all near zero, consistent with the asset's tiny factor exposures. mean_reversion is -0.49: the 36-month return of 3.79% follows a weak 2021-22 base and partly reflects the move into a high-carry regime. For a carry asset this is mostly noise, not a forecast of price loss. regime_fit is -0.22, but it is again keyed to 'expansion' months. Signals confirm that the yield anchor is sound. Nothing argues for going above the starting yield, and the small shading toward cash reflects the late-cycle reinvestment risk.

**Rationale.** Tight dispersion (0.86pp) is expected for a short Treasury sleeve. The decision is how far to trust the starting yield, and here it is the strongest candidate (confidence 0.80) at a horizon near duration. I weight yield_building_block 85% and bl_equilibrium 15%, giving 4.65%, slightly below the 4.73% auto-blend. Specific reason for departing from the pure yield figure: the 3-year horizon exceeds the ~1.9-year duration. With late-cycle conditions and a 25-40% recession probability, a falling short-rate path would lower reinvestment yields in years 2-3. The modest weight on the cash-carry anchor (4.28%) prices that in without over-forecasting cuts. I excluded historical_erp, which is inflated by the 1990-2026 secular yield decline, and regime_adjusted, which is conditioned on expansion months rather than the stage-1 late-cycle call. Flags for downstream portfolio construction: (1) With volatility of only 1.69%, even a small premium over T-bills gives this sleeve one of the highest ex-ante Sharpe ratios in the universe. Return-optimised PC methods will tend to crowd into it; treat that as an arithmetic artefact of low volatility, not as a strong return view. Shading to 4.65% trims, but does not remove, that tilt. (2) The sleeve is a near-substitute for cash and highly correlated with it; large weights in both amount to one position. Governing IPS (config/ips.yaml) status: ratified.
