# CMA — intl_corporates

**Expected return:** 1.76% (3y, nominal, arithmetic)  
**Volatility:** 8.64%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 70%, regime_adjusted 30%  
**Candidate range:** 1.36% to 3.38% (tight); -0.59pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.38 | 0.30 | risk_free_pct +0.19, excess_return_pct +3.19, months +384.00 | +3.20% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 2.68 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct +2.55, unconditional_excess_return_pct +2.41, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.55% a year (all months +2.41%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.36 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +1.17, market_weight_pct +0.02, risk_aversion +2.50 | Equilibrium excess return +1.17% at a 0.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: BAMLC0A0CM has no observation by 2022-01-31 |
| `auto_blend` | 2.35 | 0.33 | weight:historical_erp +0.32, weight:regime_adjusted +0.26, weight:bl_equilibrium +0.42 | Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle, with an inflation squeeze and imminent policy tightening, at only medium confidence (0.50). That is a poor backdrop for a long-duration, low-yield EUR credit book. ECB normalisation pressure and rising Bund yields hurt price returns. A tightening Fed tends to support the dollar, which is this asset's strongest exposure (Dollar --). Late-cycle logic in Exhibit 4 favours regime-adjusted and valuation methods. No valuation method exists here, so I keep regime_adjusted as the second leg (2.68%). It looks forward three years from past late-cycle months, but carries only 0.59 credibility and is shrunk toward the unconditional premium. regime_fit is mildly negative (-0.03), so I do not let it dominate.

**Valuation context.** The asset's own lens is local long yields plus a credit spread, and at this date it points firmly low. German 10-year yields sit around zero and gilts near 1%, so EUR IG corporate yields are well under 1%. The yield_level signal (-0.59) confirms starting yields are near the bottom of their history. yield_building_block, the strongest candidate for bonds, is unavailable because the US IG spread proxy (BAMLC0A0CM) had no observation by the as-of date. That proxy was never a native European credit series anyway: European credit cycles are correlated with US ones but not identical, and any spread input would inherit that approximation. With no direct yield anchor, I lean on what the yield implies: a local carry of well under 1%, plus roughly a 0.4pp variance add-back. That puts the yield-implied figure near the bottom of the candidate range. historical_erp (3.38%) is excluded. Its 3.2% excess return comes from 1990-2021, a secular fall in European yields from high single digits to zero that cannot repeat from a near-zero start.

**Signal alignment.** The composite is -0.44, so signals lean clearly bearish and reinforce a low estimate. The 1-year return was -6.94%. Momentum (-0.68), relative momentum (-0.78) and trend (-0.50) are all weak, reflecting both rising Bund yields and a firming dollar. The macro alignment signals are near zero, so the bearish tilt comes from technicals and valuation rather than from the regime dimensions. Signals confirm the direction of the low-end candidates. I therefore place the estimate below the auto-blend (2.35%) rather than hedging toward the historical figure.

**Rationale.** Final estimate: 1.76%, from 70% bl_equilibrium (1.36%) and 30% regime_adjusted (2.68%). historical_erp gets zero weight because its premium is an artefact of the 1990-2021 bond bull market. Starting local yields near zero cannot reproduce it. The best bond candidate, the yield building block, is missing because the US IG spread proxy had no data by the as-of date. I use the low starting yield qualitatively to justify sitting near the bottom of the permitted range. bl_equilibrium is the closest of the available numbers to a yield-consistent figure. I note its limits: it rests on a near-zero (0.02%) ETF market weight, and its premium is driven by covariance with an equity-heavy market rather than by any yield view. The regime leg keeps some allowance for spread carry and possible dollar mean reversion over three years. Currency dominates this asset's risk: PICB is unhedged and mostly EUR-denominated, so the USD return is largely a euro bet with European credit attached. Volatility of 8.64% means the dollar can swamp the forecast in either direction, so confidence is low. PICB is also the thinnest index in the fixed-income sleeve, which makes its history noisy. Its currency leg duplicates intl_sovereigns and its credit leg duplicates ig_corporates. This estimate is not meant to make it look clearly preferable to either; its implied Sharpe of about 0.18 is modest. Governing policy is config/ips.yaml, which is ratified.
