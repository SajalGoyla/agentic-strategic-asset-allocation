# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.83%** over 3 years, nominal, against expected volatility of 14.81%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 40%, `implied_erp_cape` 20%, `historical_erp` 20%, `bl_equilibrium` 10%, `regime_adjusted` 10%). The 6 available candidates span 8.23%–12.29% (4.06pp), described as **moderate** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at only medium confidence (0.40), with restrictive policy, stagflation risk and a 25-35% recession probability. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. The regime_adjusted candidate (11.97%) and the regime_fit signal, however, both condition on months labelled 'expansion', not late_cycle. That is a regime mismatch, so the candidate does not answer the question Exhibit 4 asks of it. I therefore cut it to 10% instead of the 19% the auto-blend gives it. The weight released goes to the cash-flow methods, which is where the late-cycle tilt properly lands. For Value specifically, late-cycle is mixed. Restrictive policy and a steeper front end support bank net interest margins, and inflation risk supports energy earnings. Both fit Value's short-duration, Rates(+) and Inflation(+) profile. But a recession would hit credit-sensitive financials and cyclical industrials hard, and the 25-35% probability argues against the high backward-looking figures.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 24.19% | 12.28% | 1.53 | 2.98 | -4.9% | -4.9% | 75% |
| 3y (36m) | 19.81% | 11.68% | 1.25 | 2.12 | -7.9% | -6.9% | 75% |
| 5y (60m) | 12.21% | 14.81% | 0.60 | 0.93 | -17.8% | -8.8% | 63% |
| 10y (120m) | 11.19% | 15.52% | 0.61 | 0.90 | -26.7% | -17.4% | 65% |
| since_1990 (443m) | 10.08% | 14.77% | 0.54 | 0.79 | -55.4% | -17.4% | 64% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.91 | cash | -0.03 |
| us_small_cap | +0.89 | short_treasuries | +0.07 |
| intl_developed | +0.87 | long_treasuries | +0.11 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Dividend yield carries more of Value's total return than for the other equity sleeves (key consideration 4), so I treat the inverse-Gordon build (9.20%) as the anchor, at 40%. Its 1.79% dividends plus 1.72% WRDS net buybacks give a 3.5% cash yield that is directly observed, not a proxy. The weakness is the zero valuation-change term: there is no long valuation history outside US Large Cap. I keep that zero rather than adding a speculative value-reversion uplift. On key consideration 3, I read the wide book-based value spread as at least partly a measurement artefact, since intangible-heavy firms look expensive on book. A cheap-on-book spread therefore does not justify tilting toward the historical method. The implied ERP from IWD's trailing earnings yield (8.37%) is a second, independent valuation read and gets 20%. Its lower confidence reflects that it uses the ETF's trailing E/P instead of a cyclically adjusted figure, and trailing earnings at a late-cycle peak flatter the yield, which offsets the conservatism. The two valuation methods agree near 8.4-9.2%, well below history's 12.3%. That gap is the main decision, and I lean toward the valuation reading without discarding history entirely, given the 3-year horizon.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2328 | +0.441 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0666 | +0.195 | price against its 10-month moving average |
| mean_reversion | +0.5675 | -0.569 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2328 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.24. It is driven by technicals: relative momentum +0.89, 12-1 momentum +0.44, trend +0.20. Value has just returned 24.2% over one year and 19.8% a year over three, against 10.1% since 1990. The 36-month mean-reversion signal (-0.57) flags that stretch. The macro alignment signals are essentially zero (all within ±0.02). The rate-alignment correlation is small but positive (+0.07), consistent with key consideration 1 that Value, unlike Growth, should not suffer from higher rates. Nothing in the estimate implies a negative rates sign. Strong momentum argues against going all the way to the valuation floor near 8.3%, so I keep 20% on historical_erp. The mean-reversion signal and the elevated three-year run argue against following momentum up toward the 10-12% candidates. The final 9.83% sits slightly below the auto-blend (10.15%), a modest hedge against the momentum signal, not a contrarian bet.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0034 | +0.157 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0350 | -0.002 | correlation with the growth score (-0.03) times its level today (+0.07) |
| inflation_alignment | +0.0673 | -0.012 | correlation with the inflation score (+0.07) times its level today (-0.17) |
| monetary_policy_alignment | +0.0673 | -0.021 | correlation with the monetary_policy score (+0.07) times its level today (-0.32) |
| financial_conditions_alignment | +0.3540 | -0.007 | correlation with the financial_conditions score (+0.35) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.81%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.29% | 0.50 | 20% | +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 11.97% | 0.40 | 10% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.77% a year (all months +7.48%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.23% | 0.40 | 10% | Equilibrium excess return +3.95% at a 5.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 9.20% | 0.42 | 40% | 1.79% dividends +1.72% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2025-12, rolled forward by IWD's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.37% | 0.35 | 20% | 4.78% real earnings yield (IWD trailing earnings yield) + 2.5% expected inflation + 1.10% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.15% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 40%, `implied_erp_cape` 20%, `historical_erp` 20%, `bl_equilibrium` 10%, `regime_adjusted` 10%. Final estimate 9.83%, inside the hard [8.23, 12.29] range Exhibit 4 requires.

> Custom blend: inverse_gordon 40%, implied_erp_cape 20%, historical_erp 20%, bl_equilibrium 10%, regime_adjusted 10%, giving 9.83%. This is inside the [8.23, 12.29] range and 0.3pp below the auto-blend. Dispersion is moderate (4.06pp) and reflects a real split: backward-looking methods sit at 12-12.3% and cash-flow and equilibrium methods at 8.2-9.2%. I overweight the inverse-Gordon build because a large observable dividend and buyback yield makes it more reliable for Value than for other equity sleeves (consideration 4). I underweight regime_adjusted because it conditions on expansion months while stage 1 calls late-cycle. Black-Litterman stays at 10% because its weight reflects ETF AUM, not market size. Historical ERP is kept at 20% as a check against over-trusting a zero valuation-drift assumption, and in deference to strong momentum. Sector composition (consideration 2) makes this partly a bet on bank margins and oil. Both are supported by restrictive, inflation-prone conditions but exposed to the 25-35% recession risk, which argues for a mid-range figure. The implied excess return of about 5.5% over the 4.28% T-bill, at 14.81% volatility, gives a Sharpe ratio near 0.37. That is plausible and below Value's realised history. On consideration 5, holdings overlap with us_growth through Russell's split names; this does not change the return estimate but should be noted in portfolio construction. Governing policy is config/ips.yaml, reported as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.23% | the most pessimistic available candidate is `bl_equilibrium` at 8.23%, -1.60pp against the judged estimate. Equilibrium excess return +3.95% at a 5.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 9.83% | The judge's estimate, 9.83%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.29% | the most optimistic available candidate is `historical_erp` at 12.29%, +2.46pp against the judged estimate. +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Short-duration equity.** Value's cash flows arrive sooner than growth's, so it is the one equity sleeve that can benefit from higher rates. Expect its sign on Rates to be the opposite of US Growth's, and treat an estimate that implies otherwise as suspect.
2. **Sector composition is the exposure.** Financials, energy and industrials dominate, so this is partly a bet on bank net interest margins and on the oil price rather than on a style premium in the abstract.
3. **Book value measures less than it used to.** Value screens built on book value penalise firms whose capital is intangible, and intangible investment has grown as a share of the economy. A wide book-based value spread may be a measurement artefact rather than an opportunity. Say which reading you take.
4. **Dividend yield is a larger share of expected return** than for the other equity sleeves, which makes the inverse-Gordon build more reliable here than it is for growth.
5. **Style indices overlap.** Russell splits some companies across both the Value and Growth indices, so this sleeve and `us_growth` are not mutually exclusive holdings and their combined weight double-counts those names.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2026-11-30, 318 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
