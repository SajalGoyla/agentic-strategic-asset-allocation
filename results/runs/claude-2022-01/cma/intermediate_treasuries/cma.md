# CMA — intermediate_treasuries

**Expected return:** 1.66% (3y, nominal, arithmetic)  
**Volatility:** 6.16%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 15%, yield_building_block 85%  
**Candidate range:** -0.01% to 3.79% (moderate); -0.62pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.79 | 0.30 | risk_free_pct +0.19, excess_return_pct +3.60, months +384.00 | +3.60% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.75 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct +3.49, unconditional_excess_return_pct +3.67, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.49% a year (all months +3.67%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | -0.01 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct -0.20, market_weight_pct +1.74, risk_aversion +2.50 | Equilibrium excess return -0.20% at a 1.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | 2.99 | 0.50 | survey_pct +2.80, variance_addback_pct +0.19 | SPF median BOND10 2.80% a year over 10 years + 0.19% variance add-back. |
| `yield_building_block` | 1.95 | 0.80 | yield_pct +1.76, credit_loss_pct -0.00, variance_addback_pct +0.19 | 1.76% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 2.28 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** The late-cycle regime comes with an inflation squeeze and imminent Fed tightening. For a 7-10 year Treasury that means the near-term yield path is skewed upward. With duration around 7.5 years, a further 50-100bp rise costs roughly 3.5-7% of price. Over a 3-year horizon, which is well short of duration, reinvestment at higher yields only partly recoups that loss. The regime therefore argues for shading the estimate below the starting-yield anchor rather than above it. The regime_adjusted candidate (3.75%) is built from 88 late-cycle months drawn almost entirely from the 1990-2020 secular bull market in bonds, when late-cycle phases ended in rate cuts. It does not describe a late cycle that starts with real rates deeply negative and policy about to tighten, so I gave it zero weight.

**Valuation context.** Valuation is the dominant lens for this asset, and it is unfavourable. The 7- and 10-year yields average 1.76%, near the bottom of their history, and the yield_level signal reads -0.46. Starting yield is the most defensible predictor here (key consideration 1), so yield_building_block (1.95%, confidence 0.80) anchors the estimate. The historical candidates (3.79% and 3.75%) embed a ~3.6pp excess return that came from yields falling from around 8% to near 1% since 1990. That capital-gain tailwind cannot repeat from a 1.76% starting point, so their headline overstates the forward return and I excluded both. survey_consensus (2.99%) is a 10-year SPF expectation that assumes yields normalise over a decade. That is a mismatch with a 3-year horizon, and it would reward the very yield rise that hurts prices in the interim, so I excluded it as well. Nominal bonds have no protection against an inflation surprise (consideration 5), which makes risk around the starting yield asymmetric to the downside.

**Signal alignment.** The signals confirm a below-anchor tilt rather than contradicting it. The composite is -0.31: momentum_12_1 is -0.60, the bond is trading below its 10-month trend, and it ranks poorly against the other 17 assets. The 1-year return is already -3.3%, reflecting the start of the repricing. The macro alignment signals are near zero and add little information. Mean reversion (+0.13) is the only mildly positive reading and does not outweigh the rest. I hedged in the signals' direction by giving a modest weight to the bearish candidate rather than moving outside the starting-yield framework.

**Rationale.** Final estimate: 1.66%, a custom blend of 85% yield_building_block (1.95%) and 15% bl_equilibrium (-0.01%). The starting yield is the anchor, as both the shared guidance and key consideration 1 require. The departure from it is specific and stated: over a 3-year horizon shorter than the 7.5-year duration, a tightening late cycle with inflation pressure makes a rising-yield path more likely than a stable one, and that path delivers less than the entry yield over the horizon. bl_equilibrium is a CAPM artifact that assigns Treasuries a near-zero premium for hedging an equity-heavy, ETF-weighted market. Treated as a forecast it deserves little trust, which is why it carries only a 15% weight, used as a downside hedge. It also cuts against the hedge value of this asset: the negative stock-bond correlation is regime-dependent and may fail in an inflationary tightening, as consideration 2 warns. The historical, regime-adjusted and survey candidates are excluded for structural reasons: secular-decline bias in the first two and a 10-year horizon mismatch in the survey. They are not dismissed for disagreeing with the anchor. The result sits about 0.6pp below the auto-blend (2.28%), which overweighted backward-looking methods. Because this sleeve is 30% of the IPS benchmark (consideration 3), I avoided a larger adjustment: 1.66% stays within 0.3pp of the starting-yield candidate. Volatility of 6.16% should be read as a floor in an inflationary state (consideration 5). Governing policy is config/ips.yaml, which is ratified.
