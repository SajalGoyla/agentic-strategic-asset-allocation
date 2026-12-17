# CMA — us_large_cap

**Expected return:** 7.31% (3y, nominal, arithmetic)  
**Volatility:** 14.75%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 15%, historical_erp 10%, implied_erp_cape 25%, inverse_gordon 25%, regime_adjusted 5%, survey_consensus 20%  
**Candidate range:** 3.89% to 13.09% (wide); -1.11pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 12.76 | 0.50 | risk_free_pct +4.28, excess_return_pct +8.48, months +443.00 | +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.09 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct +8.98, unconditional_excess_return_pct +8.38, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.50 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +4.22, market_weight_pct +49.16, risk_aversion +2.50 | Equilibrium excess return +4.22% at a 49.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 3.89 | 0.60 | dividend_yield_pct +0.99, net_buyback_yield_pct +1.36, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct -4.14, variance_addback_pct +1.09 | 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y). |
| `implied_erp_cape` | 6.06 | 0.50 | earnings_yield_pct +2.48, inflation_pct +2.49, variance_addback_pct +1.09 | 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back. |
| `survey_consensus` | 8.09 | 0.50 | survey_pct +7.00, variance_addback_pct +1.09 | SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back. |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 8.42 | 0.49 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.14, weight:inverse_gordon +0.21, weight:implied_erp_cape +0.17, weight:survey_consensus +0.17 | Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%. |

## Judgment

**Regime logic.** Stage 1 calls the regime late-cycle, but only at low confidence (0.40). Real rates are restrictive (monetary_policy -0.32), inflation is above trend and high-yield spreads are widening. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. The regime_adjusted candidate here, however, is conditioned on past months labelled 'expansion', not late-cycle. Its 13.09% is the forward return after expansion months, which is a different regime from the one stage 1 identified. Because the input does not match today's regime, I cut it to 5% rather than raising its weight as the late-cycle rule would suggest. The late-cycle tilt is applied instead through the valuation methods (inverse_gordon and implied_erp_cape, 50% combined). This also fits the asset's long-duration, tech-heavy composition, which makes it vulnerable to restrictive real yields. A 25-40% recession probability over the 3-year horizon argues against leaning on the backward-looking historical premium.

**Valuation context.** CAPE of 40.3 is extreme, roughly 1.5 times the post-1990 median of 26.4. The CAPE valuation signal reads -0.77. Both valuation methods point well below history: 3.89% from Gordon and 6.06% from the CAPE earnings yield. The Gordon build already uses net payout, 0.99% dividends plus 1.36% net buybacks. Key consideration 4, the buyback yield, is therefore handled and I did not adjust for it again. Its low headline comes from the -4.14pp valuation-change term, which assumes CAPE reverts to its median over 10 years. Mean reversion is real but slow, and a 3-year horizon is short for it to play out. I therefore do not take Gordon as the sole anchor and pair it with the CAPE yield, which carries no reversion assumption. The valuation methods and the historical method disagree by about 7-9pp. That gap is the core information here: a 1990-2026 average of 8.5% excess return was earned largely through multiple expansion that cannot repeat from CAPE 40. Concentration in the top ten names, about a third of the index, and in AI-linked technology adds to the valuation risk. Today's earnings yield depends on a few firms sustaining exceptional margins.

**Signal alignment.** The composite is -0.27, which is moderately bearish. The bearish signals come from valuation (CAPE -0.77), 3-year mean reversion (-0.41, after an 18.5% annualised 3-year run) and trend (-0.24, price below its 10-month average). Macro alignment signals are near zero, so they neither confirm nor contradict. The positive signals are relative momentum (+0.44) and regime_fit (+0.23). Regime_fit, like the regime_adjusted method, is computed on expansion months and so carries the same regime mismatch. The signals confirm the direction the valuation methods point, toward a below-history return, which supports pulling the estimate below the 8.42% auto-blend. Strong relative momentum is a reason not to go all the way to the valuation floor over a 3-year horizon. On the dollar, a strong dollar is a headwind to the roughly 40% of revenue earned abroad. The index return can still hold up on safe-haven flows, so I do not read the dollar's positive return sensitivity as an earnings tailwind.

**Rationale.** I use a custom blend at 7.31%, inside the 3.89-13.09% range and about 1.1pp below the auto-blend. The weights are:
- inverse_gordon 25%
- implied_erp_cape 25%
- survey_consensus 20%
- bl_equilibrium 15%
- historical_erp 10%
- regime_adjusted 5%

The auto-blend weights by each method's own confidence. It therefore gives about 31% to the two backward-looking methods, historical and regime-adjusted, whose assumptions fail at CAPE 40. The regime method's input is also conditioned on the wrong regime. I shift that weight to the valuation methods, which suit a late-cycle, stretched-valuation environment. Survey consensus (SPF 7.0% compound) and BL equilibrium (8.5%) are kept as independent anchors near the middle of the range. This tempers the Gordon method's 10-year reversion assumption, which is aggressive for a 3-year horizon.

The result implies roughly a 3pp premium over the 4.28% T-bill. That is about 0.2 of Sharpe at 14.75% volatility, low but consistent with record valuations and restrictive real rates.

Confidence is low for three reasons: the regime call is low-confidence, dispersion is 9.2pp, and the return depends heavily on a few mega-cap technology names. The S&P 500 is 60% of the IPS benchmark, so this estimate moves every tracking-error figure in the pipeline. That is a further reason to stay near the consensus-and-equilibrium centre rather than at either extreme. The governing IPS (config/ips.yaml) is ratified.
