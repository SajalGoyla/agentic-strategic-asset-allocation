# CMA — hy_corporates

**Expected return:** 6.37% (3y, nominal, arithmetic)  
**Volatility:** 8.42%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, yield_building_block 80%  
**Candidate range:** 6.03% to 7.98% (tight); -0.32pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 7.98 | 0.30 | risk_free_pct +4.28, excess_return_pct +3.70, months +443.00 | +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.92 | 0.25 | risk_free_pct +4.28, regime_excess_return_pct +2.35, unconditional_excess_return_pct +3.38, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.35% a year (all months +3.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.03 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.75, market_weight_pct +1.09, risk_aversion +2.50 | Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.45 | 0.80 | yield_pct +8.60, credit_loss_pct -2.50, variance_addback_pct +0.35 | 8.60% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY). |
| `auto_blend` | 6.69 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle, with restrictive policy, stagflationary risk and a 25-35% recession probability. For high yield the relevant question over three years is the default cycle, not the Fed path: with duration of about 3-4 years this is a spread position (consideration 4). Late cycle is when defaults start to rise and when the equity-like behaviour shows up (0.72 correlation with US large cap, consideration 3). So I shade the yield-based estimate down rather than up. The regime_adjusted candidate (6.92) is conditioned on 155 past months labelled 'expansion', and regime_fit also uses 'expansion' months. Neither matches today's late-cycle label. That is a stale or mismatched input, so I give it zero weight despite its nominal confidence. historical_erp (7.98) averages 1990-2026, a period of secularly falling yields and repeated spread compression. In a late-cycle, restrictive-policy setting it is not a guide, so it also gets zero weight.

**Valuation context.** Valuation is the strongest input here. The starting yield of 8.60% and the spread sit high against their own history (yield_level +0.85, credit_spread +0.84), so the entry point compensates well. Consideration 1 is the main trap: yield is not return. The yield_building_block candidate already nets a 2.50% expected credit loss, slightly above the ~2.4pp long-run haircut (4% defaults, 40% recovery), so I do not subtract it again. Two things argue against reading the 6.45% upward. First, callability caps the upside if spreads tighten while investors keep the downside, which gives a left skew that volatility does not show (consideration 2). Second, the liquid index excludes the weakest issuers, so the history behind the backward-looking candidates looks cleaner than the opportunity set (consideration 5). The horizon (3y) sits close to duration, the case where starting yield best predicts realised return.

**Signal alignment.** Valuation signals are strongly positive, technicals negative (trend -0.32, 12-1 momentum -0.23, mean reversion -0.12), and the macro alignment signals sit near zero. The weak price trend alongside a wide spread is consistent with spreads having widened recently. That is what lifted the yield, and it warns that the widening may not be finished in a late-cycle setting. The composite of +0.29 is driven almost entirely by the yield, which the yield_building_block already prices. I do not add a further upward tilt for it, since that would count the same information twice. The negative technicals and recession risk support the modest shading toward the lower, equilibrium candidate. No flow or positioning view is claimed, because none is sourced.

**Rationale.** Dispersion is tight at 1.95pp, so the choice is about which methods to trust. I take 80% yield_building_block (6.45), the strongest single candidate for a bond at a horizon near its duration. Its credit-loss deduction is already applied, and I do not apply it twice. I add 20% bl_equilibrium (6.03) as a modest hedge. It reflects the call asymmetry and left skew, a late-cycle recession probability of 25-35% that could push defaults above the long-run rate during the window, and negative technicals. This weighting gives 6.37%, which sits inside [6.03, 7.98] and slightly below the 6.69% auto-blend. I exclude historical_erp, which is inflated by a 1990-2026 sample of falling yields and spread compression on a survivorship-clean liquid index. I also exclude regime_adjusted, because it is conditioned on expansion months rather than the late-cycle regime now identified. Confidence is medium. The yield anchor is solid, but realised credit losses over a late-cycle window are the main uncertainty, and the equity-like drawdown behaviour (-30% max since 1990) means the distribution is skewed below the point estimate. The governing IPS (config/ips.yaml) is ratified.
