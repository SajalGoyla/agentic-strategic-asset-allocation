# CMA — intl_corporates

**Expected return:** 2.70% (3y, nominal, arithmetic)  
**Volatility:** 8.46%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 50%, historical_erp 10%, regime_adjusted 40%  
**Candidate range:** 2.35% to 4.76% (tight); -0.50pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 4.76 | 0.30 | risk_free_pct +1.54, excess_return_pct +3.22, months +360.00 | +3.22% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 2.35 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct +0.10, unconditional_excess_return_pct +2.38, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.10% a year (all months +2.38%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.57 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +1.03, market_weight_pct +0.01, risk_aversion +2.50 | Equilibrium excess return +1.03% at a 0.0% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: BAMLC0A0CM has no observation by 2020-01-31 |
| `auto_blend` | 3.20 | 0.33 | weight:historical_erp +0.32, weight:regime_adjusted +0.26, weight:bl_equilibrium +0.42 | Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%. |

## Judgment

**Regime logic.** The stage-1 regime is a mature expansion, extended by 2019 easing, with late-cycle risk still live (medium confidence 0.50, recession probability 20-30%). For this asset the forward-looking regime evidence is weak. The regime_adjusted candidate shows that after past expansion months, PICB's excess return over the next three years averaged only +0.10% a year, against +2.38% unconditionally. That pattern fits an unhedged EUR-heavy bond position: expansions tend to coincide with a firm dollar, which erodes the currency leg, and credit spreads have little room left to tighten. Late-cycle logic favours regime and valuation-anchored methods, so I put 40% on regime_adjusted. I do not take it alone: the credibility weight is 0.69 and the regime-fit signal is only mildly negative (-0.11).

**Valuation context.** The yield_building_block candidate, which would normally be the anchor at a horizon near duration, is unavailable. Its credit input, BAMLC0A0CM, has no observation by 2020-01-31. That looks like a data gap, not a judgement about the asset, and the input was only ever a proxy: the US IG spread standing in for European corporate credit (Key consideration 2). Without it, valuation enters through the yield_level signal at -0.69. The German 10-year yield is near the bottom of its own history, roughly negative to flat, and UK gilts are under 1%, so local starting yields on mostly EUR-denominated corporate issuance (consideration 3) are well under 1%. The historical_erp figure of 4.76% is built on a 1990-2020 sample of secular falling yields and spread compression that cannot repeat from these levels, so I hold it to 10%. In USD terms, an unhedged holder's expected return is roughly the local yield plus the expected currency drift. Interest parity puts that in the low 2s, which supports the lower half of the range.

**Signal alignment.** The composite signal is -0.29, and the valuation signal (yield_level -0.69) dominates it. Relative momentum is weak at -0.44 against the other 17 classes. Absolute momentum and trend are modestly positive (+0.19 each), reflecting the strong 9.4% trailing-year return from falling yields. That recent strength is the mechanism that has used up future return, not evidence of more to come. The macro alignment scores sit near zero, consistent with the dollar, not growth or inflation, being the first driver (consideration 1). The signals confirm the direction of the lower-end methods, so I lean toward regime_adjusted and bl_equilibrium rather than hedging toward the historical premium.

**Rationale.** The governing IPS is ratified. Final estimate: 2.70%, from a custom blend of bl_equilibrium 50%, regime_adjusted 40% and historical_erp 10%, held at low confidence. Dispersion is tight (2.41pp), but all three available candidates are second-best for a bond, because the yield building block is missing for a data reason. BL gets the largest weight because it is forward-consistent with the covariance structure. Its 0.0% market weight means the premium comes entirely from covariance with the equity-heavy ETF portfolio, mostly the currency leg, not from asset-class size, which is one more reason not to rely on it alone. I placed the estimate below the 3.20% auto-blend because the auto-blend gives the stale historical premium 32% despite record-low local yields. The result is an implied Sharpe of about 0.14 at 8.46% volatility, most of it currency risk. That deliberately does not make this asset look clearly better than intl_sovereigns or ig_corporates (consideration 5). US IG starting yields were higher in January 2020, and this asset's currency leg duplicates intl_sovereigns. Its index is also the thinnest in the fixed-income sleeve (consideration 4), so the history behind every candidate is noisier than for LQD. Once the credit input is restored, a rerun should re-anchor on yield_building_block.
