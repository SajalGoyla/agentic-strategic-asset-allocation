# CMA — cash

**Expected return:** 1.50% (3y, nominal, arithmetic)  
**Volatility:** 0.62%  
**Confidence:** medium_high  
**Selection:** custom_blend — historical_erp 20%, regime_adjusted 20%, yield_building_block 60%  
**Candidate range:** 1.45% to 2.75% (tight); -0.29pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 1.45 | 0.30 | risk_free_pct +1.54, excess_return_pct -0.09, months +360.00 | -0.09% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 1.45 | 0.25 | risk_free_pct +1.54, regime_excess_return_pct -0.10, unconditional_excess_return_pct -0.08, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.08%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.54 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +0.00, market_weight_pct +1.17, risk_aversion +2.50 | Equilibrium excess return +0.00% at a 1.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 2.75 | 0.50 | survey_pct +2.75, variance_addback_pct +0.00 | SPF median BILL10 2.75% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 1.54 | 0.80 | yield_pct +1.54, credit_loss_pct -0.00, variance_addback_pct +0.00 | 1.54% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 1.79 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** The regime is a mature expansion extended by the Fed's three 2019 insurance cuts (funds target 1.50-1.75%), with a flat curve, a goods-sector soft patch and a 20-30% recession probability. Over a 3-year horizon the risk to the overnight-rate path is asymmetric to the downside. A resumed hiking cycle is unlikely with policy just eased and inflation near target. A slowdown would bring further cuts, and in a recession they would be fast and deep. Cash has a positive rates sensitivity and no growth or inflation exposure, so the regime matters only through the expected policy path. That path argues for averaging slightly below today's 1.54% bill yield, not above it. The regime-adjusted candidate (1.45%) agrees: after past expansion months, bills slightly lagged their starting yield. This is a policy-path effect, not a risk premium.

**Valuation context.** Cash has no valuation in the equity sense. Its lens is the policy path (DTB3 1.54%, DGS1MO and DFF near the 1.55-1.60% effective rate). Key consideration 2 says the CMA must be the expected average overnight rate over 3 years, not today's quote. In January 2020 the front end priced roughly one more cut, with 1-2 year yields around 1.3-1.5%. That implies a 3-year average modestly under the current bill yield. The yield_building_block (1.54%) is the anchor because it is the starting point of that path. The survey_consensus (2.75%) is SPF BILL10, a 10-year average that assumes eventual normalisation. Its horizon does not match ours, and it sits above both the forward curve and the current funds rate, so I give it zero weight. The yield_level signal (-0.02) confirms yields sit near the middle of their own post-1990 history once the zero-bound decade is included, so this is neither a stretched nor a depressed reading.

**Signal alignment.** The composite (-0.10) is mildly negative but mostly irrelevant to a T-bill. Relative momentum (-0.89) only says risk assets outran cash, which carries no information about the bill path. The informative pieces are the macro alignments. Monetary_policy_alignment (-0.08) and inflation_alignment (-0.21) lean against higher short rates, and regime_fit (-0.24) shows cash returns in expansions below their unconditional mean. All of these point to a flat-to-lower overnight path. That confirms tilting slightly below the starting yield and rejects the survey's higher normalisation path. Trend and 12-1 momentum are small positives that reflect the 2018-19 rate level already locked in, not the forward path.

**Rationale.** Final estimate: 1.50%. It is 60% yield_building_block (1.54%), 20% historical_erp (1.45%) and 20% regime_adjusted (1.45%), sitting at the lower end of the tight 1.45-2.75% range.

Why this blend:
- Cash has no risk premium (consideration 2). The two historical methods are used only because each equals the current bill yield less a ~0.1pp drag. That drag approximates the forward curve's mild downward slope and the downside skew of late-cycle policy. I do not treat them as estimates of a premium.
- I set survey_consensus to zero despite its 0.50 confidence. It is a 10-year normalisation forecast, and its inclusion lifts the auto-blend to 1.79%. That would overstate the 3-year average rate by ~0.3pp.

Why getting this right matters:
- Per decision 38 (consideration 1), this number is the pipeline's risk-free rate. An inflated cash CMA would lower every other asset's Sharpe ratio and distort the return-optimised rankings. A rate consistent with the 1.54% bill yield keeps cash's Sharpe near zero rather than negative, so it is no longer mechanically dominated.

Consequences for portfolio construction:
- Volatility is 0.62%, the floor of the universe (consideration 3). Variance-minimising PC methods will gravitate toward cash unless the IPS imposes floors and caps. That is a property of the asset's risk, not of this CMA.
- At 1.50% nominal against roughly 2% expected CPI, cash's real return is slightly negative. It cannot meet the CPI + 3% objective of the ratified IPS (consideration 4). Its role is funding and liquidity optionality, which no expected-return figure captures (consideration 5).

Confidence is medium-high: the path is near-mechanical, and the residual uncertainty is how far the Fed cuts if the late-cycle risk materialises.
