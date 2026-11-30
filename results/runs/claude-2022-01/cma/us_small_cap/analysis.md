# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.27%** over 3 years, nominal, against expected volatility of 19.20%. Judge confidence **medium**, selection by **custom blend** (`regime_adjusted` 35%, `bl_equilibrium` 25%, `inverse_gordon` 25%, `historical_erp` 15%). The 5 available candidates span 4.30%–9.16% (4.86pp), described as **moderate** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle at only 0.50 confidence, with an inflation squeeze and policy tightening ahead. Exhibit 4 tilts late cycle toward regime-adjusted and valuation methods, and that tilt matters more here than for large cap. Small caps are the most rate-sensitive equity sleeve: they carry more floating-rate and short-maturity debt, so Fed hikes from a 0.19% T-bill hit interest coverage directly, not only through the discount rate. They are also mostly domestic revenue, so they are a clean read on a US cycle that is starting to mature. The regime_adjusted candidate already shows forward excess returns after late-cycle months running about 1.9pp below the unconditional average, so I give it the largest weight. I keep only 15% on historical_erp. Its 8.97% excess return comes from a 1990-2021 sample dominated by falling rates, which is the opposite of the tightening path now in prospect. Every excess-return candidate adds today's 0.19% T-bill, which will understate the cash leg if hikes arrive. That upward bias in nominal terms partly offsets the downward pressure from higher financing costs on small-cap earnings. I treat the two as roughly cancelling rather than adjusting for either.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 14.54% | 11.54% | 1.23 | 2.24 | -4.6% | -4.3% | 75% |
| 3y (36m) | 19.90% | 23.62% | 0.85 | 1.32 | -30.6% | -21.5% | 72% |
| 5y (60m) | 11.91% | 20.62% | 0.60 | 0.87 | -32.3% | -21.5% | 72% |
| 10y (120m) | 13.24% | 17.80% | 0.76 | 1.16 | -32.3% | -21.5% | 68% |
| since_1990 (384m) | 10.11% | 19.16% | 0.47 | 0.68 | -52.5% | -21.5% | 63% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.89 | short_treasuries | -0.43 |
| us_large_cap | +0.86 | intermediate_treasuries | -0.41 |
| us_growth | +0.80 | long_treasuries | -0.40 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 2 applies directly. Aggregate Russell-2000-proxy earnings are negative (WRDS 2021-12), so implied_erp_cape is unavailable. I did not try to substitute an index-level P/E or CAPE, which would be meaningless with a large loss-making minority. That leaves inverse_gordon as the only cash-flow-based anchor. Its weak point is the -3.30% net buyback term: small caps are net issuers, so holders are diluted, which is a real drag on per-share growth. Pairing that dilution with aggregate GDP growth probably overstates the drag somewhat, because issuance also funds growth that accrues to the new shares. For that reason I weight inverse_gordon at 25% rather than leaning on it as the late-cycle valuation anchor. On relative value (key consideration 1), small caps entered 2022 at a discount to large cap on price/book and forward multiples, which argues against going all the way to the low end. Against corporate debt, high-yield yields were near historic lows, roughly in the mid-single digits. A 6.3% expected equity return therefore implies only a thin premium over HY for materially higher volatility (19.2%) and drawdown risk. Valuation thus argues for the middle of the range: cheaper than large cap, but not cheap against credit.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1199 | +0.048 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0027 | -0.200 | price against its 10-month moving average |
| mean_reversion | +0.6333 | -0.599 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1199 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is neutral (+0.02), but its parts disagree in an informative way. Mean reversion is strongly negative (-0.60) after a 36-month run of about 20% a year, a run boosted by the 2020-21 rebound. Trend has turned negative (-0.20), with price below its 10-month average as small caps rolled over from late 2021. Relative momentum (+0.44) and regime fit (+0.11) are mildly positive. Macro alignment signals are all near zero, so they add nothing directional. On balance the technicals argue against the upper, history-driven end of the range and modestly support landing slightly below the auto-blend. They are too mixed to justify a move toward the Gordon floor.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0030 | +0.105 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0613 | +0.001 | correlation with the growth score (-0.06) times its level today (-0.01) |
| inflation_alignment | +0.1029 | -0.020 | correlation with the inflation score (+0.10) times its level today (-0.19) |
| monetary_policy_alignment | +0.1273 | +0.002 | correlation with the monetary_policy score (+0.13) times its level today (+0.02) |
| financial_conditions_alignment | +0.2493 | +0.018 | correlation with the financial_conditions score (+0.25) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.20%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.16% | 0.50 | 15% | +8.97% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 7.29% | 0.40 | 35% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.33% a year (all months +8.23%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 5.06% | 0.40 | 25% | Equilibrium excess return +4.87% at a 6.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 4.30% | 0.42 | 25% | 0.95% dividends -3.30% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.84% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| `implied_erp_cape` | — | — | — | unavailable: aggregate earnings are negative (WRDS 2021-12) and there is no fund snapshot |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 6.58% | 0.43 | — | Confidence-weighted average of 4 methods: historical_erp 29%, regime_adjusted 23%, bl_equilibrium 23%, inverse_gordon 24%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 35%, `bl_equilibrium` 25%, `inverse_gordon` 25%, `historical_erp` 15%. Final estimate 6.27%, inside the hard [4.30, 9.16] range Exhibit 4 requires.

> Final estimate 6.27%. It is a custom blend of regime_adjusted 35%, bl_equilibrium 25%, inverse_gordon 25% and historical_erp 15%, and lies inside the required range of 4.30-9.16%. The auto-blend (6.58%) weights historical_erp most heavily on its own stated confidence. I shifted weight from historical_erp toward regime_adjusted because the late-cycle, pre-hike environment undermines the falling-rate sample behind the historical premium. Small caps' floating-rate debt makes that concern sharper than for large cap (key consideration 3). The CAPE method is structurally unavailable because aggregate earnings are negative (key consideration 2), and I did not proxy it. inverse_gordon keeps a moderate weight as the only cash-flow anchor, with its dilution term read as somewhat overstated. bl_equilibrium is a reasonable neutral anchor, with the caveat that its weights reflect ETF holdings rather than true market size. Relative to large cap, the discount supports a premium; relative to high-yield, the margin is thin. The result is a mid-range figure only modestly below the auto-blend, a deliberately small departure given how unreliable return forecasts are. Confidence is medium: dispersion is moderate, but one valuation method is missing and regime confidence is only 0.50. Governing IPS (config/ips.yaml) status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.30% | the most pessimistic available candidate is `inverse_gordon` at 4.30%, -1.97pp against the judged estimate. 0.95% dividends -3.30% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.84% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| **base** | 6.27% | The judge's estimate, 6.27%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.16% | the most optimistic available candidate is `historical_erp` at 9.16%, +2.89pp against the judged estimate. +8.97% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Judge it against large cap and against corporate debt, not in isolation.** §3.3 names this explicitly for this agent. The small-cap case is almost always a relative-value case: the discount to large cap, and whether small-cap earnings yields beat high-yield debt.
2. **A large minority of the index does not earn money.** The share of Russell 2000 constituents with negative trailing earnings is commonly cited near 40%, which makes index-level P/E and CAPE unstable or meaningless. Prefer price/book, EV/sales or the earnings yield of the profitable subset, and say which you used.
3. **The most rate-sensitive equity sleeve.** Small caps carry more floating-rate and shorter-maturity debt than large caps, so a rise in short rates hits interest coverage directly rather than only through the discount rate.
4. **Mostly domestic revenue.** Less direct dollar translation exposure than large cap, which makes it a cleaner read on the US cycle and a poor hedge against a weak dollar.
5. **June reconstitution.** The annual Russell rebalance moves names in and out mechanically, so a long price history embeds turnover effects that are not a holding return. It is a reason to trust the index total-return series over any reconstructed one.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2021-12-31, 259 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
