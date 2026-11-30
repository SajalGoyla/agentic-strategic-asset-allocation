# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.70%** over 3 years, nominal, against expected volatility of 8.46%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 10%, `regime_adjusted` 40%, `bl_equilibrium` 50%). The 4 available candidates span 2.35%–4.76% (2.41pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 regime is a mature expansion, extended by 2019 easing, with late-cycle risk still live (medium confidence 0.50, recession probability 20-30%). For this asset the forward-looking regime evidence is weak. The regime_adjusted candidate shows that after past expansion months, PICB's excess return over the next three years averaged only +0.10% a year, against +2.38% unconditionally. That pattern fits an unhedged EUR-heavy bond position: expansions tend to coincide with a firm dollar, which erodes the currency leg, and credit spreads have little room left to tighten. Late-cycle logic favours regime and valuation-anchored methods, so I put 40% on regime_adjusted. I do not take it alone: the credibility weight is 0.69 and the regime-fit signal is only mildly negative (-0.11).

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 9.39% | 5.68% | 1.24 | 2.94 | -1.3% | -1.3% | 58% |
| 3y (36m) | 5.10% | 6.02% | 0.59 | 0.95 | -11.1% | -2.9% | 56% |
| 5y (60m) | 0.87% | 7.36% | 0.01 | 0.02 | -11.1% | -5.7% | 48% |
| 10y (120m) | 2.66% | 8.67% | 0.28 | 0.41 | -16.4% | -7.3% | 52% |
| since_1990 (360m) | 5.71% | 8.62% | 0.37 | 0.58 | -16.4% | -7.3% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.84 | long_treasuries | -0.13 |
| intl_developed | +0.73 | cash | -0.03 |
| emerging_markets | +0.72 | intermediate_treasuries | -0.01 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | -0.3524 | -0.688 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The yield_building_block candidate, which would normally be the anchor at a horizon near duration, is unavailable. Its credit input, BAMLC0A0CM, has no observation by 2020-01-31. That looks like a data gap, not a judgement about the asset, and the input was only ever a proxy: the US IG spread standing in for European corporate credit (Key consideration 2). Without it, valuation enters through the yield_level signal at -0.69. The German 10-year yield is near the bottom of its own history, roughly negative to flat, and UK gilts are under 1%, so local starting yields on mostly EUR-denominated corporate issuance (consideration 3) are well under 1%. The historical_erp figure of 4.76% is built on a 1990-2020 sample of secular falling yields and spread compression that cannot repeat from these levels, so I hold it to 10%. In USD terms, an unhedged holder's expected return is roughly the local yield plus the expected currency drift. Interest parity puts that in the low 2s, which supports the lower half of the range.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0705 | +0.188 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0328 | +0.189 | price against its 10-month moving average |
| mean_reversion | +0.1549 | -0.072 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0705 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.29, and the valuation signal (yield_level -0.69) dominates it. Relative momentum is weak at -0.44 against the other 17 classes. Absolute momentum and trend are modestly positive (+0.19 each), reflecting the strong 9.4% trailing-year return from falling yields. That recent strength is the mechanism that has used up future return, not evidence of more to come. The macro alignment scores sit near zero, consistent with the dollar, not growth or inflation, being the first driver (consideration 1). The signals confirm the direction of the lower-end methods, so I lean toward regime_adjusted and bl_equilibrium rather than hedging toward the historical premium.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0014 | -0.114 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1272 | -0.032 | correlation with the growth score (-0.13) times its level today (+0.25) |
| inflation_alignment | +0.0105 | +0.005 | correlation with the inflation score (+0.01) times its level today (+0.52) |
| monetary_policy_alignment | +0.0344 | +0.004 | correlation with the monetary_policy score (+0.03) times its level today (+0.11) |
| financial_conditions_alignment | +0.1658 | +0.040 | correlation with the financial_conditions score (+0.17) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.46%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.76% | 0.30 | 10% | +3.22% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 2.35% | 0.25 | 40% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.10% a year (all months +2.38%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.57% | 0.40 | 50% | Equilibrium excess return +1.03% at a 0.0% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLC0A0CM has no observation by 2020-01-31 |
| `auto_blend` | 3.20% | 0.33 | — | Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 10%, `regime_adjusted` 40%, `bl_equilibrium` 50%. Final estimate 2.70%, inside the hard [2.35, 4.76] range Exhibit 4 requires.

> The governing IPS is ratified. Final estimate: 2.70%, from a custom blend of bl_equilibrium 50%, regime_adjusted 40% and historical_erp 10%, held at low confidence. Dispersion is tight (2.41pp), but all three available candidates are second-best for a bond, because the yield building block is missing for a data reason. BL gets the largest weight because it is forward-consistent with the covariance structure. Its 0.0% market weight means the premium comes entirely from covariance with the equity-heavy ETF portfolio, mostly the currency leg, not from asset-class size, which is one more reason not to rely on it alone. I placed the estimate below the 3.20% auto-blend because the auto-blend gives the stale historical premium 32% despite record-low local yields. The result is an implied Sharpe of about 0.14 at 8.46% volatility, most of it currency risk. That deliberately does not make this asset look clearly better than intl_sovereigns or ig_corporates (consideration 5). US IG starting yields were higher in January 2020, and this asset's currency leg duplicates intl_sovereigns. Its index is also the thinnest in the fixed-income sleeve (consideration 4), so the history behind every candidate is noisier than for LQD. Once the credit input is restored, a rerun should re-anchor on yield_building_block.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.35% | the most pessimistic available candidate is `regime_adjusted` at 2.35%, -0.35pp against the judged estimate. After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.10% a year (all months +2.38%); credibility weight 0.69, plus 1.54% T-bill. |
| **base** | 2.70% | The judge's estimate, 2.70%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.76% | the most optimistic available candidate is `historical_erp` at 4.76%, +2.06pp against the judged estimate. +3.22% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `PICB` (etf): 2010-07-31 to 2019-12-31, 114 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
