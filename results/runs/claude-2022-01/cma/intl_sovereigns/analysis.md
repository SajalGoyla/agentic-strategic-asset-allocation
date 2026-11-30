# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 0.88%** over 3 years, nominal, against expected volatility of 7.91%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 65%, `bl_equilibrium` 35%). The 5 available candidates span 0.80%–2.80% (2.00pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late-cycle with an inflation squeeze and imminent tightening, at only medium confidence (0.50). Exhibit 4's late-cycle tilt toward regime-adjusted and valuation methods does not carry over cleanly here. The regime_adjusted candidate (2.28%) is built from 88 past late-cycle months that were overwhelmingly earned when German, Japanese and French yields were several points higher than today, so the conditional premium inherits the same structural carry bias as the historical method. Its credibility weight is also only 0.59. Its own regime_fit signal is slightly negative (-0.04), so the regime evidence does not argue for lifting the estimate. For a foreign duration asset, a global tightening cycle points to rising local yields and mark-to-market losses over a 3-year horizon that is shorter than the index duration. A Fed moving ahead of the ECB and BoJ also tends to support the dollar, which hurts an unhedged holder. I therefore give regime_adjusted zero weight rather than letting it pull the estimate up.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -8.60% | 5.31% | -1.67 | -1.72 | -8.6% | -2.8% | 25% |
| 3y (36m) | 1.86% | 6.06% | 0.19 | 0.28 | -8.6% | -3.8% | 56% |
| 5y (60m) | 2.68% | 5.80% | 0.30 | 0.45 | -8.6% | -3.8% | 58% |
| 10y (120m) | 0.63% | 6.47% | 0.04 | 0.05 | -15.1% | -5.7% | 54% |
| since_1990 (384m) | 4.95% | 8.13% | 0.32 | 0.49 | -16.2% | -6.8% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.81 | cash | +0.02 |
| usd_em_debt | +0.65 | us_small_cap | +0.19 |
| ig_corporates | +0.62 | us_value | +0.24 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | -0.3136 | -0.586 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens is local long yields. The yield_building_block uses the mean of the German, Japanese, UK, French and Canadian 10-year yields at 0.49%, plus a 0.31% variance add-back, for 0.80%; it is the 'fixed-income CMA builder'. The yield_level signal is -0.59, meaning starting yields are near the bottom of their own history, and starting yield is the dominant predictor of bond return. Consideration 2 applies directly: this index's 1990-2026 history was earned during a secular fall from much higher yields, and that carry cannot repeat from a sub-1% starting point. Consideration 1 matters too: this is a currency position wearing a bond label. Most of the 7.91% volatility is FX, and the local yield says nothing about the exchange rate. My assumption is that the dollar is flat against the basket over the horizon, in expectation, with a modest downside risk from Fed-led tightening. I add no currency premium in either direction, which is why the estimate sits on the yield and equilibrium anchors. Per consideration 4, all evidence used is unhedged; hedged-index figures, which would carry a large negative carry differential, are not mixed in.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0867 | -0.703 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0242 | -0.472 | price against its 10-month moving average |
| mean_reversion | +0.0605 | +0.253 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0867 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.43 and clearly bearish. Trend is -0.47, 12-1 momentum -0.70, and relative momentum -0.89, the near-bottom rank of the 18 assets after a -8.6% trailing year driven by both rising yields and dollar strength. The mean-reversion score (+0.25) is the only offset, and it is weak. Macro alignment scores are all near zero, consistent with an asset whose variance is currency-driven rather than tied to the US dimension scores. The signals confirm the direction of the low-end candidates and argue against the backward-looking 2.3-2.8% figures. I hedge with the signals by placing the estimate near the bottom of the range. I do not take the minimum outright, because momentum on a currency-dominated asset is a weak 3-year predictor.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0005 | -0.043 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0540 | +0.000 | correlation with the growth score (-0.05) times its level today (-0.01) |
| inflation_alignment | +0.0889 | -0.017 | correlation with the inflation score (+0.09) times its level today (-0.19) |
| monetary_policy_alignment | -0.0546 | -0.001 | correlation with the monetary_policy score (-0.05) times its level today (+0.02) |
| financial_conditions_alignment | +0.0135 | +0.001 | correlation with the financial_conditions score (+0.01) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.91%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 2.80% | 0.30 | — | +2.61% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 2.28% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.28% a year (all months +1.81%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.02% | 0.40 | 35% | Equilibrium excess return +0.83% at a 0.1% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 0.80% | 0.48 | 65% | 0.49% starting yield - 0.00% expected credit loss + 0.31% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 1.54% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 65%, `bl_equilibrium` 35%. Final estimate 0.88%, inside the hard [0.80, 2.80] range Exhibit 4 requires.

> Final estimate: 0.88%, from 65% yield_building_block (0.80%) and 35% bl_equilibrium (1.02%). This is inside the tight [0.80, 2.80] range and below the 1.54% auto-blend. I zero out historical_erp (2.80%) because, as consideration 2 says, a historical-average method is badly placed on an index whose carry came from yields that no longer exist; its 384-month excess return of +2.61% is a product of the secular rally. regime_adjusted (2.28%) gets zero for the same reason, since its conditioning sample is from the same higher-yield era. The yield building block is the strongest single candidate for a bond at a horizon near duration, and I see no specific reason to depart far from it. I add bl_equilibrium as a cross-check anchor that is independent of history. Its CAPM logic gives this low-beta, equity-hedging asset a small premium, and it nudges the figure slightly above bare carry. Its ETF-size weight (0.1%) is a crude proxy, which limits its share. The dollar is assumed flat in expectation (consideration 1); the risk to that is skewed toward dollar strength under Fed-led tightening, which is a downside risk to this estimate. Per consideration 3, this is the weakest risk-adjusted profile in the universe: excess return about 0.69% over a 0.19% T-bill against 7.91% volatility, an ex-ante Sharpe near 0.09, essentially compensation-free currency risk. Per consideration 5, its currency leg overlaps intl_corporates, so portfolio construction should not count the two as independent diversifiers. Confidence is low because FX, not the yield, dominates realised return. Governing policy is config/ips.yaml, which the header reports as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 0.80% | the most pessimistic available candidate is `yield_building_block` at 0.80%, -0.08pp against the judged estimate. 0.49% starting yield - 0.00% expected credit loss + 0.31% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| **base** | 0.88% | The judge's estimate, 0.88%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 2.80% | the most optimistic available candidate is `historical_erp` at 2.80%, +1.92pp against the judged estimate. +2.61% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **This is a currency position wearing a bond label.** Unhedged and USD-denominated, with low local-bond volatility, so exchange rates supply most of the variance. Judging it as a duration asset will produce the wrong answer; say explicitly what you assume the dollar does.
2. **The carry starting point is structurally lower than the US.** Japan and much of Europe spent a decade at or below zero yields, so the long history of this index was earned in conditions that cannot repeat from here. A historical-average method is badly placed on this asset.
3. **The weakest risk-adjusted profile in the universe.** On our inputs it has the lowest ex-ante Sharpe of all eighteen (about 0.05): low yield, meaningful currency volatility. Say so rather than let the number pass unremarked.
4. **Hedged versus unhedged is the biggest definitional choice on this asset,** and we hold the unhedged version. A hedged index would have a quite different return and far lower volatility; do not mix evidence from the two.
5. **It overlaps `intl_corporates` on the currency leg,** so holding both adds less diversification than two line items suggest.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `RPIBX` (active_fund): 1986-10-31 to 2007-10-31, 253 months
- `BWX` (etf): 2007-11-30 to 2021-12-31, 170 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
