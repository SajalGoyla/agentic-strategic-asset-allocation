# CMA — emerging_markets

**Expected return:** 9.72% (3y, nominal, arithmetic)  
**Volatility:** 22.14%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 25%, historical_erp 30%, inverse_gordon 30%, regime_adjusted 15%  
**Candidate range:** 7.83% to 27.68% (wide); -3.12pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 11.35 | 0.50 | risk_free_pct +4.28, excess_return_pct +7.07, months +443.00 | +7.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 7.83 | 0.40 | risk_free_pct +4.28, regime_excess_return_pct +2.59, unconditional_excess_return_pct +6.05, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +6.05%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 9.21 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +4.93, market_weight_pct +1.75, risk_aversion +2.50 | Equilibrium excess return +4.93% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 9.46 | 0.29 | dividend_yield_pct +2.42, net_buyback_yield_pct +0.00, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct +0.00, variance_addback_pct +2.45 | 2.41% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 2.45% variance add-back (dividends from WRDS 2026-11; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 27.68 | 0.35 | earnings_yield_pct +22.74, inflation_pct +2.49, variance_addback_pct +2.45 | 22.74% real earnings yield (EEM trailing earnings yield) + 2.5% expected inflation + 2.45% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 12.84 | 0.40 | weight:historical_erp +0.26, weight:regime_adjusted +0.21, weight:bl_equilibrium +0.21, weight:inverse_gordon +0.15, weight:implied_erp_cape +0.18 | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle, but only at low confidence (0.40). Monetary policy is restrictive (-0.32), inflation is above trend and HY spreads are widening. For EM equity that mix is unfavourable. Restrictive US real rates and late-cycle dollar strength tighten EM funding and compress multiples together (consideration 3), and a 25-40% US recession probability hits the highest-volatility asset in the universe hardest. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods, so I keep regime_adjusted (7.83%) at a meaningful weight as a downside anchor. I do not lean on it heavily, for two reasons. First, its components condition on past 'expansion' months, not late-cycle, so it does not measure today's regime directly. Second, regime confidence is only 0.40. The net effect is a modest pull below the unconditional history, not a regime-driven markdown.

**Valuation context.** EM is the cheapest equity block in the universe on CAPE. The implied_erp_cape candidate (27.68%) rests on a 22.74% real earnings yield from EEM trailing E/P, which implies a P/E near 4.4. That is not a plausible reading of an index trading around 12-15x trailing earnings, so I treat it as a data or proxy error and give it zero weight. Taking it at face value would also contradict consideration 4. Following the paper, which marked EM down only about 0.2% despite CAPE near 13, I treat most of the discount as standing compensation for governance, state ownership, capital controls and China policy risk (consideration 2), not mispricing likely to close within 3 years. That is also why inverse_gordon carries zero valuation drift, which I accept. Its 2.4% dividend yield understates payout because it has no buyback data, but EM net buybacks are small and dilution is common, so the error is minor; it gets substantial weight as the cash-flow anchor. Cheap valuations argue for historical and equilibrium methods over a purely backward regime figure, and the blend reflects that.

**Signal alignment.** The composite is barely positive (+0.09) and internally split. Relative momentum is strong (+0.78), consistent with EM's 17.5% 3-year return, which was largely a semiconductor-cycle story via Taiwan and Korea. Against that, trend is below the 10-month average (-0.36) and mean reversion flags a stretched 36-month run (-0.47). Macro alignments are all near zero. The signals neither confirm an above-history estimate nor justify a deep cut. They support a figure slightly below the long-run arithmetic history, hedging the risk that the semiconductor-led run reverses as the cycle matures.

**Rationale.** I use a custom blend: historical_erp 30%, inverse_gordon 30%, bl_equilibrium 25%, regime_adjusted 15%. The result is 9.72%, within the [7.83, 27.68] range.

The main departure from the 12.84% auto-blend is excluding implied_erp_cape. Its 22.74% earnings yield is implausible for EEM and alone lifts the blend by about 3pp; consideration 4 also warns against assuming the CAPE discount closes. survey_consensus and yield_building_block are unavailable, and I import no carry or local-rate reasoning from usd_em_debt (consideration 5).

The remaining four candidates cluster between 7.8% and 11.4%, which is a reasonable dispersion for an asset this volatile.

Cross-checks:
- Since-1990 geometric return of 7.67% plus about 2.4pp variance add-back gives roughly 10% arithmetic, close to the estimate.
- The implied Sharpe of about 0.25 ((9.72-4.28)/22.14) sits sensibly below US large cap's risk-adjusted range, and is consistent with the highest-volatility asset in the universe carrying a premium that a risk-based PC method will still weight lightly (consideration 1).

Confidence is low: the regime call is uncertain, the asset is effectively a China-policy plus semiconductor-cycle bet, and short-run returns depend on the dollar.

The governing IPS (config/ips.yaml) is ratified.
