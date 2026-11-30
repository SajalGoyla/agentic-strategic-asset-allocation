# CMA — ig_corporates

**Expected return:** 3.00% (3y, nominal, arithmetic)  
**Volatility:** 6.39%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 10%, regime_adjusted 10%, yield_building_block 80%  
**Candidate range:** 2.19% to 5.30% (moderate); -0.43pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.30 | 0.30 | risk_free_pct +1.54, excess_return_pct +3.76, months +360.00 | +3.76% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 4.26 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct +2.34, unconditional_excess_return_pct +3.56, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.34% a year (all months +3.56%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.19 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +0.65, market_weight_pct +4.65, risk_aversion +2.50 | Equilibrium excess return +0.65% at a 4.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.94 | 0.56 | yield_pct +2.84, credit_loss_pct -0.10, variance_addback_pct +0.20 | 2.84% starting yield - 0.10% expected credit loss + 0.20% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 3.43 | 0.41 | weight:historical_erp +0.20, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.26, weight:yield_building_block +0.37 | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## Judgment

**Regime logic.** Stage 1 calls a mature expansion extended by the 2019 easing, with a flat curve and a goods soft patch keeping late-cycle risk live (confidence 0.50, recession probability 20-30%). For IG corporates that mix is two-sided. Continued expansion keeps defaults negligible but gives the spread little room to tighten further. A late-cycle turn would widen spreads, while Treasury yields would probably fall, and with about eight years of duration the Treasury rally would largely offset the spread widening. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. For a bond, the valuation method is the starting yield, so yield_building_block anchors the estimate. I gave regime_adjusted a small 10% weight because it is forward-looking: it uses the 3-year returns after past expansion months. Its +2.34% regime excess return still comes from 1990-2019, a period of falling yields, so it overstates what a 2.8% starting yield can deliver. The regime_fit signal (-0.06) agrees that expansion has historically been only modestly below average for this asset.

**Valuation context.** Valuation is stretched on both legs. The BAA yield-level signal is -0.69, so the starting yield is low against its own history. Decomposing the 2.84% proxy yield: roughly 1.9% is the Treasury leg at matching duration, and roughly 0.9-1.0pp is the spread leg. Expected credit loss is only 0.10pp, so the spread is mostly compensation for illiquidity and mark-to-market risk (consideration 2), and the yield is a sound starting point. My view is mainly about the Treasury leg. At sub-2% Treasury yields, the capital gains from falling rates that built the 5-6% trailing returns cannot repeat at scale over three years. On the spread leg, spreads near cycle tights cap the upside and leave the widening risk intact (consideration 4). That argues against any premium over the yield, not for one. The index is also now about half BBB (consideration 3), so the historical excess return was earned by a higher-quality index under falling yields. The building block already nets the 0.10pp loss, so I did not deduct credit loss a second time.

**Signal alignment.** The composite is -0.16, and the signals split by category. The technical signals are positive (momentum +0.74, trend +0.31, relative momentum +0.22). They reflect the 17.4% trailing 1-year return produced by the 2019 rate rally, and mean reversion (-0.18) already flags that run as stretched. The valuation signal, yield level at -0.69, is the dominant predictor of bond returns at a horizon near duration, and it points to returns well below the trailing 5-10y figures of 4.9-5.9%. The macro alignment signals are essentially zero. Momentum is a weak guide to a 3-year bond return, so I side with the valuation signal: the estimate sits near the starting yield and excludes the backward-looking historical premium. I did not shade below the yield, because carry and roll-down plus the modest regime contribution roughly balance the spread-widening risk.

**Rationale.** Final 3.00% = 0.80 x yield_building_block (2.94) + 0.10 x regime_adjusted (4.26) + 0.10 x bl_equilibrium (2.19). This is inside the [2.19, 5.30] range and close to the 2.94% building block.

Why the building block anchors it. The shared framework says the starting yield is the strongest candidate at a horizon near duration. The asset's considerations reinforce this for IG, where losses are small and the spread is mostly a liquidity and mark-to-market premium. Its 0.56 confidence understates its suitability here; its main weakness is that the yield is a proxy series.

What I excluded. I gave historical_erp (5.30) zero weight, departing from its 20% share of the auto-blend. Its +3.76% excess return comes from a 1990-2019 secular fall in Treasury yields that cannot recur from a sub-2% base. It was also earned by a higher-quality index than today's half-BBB market, so it overstates the forward return (considerations 1 and 3).

Why the small weights elsewhere.
- regime_adjusted is kept at 10% as the late-cycle regime input, though it shares the falling-yield bias.
- bl_equilibrium is kept at 10% as a low-side check. It is a CAPM artefact of ETF weights and the 0.58 equity correlation, and that correlation rises in stress (consideration 5). This is also why the asset should not be treated as an equity hedge in construction.

Outcome. The auto-blend's 3.43% would add about 0.4pp mainly through the historical premium I am rejecting.
- Bull case near 4%: a recession-driven Treasury rally that outweighs spread widening.
- Bear case near 2%: rising Treasury yields combined with spread widening from tight levels.

The governing IPS (config/ips.yaml) is ratified.
