# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.16%** over 3 years, nominal, against expected volatility of 14.85%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 35%, `regime_adjusted` 30%, `historical_erp` 15%, `bl_equilibrium` 10%, `implied_erp_cape` 10%). The 6 available candidates span 4.26%–8.66% (4.39pp), described as **moderate** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late-cycle at only medium confidence (0.50), with an inflation squeeze and imminent Fed tightening. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods, so inverse_gordon and regime_adjusted carry 65% between them. Value is the short-duration equity sleeve (consideration 1). Its cash flows arrive sooner, and its financials-heavy mix gains from wider net interest margins as policy rates rise. The energy weight also benefits from an oil-driven inflation squeeze (consideration 2). So this regime is less hostile to Value than to US Growth, which is consistent with the positive regime_fit signal (+0.17). That is why I do not lean further toward the bearish regime-adjusted figure (6.10%). That figure averages all past late-cycle episodes without separating rate-driven from credit-driven ones, and its credibility weight is only 0.59. With recession odds at 15-25%, the bank and cyclical exposure still carries real downside, so regime_adjusted keeps a substantial 30% weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 24.95% | 12.62% | 1.83 | 4.40 | -3.6% | -3.6% | 67% |
| 3y (36m) | 17.42% | 19.33% | 0.89 | 1.34 | -26.7% | -17.4% | 67% |
| 5y (60m) | 10.95% | 16.47% | 0.65 | 0.95 | -26.7% | -17.4% | 67% |
| 10y (120m) | 12.77% | 13.80% | 0.90 | 1.38 | -26.7% | -17.4% | 68% |
| since_1990 (384m) | 9.94% | 14.79% | 0.54 | 0.79 | -55.4% | -17.4% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.95 | short_treasuries | -0.47 |
| us_small_cap | +0.89 | intermediate_treasuries | -0.43 |
| intl_developed | +0.84 | long_treasuries | -0.40 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Dividend yield is a larger share of Value's return (consideration 4), which makes the payout-based inverse-Gordon build the most reliable single candidate here. It sums 1.81% dividends and 0.95% net buybacks from WRDS (2021-12) with nominal growth, and assumes no valuation drift. That zero drift is appropriate. On consideration 3, I treat the wide book-based value-growth spread as partly a measurement artefact of intangible capital, not a reliable rerating opportunity. So I neither credit a positive valuation tailwind nor impose a negative one. The implied_erp_cape candidate uses a 2.70% aggregate WRDS earnings yield, which implies a P/E near 37. That is implausibly rich for the Russell 1000 Value stand-in and likely reflects depressed or loss-hit trailing earnings in energy and other cyclicals after 2020. I therefore cut it to 10%, below its auto-blend share. BL equilibrium (4.26%) is a CAPM figure built on ETF-size weights, not true market weights, so it also gets 10% as a floor-side anchor. historical_erp (8.25%) reflects a 1990-2021 sample flattered by secular rate declines. That tailwind cannot repeat from a near-zero T-bill facing hikes, so it gets 15%.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1691 | +0.272 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0608 | +0.166 | price against its 10-month moving average |
| mean_reversion | +0.5418 | -0.559 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1691 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bullish (+0.15). Relative momentum (+0.56), 12-1 momentum (+0.27) and trend (+0.17) confirm Value's leadership as rates began rising, consistent with its short-duration character. Mean reversion is strongly negative (-0.56) after a 17.4% annualised 3-year run, and the macro alignment signals are near zero. The signals therefore support a figure modestly above the 6.83% auto-blend but argue against chasing the 8.25-8.66% upper candidates. The final 7.16% sits in the middle-upper part of the range, which hedges the stretched 3-year run against supportive momentum.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0037 | +0.167 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0080 | +0.000 | correlation with the growth score (-0.01) times its level today (-0.01) |
| inflation_alignment | +0.0051 | -0.001 | correlation with the inflation score (+0.01) times its level today (-0.19) |
| monetary_policy_alignment | +0.1114 | +0.002 | correlation with the monetary_policy score (+0.11) times its level today (+0.02) |
| financial_conditions_alignment | +0.3313 | +0.024 | correlation with the financial_conditions score (+0.33) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.85%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.25% | 0.50 | 15% | +8.06% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.10% | 0.40 | 30% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +5.07% a year (all months +7.14%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 4.26% | 0.40 | 10% | Equilibrium excess return +4.07% at a 5.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 8.66% | 0.42 | 35% | 1.81% dividends +0.95% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.35% | 0.35 | 10% | 2.70% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.10% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 6.83% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 35%, `regime_adjusted` 30%, `historical_erp` 15%, `bl_equilibrium` 10%, `implied_erp_cape` 10%. Final estimate 7.16%, inside the hard [4.26, 8.66] range Exhibit 4 requires.

> Custom blend: inverse_gordon 35%, regime_adjusted 30%, historical_erp 15%, bl_equilibrium 10%, implied_erp_cape 10%. The result is 7.16%, within the [4.26, 8.66] range and 0.33pp above the auto-blend. Dispersion is moderate (4.39pp), so no single method dominates. The payout build is favoured because dividends and buybacks carry more of Value's return and its assumption of no valuation drift matches my reading of the book-based spread as partly artefactual. The regime-adjusted method gets the late-cycle tilt. The CAPE-method input is downweighted because its WRDS aggregate earnings yield looks depressed. Historical ERP is downweighted for its falling-rate sample, and BL for its ETF-size proxy weights. Value's positive rate sensitivity and its sector exposure to banks and energy argue against a large late-cycle haircut. Paired with 14.85% volatility, the estimate implies a Sharpe ratio of about 0.47 over the 0.19% T-bill, plausible against the since-1990 0.54. Value and us_growth overlap in Russell's split names (consideration 5); portfolio construction should treat their combined weight with that double-count in mind. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.26% | the most pessimistic available candidate is `bl_equilibrium` at 4.26%, -2.90pp against the judged estimate. Equilibrium excess return +4.07% at a 5.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 7.16% | The judge's estimate, 7.16%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.66% | the most optimistic available candidate is `inverse_gordon` at 8.66%, +1.50pp against the judged estimate. 1.81% dividends +0.95% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |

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
- `IWD` (etf): 2000-06-30 to 2021-12-31, 259 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
