# CMA — cash

**Expected return:** 1.13% (3y, nominal, arithmetic)  
**Volatility:** 0.62%  
**Confidence:** medium  
**Selection:** custom_blend — survey_consensus 60%, yield_building_block 40%  
**Candidate range:** 0.10% to 1.75% (tight); +0.61pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 0.10 | 0.30 | risk_free_pct +0.19, excess_return_pct -0.09, months +384.00 | -0.09% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 0.13 | 0.25 | risk_free_pct +0.19, regime_excess_return_pct -0.05, unconditional_excess_return_pct -0.08, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged -0.05% a year (all months -0.08%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.19 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct -0.00, market_weight_pct +1.34, risk_aversion +2.50 | Equilibrium excess return -0.00% at a 1.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 1.75 | 0.50 | survey_pct +1.75, variance_addback_pct +0.00 | SPF median BILL10 1.75% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 0.19 | 0.80 | yield_pct +0.19, credit_loss_pct -0.00, variance_addback_pct +0.00 | 0.19% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 0.52 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** The stage-1 regime is late cycle with an inflation squeeze and imminent policy tightening. For cash that is the decisive fact, because the return is simply the average overnight rate the Fed sets over the next three years. In January 2022 the funds rate sits at the zero floor while inflation runs far above target. The tightening the regime label describes means the 3-year average bill rate will be well above today's 0.19%. The near-zero monetary_policy score (+0.02) is a level reading, not a path forecast, so it does not argue against lift-off. With 15-25% recession odds, the hiking cycle could be cut short, which argues for staying short of the 1.75% long-run survey figure rather than reaching it. The regime-adjusted candidate cannot express any of this. It estimates an excess return of cash over itself, which is structurally about zero, and then re-adds today's bill yield, so the regime enters it only as noise.

**Valuation context.** Cash has no valuation in the equity sense. Its lens is the policy path (DTB3, DGS1MO, DFF), and all three are pinned near zero after the pandemic easing. The yield_level signal (-0.33) correctly says the starting yield is low against its own history. For a bond, the starting yield is the best predictor at a horizon near duration. Cash, however, has a duration of about one month against a 36-month horizon, so the starting yield predicts only the first few weeks of the return. That is why yield_building_block, despite its 0.80 confidence, cannot carry the estimate alone. Key consideration 2 says a 3-year CMA must average the expected path, not quote today's bill. The SPF BILL10 median of 1.75% is the only candidate that embeds an expected path, but it is a 10-year average, and normalisation takes time. A path that starts at 0.19% and climbs toward the 1.75% long-run level averages roughly 1.1% over three years. That is consistent with a hiking cycle of the size then widely anticipated. Real return is deeply negative against prevailing inflation, so cash fails the CPI + 3% objective by construction (key consideration 4). That is a true statement about the asset, not a reason to move the number.

**Signal alignment.** The composite of -0.14 is driven by negative 12-1 momentum (-0.41) and trend (-0.40). Both reflect the BIL price drifting as bill yields sat at or below zero after fees, i.e. the trailing 1-year return of -0.10%. These are backward-looking readings of the zero-rate period. They do not forecast cash's forward return, which is set mechanically by the policy path. The regime_fit signal (+0.37) is the one that points the right way: cash historically earned more in late-cycle months, because policy rates are typically being raised then. That confirms the upward tilt away from the spot yield. The macro alignment signals are all near zero, consistent with cash's lack of growth, inflation and dollar exposure. I hedge the technicals by not going all the way to the survey figure, but I do not let them pull the estimate toward 0.19%.

**Rationale.** I blend survey_consensus at 60% and yield_building_block at 40% for 1.13% (0.6 x 1.75 + 0.4 x 0.19 = 1.126). The yield_building_block anchors the near end of the path at today's 0.19% bill yield. The survey supplies the expected normalisation that the regime's imminent tightening implies. Together they approximate a 3-year average overnight rate on a gradual hiking path, which is the build-up key consideration 2 requires.

I give zero weight to historical_erp, regime_adjusted and bl_equilibrium. For the risk-free asset each one measures an excess return of cash over T-bills, which is structurally about zero (-0.09%, -0.05%, -0.00%), and then adds back the same 0.19% spot bill yield. They are three restatements of the spot yield, not independent evidence. The auto-blend (0.52%) counts that spot yield four times over and so understates the path. Their confidence scores reflect generic priors, not applicability here.

Dispersion is tight at 1.66pp. It reflects a horizon mismatch between a one-month yield and a ten-year survey, not a data error. Confidence is medium because the pace and extent of hiking were uncertain and the recession probability is non-trivial.

Consequences:
- **Sharpe denominator.** Under decision 38 this 1.13% becomes the risk-free rate for every Sharpe ratio in the universe. Using the forward-looking path rather than 0.19% lowers every asset's implied Sharpe by roughly 0.9pp of excess return, and it is internally consistent with cash's own CMA. This is the most consequential number in the set (key consideration 1).
- **Variance-minimising methods.** Cash's 0.62% volatility remains the universe floor, so those methods will still gravitate to it absent IPS floors (key consideration 3).
- **Return objective.** With inflation far above the yield, cash cannot meet CPI + 3%. Its case is liquidity and optionality as the funding account, which no expected-return number captures (key considerations 4 and 5).

The IPS governing this run is ratified.
