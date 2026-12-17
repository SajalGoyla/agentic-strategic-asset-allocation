# CMA — emerging_markets

**Expected return:** 9.71% (3y, nominal, arithmetic)  
**Volatility:** 22.14%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 30%, historical_erp 30%, inverse_gordon 25%, regime_adjusted 15%  
**Candidate range:** 7.83% to 27.68% (wide); -3.13pp vs. the auto-blend  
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

**Regime logic.** Stage 1 calls late cycle, with restrictive policy (monetary_policy -0.32) and a 25-35% recession probability, at only medium confidence (0.40). Exhibit 4 tilts late cycle toward regime-adjusted and valuation methods. EM equity has a negative sensitivity to rates and a strongly negative one to the dollar (key consideration 3), so a restrictive late-cycle backdrop that ends in risk-off dollar strength is a real downside path for this asset. The regime_adjusted candidate (7.83%) supports that caution, but its rationale conditions on months labelled 'expansion', not today's late_cycle label. It may therefore not measure the regime we are actually in, and the regime itself carries low confidence. I keep a 15% weight on it as a cautious anchor rather than the heavier weight Exhibit 4's late-cycle rule would give it. Black-Litterman carries 30% because, in a recession-tilted regime, an equilibrium premium that takes no return view is the more defensible prior.

**Valuation context.** EM is the cheapest equity market in the universe, but key consideration 4 warns that most of that discount compensates for governance, state ownership, capital controls and China policy risk (consideration 2: China, Taiwan and Korea are about 60% of the index). It is not clearly a mispricing that closes over three years. The implied_erp_cape candidate (27.68%) rests on a 22.74% trailing earnings yield for EEM, which is a P/E of about 4.4. That is far below EEM's actual multiple (low-to-mid teens, CAPE around 13 per Exhibit 8). It looks like a data or unit error in the ETF E/P input, not a genuine valuation signal. A three-year equity return near 28% would also contradict the paper's own small -0.2% markdown. I give it zero weight; the auto-blend's 18% on it is what lifts the blend to 12.84%. The Gordon candidate (9.46%) is the sounder valuation read: a 2.4% dividend yield plus nominal growth plus the variance add-back. Its weaknesses are that it is dividends only (no buyback or dilution data, and EM dilution is material), it uses US SPF growth, and it applies zero valuation drift. I give it 25%, implicitly allowing modest upside from cheapness without assuming the discount closes.

**Signal alignment.** The composite is close to neutral (+0.09) and the signals are internally split. Relative momentum is strong (+0.78) after a 17.5% three-year run, and 12-1 momentum is mildly positive. Against that, mean reversion (-0.47) flags the stretched 36-month run, and price is below its 10-month trend (-0.36), suggesting the move is fading. Every macro alignment signal is slightly negative. Nothing here justifies leaning toward the top of the range or away from a central, mostly structural estimate. If anything, the trend break and restrictive-policy alignment argue against chasing recent performance, which is why the 12.17% one-year and 17.5% three-year returns do not move the estimate. No fund-flow or positioning view is claimed because none can be sourced.

**Rationale.** Custom blend: historical_erp 30%, bl_equilibrium 30%, inverse_gordon 25%, regime_adjusted 15%, giving 9.71%, inside the required [7.83, 27.68] range. The main decision was to exclude implied_erp_cape: its 22.74% earnings yield is implausible for EEM and is the sole reason the auto-blend reaches 12.84%. With it removed, the four remaining candidates span a much tighter 7.8-11.4%. Weighting within that span:
- The long-run historical premium (11.35%) is backed by 443 months of the asset's own data.
- The equilibrium (9.21%) and Gordon (9.46%) figures sit in the middle.
- The regime figure (7.83%) is held lightly because its label does not match today's regime.

The result sits about 3.1pp below the auto-blend. Its implied excess return is about 5.4% over the 4.28% T-bill. On 22.14% volatility, the highest in the universe (key consideration 1), that is a Sharpe ratio of about 0.25, broadly in line with EM's long-run realised 0.32-0.35 and appropriately modest for a concentrated China-policy and semiconductor-cycle exposure that is heavily dollar-sensitive. This is unhedged equity, so no carry or local-rate reasoning from usd_em_debt is imported (key consideration 5). Confidence is low given the wide raw dispersion and the data problem in one candidate. The governing IPS (config/ips.yaml) is ratified.
