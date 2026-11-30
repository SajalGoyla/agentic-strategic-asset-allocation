# CMA — us_value

**Expected return:** 8.31% (3y, nominal, arithmetic)  
**Volatility:** 14.22%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 25%, historical_erp 10%, implied_erp_cape 30%, inverse_gordon 30%, regime_adjusted 5%  
**Candidate range:** 5.21% to 9.89% (moderate); -0.21pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 9.16 | 0.50 | risk_free_pct +1.54, excess_return_pct +7.62, months +360.00 | +7.62% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.25 | 0.40 | risk_free_pct +1.54, regime_excess_return_pct +7.98, unconditional_excess_return_pct +7.13, regime_months +132.00, credibility_weight +0.69 | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.98% a year (all months +7.13%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.21 | 0.40 | risk_free_pct +1.54, implied_excess_return_pct +3.67, market_weight_pct +5.62, risk_aversion +2.50 | Equilibrium excess return +3.67% at a 5.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 9.89 | 0.42 | dividend_yield_pct +2.23, net_buyback_yield_pct +2.47, real_growth_pct +1.99, inflation_pct +2.20, valuation_change_pct +0.00, variance_addback_pct +1.01 | 2.23% dividends +2.47% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.88 | 0.35 | earnings_yield_pct +5.67, inflation_pct +2.20, variance_addback_pct +1.01 | 5.67% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.01% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 8.52 | 0.42 | weight:historical_erp +0.24, weight:regime_adjusted +0.19, weight:bl_equilibrium +0.19, weight:inverse_gordon +0.20, weight:implied_erp_cape +0.17 | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## Judgment

**Regime logic.** Stage 1 calls a mature expansion extended by 2019 Fed easing, with a flat curve and a goods-sector soft patch keeping late-cycle risk live (confidence 0.50, recession odds 20-30%). Under Exhibit 4 that tilts toward valuation-based methods and away from backward-looking ones. For value this matters for two reasons. Financials, energy and industrials dominate the index, so a late-cycle slowdown hits bank net interest margins through a flat curve and hits energy through oil, and these are the sleeve's main exposures. The regime_adjusted candidate (9.25%) rests on 132 expansion months and is shrunk heavily toward the unconditional premium. It cannot tell early-cycle from late-cycle expansions, so I give it only 5%. As a short-duration equity, value would benefit if rates normalise upward, which partly offsets the late-cycle risk. The estimate therefore stays in the upper-middle of the range rather than at the floor.

**Valuation context.** Value is not stretched in absolute terms. The aggregate earnings yield of 5.67% implies a P/E near 18, and the Gordon build carries a 2.23% dividend yield, both well above the broad-market equivalents. Per key consideration 4, the income-heavy return makes inverse_gordon more reliable here than for growth, so it gets a full 30%. Two cautions keep me from weighting it further. First, its 2.47% net buyback yield is a late-cycle peak figure, funded by strong 2019 cash flow and cheap debt, and may not persist through a slowdown. Second, it pairs aggregate GDP growth with a payout yield that is already elevated. The CAPE-style earnings-yield candidate (8.88%) is the cleaner valuation anchor and also gets 30%. On the value-growth spread: book-based spreads look historically wide in early 2020. Following consideration 3, I read part of that width as an artefact of intangible capital that book value does not measure, not as a mean-reversion opportunity. I therefore add no valuation-rerating uplift; both methods carry zero valuation drift, and I leave it there. Over a 3-year horizon, style reversion is too slow and uncertain to bank on.

**Signal alignment.** The composite signal is +0.28. It is driven almost entirely by technicals: relative momentum +0.67, 12-1 momentum +0.45, trend +0.33, after a 26% trailing year. The macro alignment signals are essentially zero. The measured correlations with growth, inflation and policy are negligible, despite the file's expected Growth/Rates/Inflation (+) orientation. Only regime_fit (+0.19) adds anything. Mean reversion (-0.11) flags the stretched 3-year run. Short-horizon momentum says little about a 3-year arithmetic mean. I take the signals as confirming that the estimate should not be pushed to the bottom of the range, but not as justifying a tilt above the auto-blend. I hedge modestly below the blend instead.

**Rationale.** I use a custom blend at 8.31%, slightly below the 8.52% auto-blend and inside the [5.21, 9.89] range.

The weights reflect how much I trust each candidate's assumptions in early 2020:
- **Valuation methods, 60% combined.** Inverse_gordon and implied_erp_cape take 30% each, because value's income-heavy return makes cash-flow builds the most reliable guide (consideration 4) and the late-cycle regime favours valuation anchors.
- **historical_erp, 10%.** It is down-weighted because its +7.62% excess return comes from a 1990-2019 sample of unusually strong equity returns. Adding that premium to today's 1.54% T-bill overstates it.
- **regime_adjusted, 5%.** Its expansion conditioning ignores late-cycle features.
- **bl_equilibrium, 25%.** It is the low anchor (5.21%), but it is computed from ETF-size weights rather than true market size. It is a CAPM figure that ignores the value tilt, so it is useful as a conservative counterweight, not a central estimate.

I added no uplift for a wide book-based value spread, reading it partly as an intangibles artefact (consideration 3). The estimate is consistent with value as short-duration equity that does not suffer from higher rates (consideration 1). Users should remember it is partly a sector bet on banks and energy (consideration 2). Because the Russell style indices overlap (consideration 5), combined value and growth weights double-count shared names; that is for portfolio construction to handle.

Confidence is medium given moderate dispersion and a balanced late-cycle macro view. The governing IPS (config/ips.yaml) is ratified.
