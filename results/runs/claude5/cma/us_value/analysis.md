# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.30%** over 3 years, nominal, against expected volatility of 14.81%. Judge confidence **medium**, selection by **custom blend** (`regime_adjusted` 30%, `implied_erp_cape` 30%, `bl_equilibrium` 15%, `inverse_gordon` 15%, `historical_erp` 10%). The 6 available candidates span 7.06%–12.23% (5.17pp), described as **moderate** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late_cycle with stagflationary risk at only medium confidence (0.50), with a 20-30% recession probability. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. regime_adjusted is predictive: it uses returns over the three years after past late-cycle months. It shows a lower forward excess return (+6.14%) than the unconditional +7.48%, which is the right direction for this phase, and it rests on 133 months with credibility 0.69. I give it the joint-largest weight (0.30). Value is the short-duration equity sleeve (consideration 1). Restrictive real rates are less of a headwind here than for growth, and the small positive measured monetary-policy correlation (+0.07) is consistent with that, so I do not cut the estimate on rates grounds. Sector composition is the real exposure (consideration 2). Above-trend inflation supports the energy weight, and higher rates support bank net interest margins. A recession would hit financials through credit losses, and that tail is why historical_erp gets only 0.10.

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

> I read valuation through the earnings and dividend yields, not a book-based value spread. Book value understates intangible-heavy firms (consideration 3), so I treat any wide book-based value-growth spread as partly a measurement artefact and add no style-reversion premium for it. IWD's trailing earnings yield of 4.92% (P/E about 20) is not cheap in absolute terms for a value index. After a 19.8% a year three-year run, the implied_erp_cape anchor (8.51%) deserves equal top weight. inverse_gordon (7.06%) is understated as built here. Consideration 4 says the Gordon build is more reliable for value because dividends are a larger share of return. However, this run has no WRDS buyback data, and financials and energy return substantial cash through repurchases. A 0% net buyback yield therefore biases the candidate low. I keep it at 0.15, below what consideration 4 alone would justify, rather than treating 7.06% as a valuation floor. bl_equilibrium (8.18%) rests on ETF AUM weights, a proxy, so it also gets 0.15.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2328 | +0.441 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0666 | +0.195 | price against its 10-month moving average |
| mean_reversion | +0.5675 | -0.569 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2328 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.22, but its parts conflict. Relative momentum (+0.89), 12-1 momentum (+0.44) and trend (+0.20) point up. Mean reversion (-0.57) flags the stretched 36-month run, and the macro alignment scores are all near zero. Over a 3-year horizon, the stretched-run reversion and the valuation reading matter more than 12-month momentum. Signals are therefore a reason not to go below the valuation methods, not a reason to lean toward historical_erp. The blend lands about 0.35pp below the auto-blend, a modest hedge against the strong recent run that still respects the positive momentum.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0021 | +0.096 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0376 | -0.003 | correlation with the growth score (-0.04) times its level today (+0.07) |
| inflation_alignment | +0.0737 | -0.025 | correlation with the inflation score (+0.07) times its level today (-0.33) |
| monetary_policy_alignment | +0.0681 | -0.020 | correlation with the monetary_policy score (+0.07) times its level today (-0.29) |
| financial_conditions_alignment | +0.3500 | +0.026 | correlation with the financial_conditions score (+0.35) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.81%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.23% | 0.50 | 10% | +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 10.78% | 0.40 | 30% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +6.14% a year (all months +7.48%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 8.18% | 0.40 | 15% | Equilibrium excess return +3.96% at a 5.2% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 7.06% | 0.29 | 15% | 1.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (IWD distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 8.51% | 0.35 | 30% | 4.92% real earnings yield (IWD trailing earnings yield) + 2.5% expected inflation + 1.10% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 9.65% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 30%, `implied_erp_cape` 30%, `bl_equilibrium` 15%, `inverse_gordon` 15%, `historical_erp` 10%. Final estimate 9.30%, inside the hard [7.06, 12.23] range Exhibit 4 requires.

> Final estimate 9.30%, a custom blend inside the 7.06-12.23% range with moderate dispersion (5.17pp). Weights: regime_adjusted 0.30 and implied_erp_cape 0.30, as the late-cycle and valuation anchors; bl_equilibrium 0.15; inverse_gordon 0.15, held down because it omits buybacks; historical_erp 0.10. historical_erp is downweighted because the post-1990 excess return comes from a strong equity sample. The headline 1-year (24%) and 3-year (20%) returns are no guide to the next three years. The result implies about a 5.1pp excess return over the 4.22% T-bill and a Sharpe ratio near 0.34 at 14.81% volatility. That is plausible for US equity late in the cycle with stagflation risk, and it sits sensibly relative to a short-duration value sleeve. Consideration 5 does not change this number: IWD and us_growth share split names, so portfolio construction should treat their combined weight as partly double-counted. Governing policy is config/ips.yaml, which the run header lists as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.06% | the most pessimistic available candidate is `inverse_gordon` at 7.06%, -2.24pp against the judged estimate. 1.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (IWD distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| **base** | 9.30% | The judge's estimate, 9.30%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.23% | the most optimistic available candidate is `historical_erp` at 12.23%, +2.93pp against the judged estimate. +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
