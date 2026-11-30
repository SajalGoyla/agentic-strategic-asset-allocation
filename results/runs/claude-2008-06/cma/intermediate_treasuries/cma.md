# CMA — intermediate_treasuries

**Expected return:** 4.21% (3y, nominal, arithmetic)  
**Volatility:** 6.10%  
**Confidence:** medium_high  
**Selection:** custom_blend — regime_adjusted 20%, yield_building_block 80%  
**Candidate range:** 3.99% to 5.19% (tight); -0.39pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.01 | 0.18 | risk_free_pct +1.64, excess_return_pct +3.37, months +221.00 | +3.37% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 5.07 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +5.13, unconditional_excess_return_pct +3.03, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.13% a year (all months +3.03%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | 5.19 | 0.50 | survey_pct +5.00, variance_addback_pct +0.19 | SPF median BOND10 5.00% a year over 10 years + 0.19% variance add-back. |
| `yield_building_block` | 3.99 | 0.80 | yield_pct +3.81, credit_loss_pct -0.00, variance_addback_pct +0.19 | 3.81% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 4.60 | 0.57 | weight:historical_erp +0.11, weight:regime_adjusted +0.14, weight:survey_consensus +0.29, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50), with a 55-75% recession probability. For a 7-10 year Treasury with about 7.5 years of duration, these two halves pull in opposite directions. Recession and weak financial conditions (-0.56) favour falling yields and capital gains: a 50bp decline spread over three years adds roughly 1.2pp a year. Energy-driven headline inflation caps how far the Fed can ease, and a nominal bond has no protection against an inflation surprise. The regime_adjusted candidate captures the recession tilt, since after past recession months Treasuries earned +5.13% excess. That evidence rests on 14 months and carries only a 0.19 credibility weight. Because the 3-year horizon is shorter than the duration, the yield path matters as well as the level. I give the regime view a modest 20% weight rather than letting it dominate.

**Valuation context.** Starting yield is the dominant predictor here. The mean of DGS7 and DGS10 is 3.81%, which gives a 3.99% building-block estimate with no credit loss. The yield_level signal (-0.57) shows yields are low against their own history, so there is little income cushion and the valuation lens argues against leaning toward the higher candidates. I excluded historical_erp (5.01%): the 1990-2008 sample is one long secular fall in yields, and its 3.37% excess return mostly reflects capital gains that cannot repeat from a 3.8% starting yield. I excluded survey_consensus (5.19%) for three reasons. It is a 10-year horizon figure rather than a 3-year one. The SPF reading is roughly a quarter old. Its 5% sits about 120bp above today's entry yield with no stated mechanism for that gap.

**Signal alignment.** The composite signal is mildly bearish (-0.12). The positive technicals (momentum +0.47, relative momentum +0.44) reflect the flight-to-quality rally of the past year, when the 1-year return was 11.4%. That run has pulled yields down and is partly reversing: trend is -0.28 as yields rose in Q2 2008, and mean reversion's +0.53 says the 3-year run is not stretched. The macro alignment scores are close to zero (+0.06 to +0.11), so they add little directional conviction. Overall the signals do not support departing materially above the starting yield. They are consistent with an estimate anchored on the yield plus a small allowance for recession-driven yield declines.

**Rationale.** The final CMA is 4.21%, a custom blend of 80% yield_building_block (3.99%) and 20% regime_adjusted (5.07%). Dispersion is tight at 1.2pp, so the choice is about anchoring rather than resolving disagreement. Consideration 1 says starting yield predicts the return over a horizon near duration, and nothing here justifies moving far from 3.8-4.0%. The 3-year horizon is shorter than the roughly 7.5-year duration, and recession odds are high, so a small tilt toward the regime evidence is warranted: falling yields would add price return. That evidence is thin (14 months, 0.19 credibility), which is why the tilt is capped at 20%. Historical_erp and survey_consensus get zero weight. The historical figure embeds the 1990-2008 secular yield decline. The survey is a stale, 10-year, above-yield view. On inflation (consideration 5), the asymmetric risk from energy prices argues against the higher candidates. The 6.1% volatility should be treated as a floor in an inflationary state, and the stock-bond hedge is not guaranteed (consideration 2). This sleeve is 30% of the IPS benchmark (consideration 3), so I deliberately kept the estimate conservative and close to the yield anchor. The result sits about 40bp below the auto-blend of 4.60%, which overweights the backward-looking and survey methods. The governing IPS is ratified.
