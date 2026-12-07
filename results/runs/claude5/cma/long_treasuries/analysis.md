# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.80%** over 3 years, nominal, against expected volatility of 12.43%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 70%, `regime_adjusted` 15%, `bl_equilibrium` 15%). The 5 available candidates span 4.37%–7.29% (2.93pp), described as **tight** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> The late-cycle regime with stagflationary risk (inflation score -0.33, restrictive policy) is the worst macro mix for the longest nominal duration in the universe. At about 16-17 years of duration, a 50bp rise in long yields over the horizon costs roughly 8% of price. Exhibit 4 says to tilt late-cycle judgments toward regime-adjusted methods. That candidate (5.33%) records that excess returns over bills in the three years after past late-cycle months averaged only +0.16%, against +3.20% unconditionally. The 20-30% recession probability is the offsetting tail. In a deflationary growth shock this sleeve gains the most, and convexity makes that gain larger than the symmetric loss a covariance matrix assumes. On balance the regime argues for a modest haircut to the starting yield, not for abandoning it: 15% weight to regime_adjusted and 15% to the low BL equilibrium, which pulls the estimate about 0.4pp below the yield candidate.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -5.40% | 11.82% | -0.73 | -0.93 | -12.1% | -5.4% | 50% |
| 3y (36m) | 0.41% | 12.21% | -0.26 | -0.35 | -13.4% | -6.5% | 58% |
| 5y (60m) | -8.39% | 14.74% | -0.79 | -0.97 | -42.0% | -9.4% | 47% |
| 10y (120m) | -0.99% | 13.44% | -0.19 | -0.27 | -47.6% | -9.4% | 52% |
| since_1990 (443m) | 5.21% | 12.12% | 0.25 | 0.39 | -47.6% | -13.1% | 57% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.93 | commodities | -0.30 |
| ig_corporates | +0.76 | cash | +0.06 |
| short_treasuries | +0.69 | us_value | +0.11 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +5.4200 | +0.742 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens for this asset is the yield level. The mean of DGS20/DGS30 is 5.44%, high against its post-2008 history, and the yield_level signal of +0.74 is the strongest bullish input. Term premium assumption: the starting yield sits about 1.2pp above the 4.22% T-bill. The final 5.80% arithmetic estimate implies about 1.6pp excess over bills, or roughly 0.8pp after removing the 0.77pp variance add-back. That is a positive but modest term premium, consistent with long yields that already embed some inflation and fiscal compensation. It does not assume a return to the near-zero or negative premia of the 2010s, and it does not assume capital gains from falling yields. One caveat limits the yield candidate's authority. The 3-year horizon is far shorter than the asset's duration, so the yield-equals-return identity holds less tightly than for intermediate bonds, and rate changes will dominate realised returns. For that reason I hold yield_building_block at 70% rather than near 100%. I give historical_erp (7.29%) zero weight. Its 1990-2026 sample is dominated by a secular fall in yields from about 8% toward 2% and the capital gains that came with it, which cannot repeat from today's starting point. Its 3.07% excess return also exceeds today's entire yield pickup over bills.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0492 | -0.322 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0100 | -0.177 | price against its 10-month moving average |
| mean_reversion | +0.0339 | +0.203 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0492 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals split along the usual bond lines. Valuation is clearly bullish (yield_level +0.74), and mean reversion is mildly bullish (+0.20) after a weak 36-month run. Trend and momentum are negative: trend -0.18, 12-1 momentum -0.32, and relative momentum -0.78, near the bottom of the 18 assets. Regime_fit is -0.14. Macro alignment scores are near zero because measured correlations with the dimension scores are weak, so they add little. The composite of +0.16 supports the direction implied by the yield candidate, a return near or modestly above the starting yield's income. The negative momentum and regime fit justify hedging below the 6.21% yield figure rather than above it. The final 5.80% sits just under the auto-blend (5.85%) but is reached by a different route: historical_erp is removed, and the yield anchor carries more weight.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0025 | -0.139 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0185 | -0.001 | correlation with the growth score (-0.02) times its level today (+0.07) |
| inflation_alignment | +0.1435 | -0.048 | correlation with the inflation score (+0.14) times its level today (-0.33) |
| monetary_policy_alignment | +0.0191 | -0.005 | correlation with the monetary_policy score (+0.02) times its level today (-0.29) |
| financial_conditions_alignment | +0.0146 | +0.001 | correlation with the financial_conditions score (+0.01) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (12.43%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.29% | 0.30 | — | +3.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 5.33% | 0.25 | 15% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.16% a year (all months +3.20%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.37% | 0.40 | 15% | Equilibrium excess return +0.15% at a 2.9% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.21% | 0.80 | 70% | 5.44% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 5.85% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `regime_adjusted` 15%, `bl_equilibrium` 15%. Final estimate 5.80%, inside the hard [4.37, 7.29] range Exhibit 4 requires.

> Custom blend: 70% yield_building_block, 15% regime_adjusted, 15% bl_equilibrium, 0% historical_erp, giving 5.80%. Dispersion is tight (2.93pp), so the decision is about weighting rather than direction. The starting yield is the strongest single predictor for a Treasury with no credit loss, so it anchors the estimate. I depart from it for two specific reasons. First, the 3-year horizon is much shorter than the asset's 16-17 year duration, so yield changes rather than carry will drive realised returns. Second, the stagflationary late-cycle regime historically preceded near-zero excess returns for this sleeve. I exclude historical_erp because its sample is a one-off secular rally in bonds. BL is kept at a small weight: it is a CAPM equilibrium on ETF sizes, and it understates the premium of an asset that hedges equity in deflationary states. The estimate does not price convexity, which is a real positive for tail-hedging and is invisible to the 12.43% covariance volatility. It also does not capture the equity-like drawdown risk: -47.6% peak to trough over 2020-2023, well beyond the -25% IPS drawdown limit that applies to any portfolio holding it. This sleeve should not be described as purely defensive. Confidence is medium because of the horizon-duration mismatch and the inflation-surprise exposure. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.37% | the most pessimistic available candidate is `bl_equilibrium` at 4.37%, -1.43pp against the judged estimate. Equilibrium excess return +0.15% at a 2.9% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 5.80% | The judge's estimate, 5.80%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.29% | the most optimistic available candidate is `historical_erp` at 7.29%, +1.49pp against the judged estimate. +3.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most rate-sensitive asset in the universe.** Duration around sixteen to seventeen years, so a 100bp move in yields is worth roughly 16% of price. Nothing else here responds to rates on that scale.
2. **A 'safe' asset with equity-like drawdown.** The 2020-2023 decline exceeded 45% peak to trough, deeper than most equity sleeves suffered in the same window. Any narrative calling this a defensive holding has to address that, and the -25% IPS drawdown limit applies to portfolios holding it.
3. **Convexity makes the response asymmetric.** For large yield moves the price gain from falling yields exceeds the loss from an equal rise. That is a genuine positive for a tail hedge and it is invisible to a covariance matrix, which sees only symmetric variance.
4. **The term premium is the judgement call.** Expected return decomposes into the expected average short rate plus a term premium, and estimates of that premium have been near zero or negative for much of the past decade. Say what you assume for it; it is the difference between this sleeve and intermediate Treasuries.
5. **A poor inflation hedge and a good deflation hedge.** The longest nominal duration means the largest loss if inflation surprises upward, and the largest gain in a deflationary growth shock. It is a bet on the direction of that surprise.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
