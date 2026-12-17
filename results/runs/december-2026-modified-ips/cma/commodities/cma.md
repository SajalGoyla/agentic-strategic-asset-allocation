# CMA — commodities

**Expected return:** 5.78% (3y, nominal, arithmetic)  
**Volatility:** 19.20%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 35%, historical_erp 30%, regime_adjusted 35%  
**Candidate range:** 4.82% to 6.53% (tight); -0.09pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.53 | 0.50 | risk_free_pct +4.28, excess_return_pct +2.25, months +443.00 | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.82 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct -0.49, unconditional_excess_return_pct +3.21, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.11 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.83, market_weight_pct +0.10, risk_aversion +2.50 | Equilibrium excess return +1.83% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 5.87 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle, but only at low confidence (0.40), with a 25-40% recession probability over the horizon. For commodities that combination is two-sided. Late-cycle inflation pressure and tight supply have historically favoured the asset. The transition into recession is where it suffers most, because demand-driven crude drawdowns hit an energy-heavy index hard; Key consideration 4 is that DBC is largely an oil position. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. No valuation method exists here, so the tilt falls on regime_adjusted. One caveat: that candidate, and the regime_fit signal, condition on past 'expansion' months rather than late-cycle. The input does not match today's label. Its direction (-0.49% forward excess against +3.21% unconditional) is still consistent with what a late-cycle-to-slowdown path usually means for commodity carry and spot. I therefore keep it at a modest overweight rather than its stated 0.40 confidence share, and do not lean on it harder.

**Valuation context.** Key consideration 5 applies directly: commodities have no yield and no earnings, so there is no valuation anchor. That is why inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are correctly unavailable, and I do not try to substitute for them. The closest substitutes are curve shape, inventories and marginal cost. None of these is in the candidate set, so valuation cannot tilt the estimate either way. Key considerations 1 and 2 matter for reading historical_erp. Its 2.25% excess is taken from the fund's spliced total-return history, not from spot oil or copper. It therefore already nets roll yield and should not be inflated by recent spot strength. However, the 1990-2026 sample contains the 2000s supercycle and backwardated curves. The post-2006 contango era earned much less. For that reason I underweight historical_erp relative to its 0.50 confidence. The recent 1-year return of 31.65% is spot- and roll-driven momentum, not evidence of a higher forward premium.

**Signal alignment.** The composite of +0.25 is almost entirely technical. Relative momentum ranks first of 18 and 12-1 momentum is strong. Against that, mean reversion is -0.37 after a stretched 36-month run, and trend is flat. The macro alignment signals are all near zero, so the fundamental read gives no directional support. Momentum argues for not cutting to the regime_adjusted floor. The 3-year horizon is long enough for 12-month momentum to decay and for the mean-reversion signal to matter. I therefore treat the signals as roughly offsetting. The final figure sits just below the auto-blend, which hedges against a reversal of the recent run rather than chasing it.

**Rationale.** Dispersion is tight (1.70pp), so the choice moves the estimate by only a fraction of a point. The custom blend puts 35% each on regime_adjusted (4.82) and bl_equilibrium (6.11) and 30% on historical_erp (6.53), giving 5.78%. That is slightly below the 5.87% auto-blend. I trim historical_erp because its sample is flattered by the supercycle era, when roll yield was more favourable than today's contango-prone structure. I modestly lift regime_adjusted because Exhibit 4 favours it in late cycle and the recession probability is material. Its conditioning on 'expansion' months, not late-cycle, is a known mismatch and is why it is not weighted more heavily. BL_equilibrium is a reasonable CAPM anchor, but it rests on a 0.1% ETF-AUM weight, which is a thin proxy. At 19.2% volatility, 5.78% implies an excess of about 1.5% over the 4.28% T-bill and an ex-ante Sharpe near 0.08. That is consistent with Key consideration 3: commodities belong in the portfolio as an inflation hedge with the strongest inflation sensitivity in the universe, not as a return source. Confidence is low because there is no valuation anchor, the regime call is itself low-confidence, and the asset is roll- and oil-dominated. The governing IPS (config/ips.yaml) is ratified, and this estimate is made under it.
