# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.31%** over 3 years, nominal, against expected volatility of 14.22%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 30%, `implied_erp_cape` 30%, `historical_erp` 10%, `regime_adjusted` 5%, `bl_equilibrium` 25%). The 6 available candidates span 5.21%–9.89% (4.69pp), described as **moderate** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion extended by 2019 Fed easing, with a flat curve and a goods-sector soft patch keeping late-cycle risk live (confidence 0.50, recession odds 20-30%). Under Exhibit 4 that tilts toward valuation-based methods and away from backward-looking ones. For value this matters for two reasons. Financials, energy and industrials dominate the index, so a late-cycle slowdown hits bank net interest margins through a flat curve and hits energy through oil, and these are the sleeve's main exposures. The regime_adjusted candidate (9.25%) rests on 132 expansion months and is shrunk heavily toward the unconditional premium. It cannot tell early-cycle from late-cycle expansions, so I give it only 5%. As a short-duration equity, value would benefit if rates normalise upward, which partly offsets the late-cycle risk. The estimate therefore stays in the upper-middle of the range rather than at the floor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 26.12% | 13.35% | 1.66 | 3.02 | -6.4% | -6.4% | 83% |
| 3y (36m) | 9.42% | 11.87% | 0.68 | 0.98 | -11.8% | -9.4% | 72% |
| 5y (60m) | 8.08% | 11.90% | 0.63 | 0.95 | -11.8% | -9.4% | 67% |
| 10y (120m) | 11.59% | 12.68% | 0.89 | 1.43 | -18.8% | -9.4% | 67% |
| since_1990 (360m) | 9.72% | 14.23% | 0.54 | 0.77 | -55.4% | -17.0% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.98 | long_treasuries | -0.54 |
| us_small_cap | +0.91 | intermediate_treasuries | -0.50 |
| us_growth | +0.91 | short_treasuries | -0.36 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Value is not stretched in absolute terms. The aggregate earnings yield of 5.67% implies a P/E near 18, and the Gordon build carries a 2.23% dividend yield, both well above the broad-market equivalents. Per key consideration 4, the income-heavy return makes inverse_gordon more reliable here than for growth, so it gets a full 30%. Two cautions keep me from weighting it further. First, its 2.47% net buyback yield is a late-cycle peak figure, funded by strong 2019 cash flow and cheap debt, and may not persist through a slowdown. Second, it pairs aggregate GDP growth with a payout yield that is already elevated. The CAPE-style earnings-yield candidate (8.88%) is the cleaner valuation anchor and also gets 30%. On the value-growth spread: book-based spreads look historically wide in early 2020. Following consideration 3, I read part of that width as an artefact of intangible capital that book value does not measure, not as a mean-reversion opportunity. I therefore add no valuation-rerating uplift; both methods carry zero valuation drift, and I leave it there. Over a 3-year horizon, style reversion is too slow and uncertain to bank on.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2160 | +0.449 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0806 | +0.328 | price against its 10-month moving average |
| mean_reversion | +0.2920 | -0.105 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2160 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.28. It is driven almost entirely by technicals: relative momentum +0.67, 12-1 momentum +0.45, trend +0.33, after a 26% trailing year. The macro alignment signals are essentially zero. The measured correlations with growth, inflation and policy are negligible, despite the file's expected Growth/Rates/Inflation (+) orientation. Only regime_fit (+0.19) adds anything. Mean reversion (-0.11) flags the stretched 3-year run. Short-horizon momentum says little about a 3-year arithmetic mean. I take the signals as confirming that the estimate should not be pushed to the bottom of the range, but not as justifying a tilt above the auto-blend. I hedge modestly below the blend instead.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0040 | +0.188 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0617 | -0.015 | correlation with the growth score (-0.06) times its level today (+0.25) |
| inflation_alignment | -0.0031 | -0.002 | correlation with the inflation score (-0.00) times its level today (+0.52) |
| monetary_policy_alignment | +0.0622 | +0.007 | correlation with the monetary_policy score (+0.06) times its level today (+0.11) |
| financial_conditions_alignment | +0.3036 | +0.072 | correlation with the financial_conditions score (+0.30) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.22%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.16% | 0.50 | 10% | +7.62% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.25% | 0.40 | 5% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.98% a year (all months +7.13%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.21% | 0.40 | 25% | Equilibrium excess return +3.67% at a 5.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 9.89% | 0.42 | 30% | 2.23% dividends +2.47% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.88% | 0.35 | 30% | 5.67% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.01% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.52% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 30%, `implied_erp_cape` 30%, `historical_erp` 10%, `regime_adjusted` 5%, `bl_equilibrium` 25%. Final estimate 8.31%, inside the hard [5.21, 9.89] range Exhibit 4 requires.

> I use a custom blend at 8.31%, slightly below the 8.52% auto-blend and inside the [5.21, 9.89] range.

The weights reflect how much I trust each candidate's assumptions in early 2020:
- **Valuation methods, 60% combined.** Inverse_gordon and implied_erp_cape take 30% each, because value's income-heavy return makes cash-flow builds the most reliable guide (consideration 4) and the late-cycle regime favours valuation anchors.
- **historical_erp, 10%.** It is down-weighted because its +7.62% excess return comes from a 1990-2019 sample of unusually strong equity returns. Adding that premium to today's 1.54% T-bill overstates it.
- **regime_adjusted, 5%.** Its expansion conditioning ignores late-cycle features.
- **bl_equilibrium, 25%.** It is the low anchor (5.21%), but it is computed from ETF-size weights rather than true market size. It is a CAPM figure that ignores the value tilt, so it is useful as a conservative counterweight, not a central estimate.

I added no uplift for a wide book-based value spread, reading it partly as an intangibles artefact (consideration 3). The estimate is consistent with value as short-duration equity that does not suffer from higher rates (consideration 1). Users should remember it is partly a sector bet on banks and energy (consideration 2). Because the Russell style indices overlap (consideration 5), combined value and growth weights double-count shared names; that is for portfolio construction to handle.

Confidence is medium given moderate dispersion and a balanced late-cycle macro view. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.21% | the most pessimistic available candidate is `bl_equilibrium` at 5.21%, -3.10pp against the judged estimate. Equilibrium excess return +3.67% at a 5.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 8.31% | The judge's estimate, 8.31%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.89% | the most optimistic available candidate is `inverse_gordon` at 9.89%, +1.58pp against the judged estimate. 2.23% dividends +2.47% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |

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
- `IWD` (etf): 2000-06-30 to 2019-12-31, 235 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
