# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.76%** over 3 years, nominal, against expected volatility of 8.64%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 70%, `regime_adjusted` 30%). The 4 available candidates span 1.36%–3.38% (2.02pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle, with an inflation squeeze and imminent policy tightening, at only medium confidence (0.50). That is a poor backdrop for a long-duration, low-yield EUR credit book. ECB normalisation pressure and rising Bund yields hurt price returns. A tightening Fed tends to support the dollar, which is this asset's strongest exposure (Dollar --). Late-cycle logic in Exhibit 4 favours regime-adjusted and valuation methods. No valuation method exists here, so I keep regime_adjusted as the second leg (2.68%). It looks forward three years from past late-cycle months, but carries only 0.59 credibility and is shrunk toward the unconditional premium. regime_fit is mildly negative (-0.03), so I do not let it dominate.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -6.94% | 6.19% | -1.14 | -1.31 | -7.8% | -3.2% | 42% |
| 3y (36m) | 4.73% | 9.42% | 0.45 | 0.67 | -10.5% | -8.6% | 58% |
| 5y (60m) | 4.05% | 8.23% | 0.39 | 0.58 | -11.1% | -8.6% | 57% |
| 10y (120m) | 2.55% | 8.27% | 0.27 | 0.40 | -16.4% | -8.6% | 54% |
| since_1990 (384m) | 5.51% | 8.76% | 0.36 | 0.56 | -16.4% | -8.6% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.81 | cash | -0.09 |
| emerging_markets | +0.74 | short_treasuries | -0.08 |
| intl_developed | +0.73 | long_treasuries | -0.01 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | -0.3136 | -0.586 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The asset's own lens is local long yields plus a credit spread, and at this date it points firmly low. German 10-year yields sit around zero and gilts near 1%, so EUR IG corporate yields are well under 1%. The yield_level signal (-0.59) confirms starting yields are near the bottom of their history. yield_building_block, the strongest candidate for bonds, is unavailable because the US IG spread proxy (BAMLC0A0CM) had no observation by the as-of date. That proxy was never a native European credit series anyway: European credit cycles are correlated with US ones but not identical, and any spread input would inherit that approximation. With no direct yield anchor, I lean on what the yield implies: a local carry of well under 1%, plus roughly a 0.4pp variance add-back. That puts the yield-implied figure near the bottom of the candidate range. historical_erp (3.38%) is excluded. Its 3.2% excess return comes from 1990-2021, a secular fall in European yields from high single digits to zero that cannot repeat from a near-zero start.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0788 | -0.684 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0264 | -0.505 | price against its 10-month moving average |
| mean_reversion | +0.1521 | -0.013 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0788 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.44, so signals lean clearly bearish and reinforce a low estimate. The 1-year return was -6.94%. Momentum (-0.68), relative momentum (-0.78) and trend (-0.50) are all weak, reflecting both rising Bund yields and a firming dollar. The macro alignment signals are near zero, so the bearish tilt comes from technicals and valuation rather than from the regime dimensions. Signals confirm the direction of the low-end candidates. I therefore place the estimate below the auto-blend (2.35%) rather than hedging toward the historical figure.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0004 | -0.030 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0781 | +0.001 | correlation with the growth score (-0.08) times its level today (-0.01) |
| inflation_alignment | +0.0904 | -0.017 | correlation with the inflation score (+0.09) times its level today (-0.19) |
| monetary_policy_alignment | +0.0537 | +0.001 | correlation with the monetary_policy score (+0.05) times its level today (+0.02) |
| financial_conditions_alignment | +0.1403 | +0.010 | correlation with the financial_conditions score (+0.14) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.64%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.38% | 0.30 | — | +3.20% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 2.68% | 0.25 | 30% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.55% a year (all months +2.41%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.36% | 0.40 | 70% | Equilibrium excess return +1.17% at a 0.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLC0A0CM has no observation by 2022-01-31 |
| `auto_blend` | 2.35% | 0.33 | — | Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 70%, `regime_adjusted` 30%. Final estimate 1.76%, inside the hard [1.36, 3.38] range Exhibit 4 requires.

> Final estimate: 1.76%, from 70% bl_equilibrium (1.36%) and 30% regime_adjusted (2.68%). historical_erp gets zero weight because its premium is an artefact of the 1990-2021 bond bull market. Starting local yields near zero cannot reproduce it. The best bond candidate, the yield building block, is missing because the US IG spread proxy had no data by the as-of date. I use the low starting yield qualitatively to justify sitting near the bottom of the permitted range. bl_equilibrium is the closest of the available numbers to a yield-consistent figure. I note its limits: it rests on a near-zero (0.02%) ETF market weight, and its premium is driven by covariance with an equity-heavy market rather than by any yield view. The regime leg keeps some allowance for spread carry and possible dollar mean reversion over three years. Currency dominates this asset's risk: PICB is unhedged and mostly EUR-denominated, so the USD return is largely a euro bet with European credit attached. Volatility of 8.64% means the dollar can swamp the forecast in either direction, so confidence is low. PICB is also the thinnest index in the fixed-income sleeve, which makes its history noisy. Its currency leg duplicates intl_sovereigns and its credit leg duplicates ig_corporates. This estimate is not meant to make it look clearly preferable to either; its implied Sharpe of about 0.18 is modest. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.36% | the most pessimistic available candidate is `bl_equilibrium` at 1.36%, -0.40pp against the judged estimate. Equilibrium excess return +1.17% at a 0.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 1.76% | The judge's estimate, 1.76%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 3.38% | the most optimistic available candidate is `historical_erp` at 3.38%, +1.62pp against the judged estimate. +3.20% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Currency dominates, then credit.** Unhedged like `intl_sovereigns`, so the dollar is the first driver and the credit spread is the second. Two sources of risk, neither of them the one a reader expects from the name.
2. **Our credit input is a proxy and you should say so.** `config/signals.yaml` uses the US IG spread (`BAMLC0A0CM`) for this asset because no comparable non-US series has the history. European credit cycles are correlated with but not identical to US ones, and the estimate inherits that approximation.
3. **Mostly EUR-denominated issuance,** so this is largely a euro position with European corporate credit attached, not a globally diversified one.
4. **The thinnest index in the fixed-income sleeve.** Less liquid and more narrowly held than LQD, which makes the index history noisier and the tracking of any real portfolio looser.
5. **Marginal value over holding `intl_sovereigns` and `ig_corporates` separately is small.** Its currency leg duplicates the first and its credit leg duplicates the second. If your estimate implies it is clearly preferable to both, explain what it adds that they do not.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `RPIBX` (active_fund): 1986-10-31 to 2010-06-30, 285 months
- `PICB` (etf): 2010-07-31 to 2021-12-31, 138 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
