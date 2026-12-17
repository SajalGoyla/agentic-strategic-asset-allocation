# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.46%** over 3 years, nominal, against expected volatility of 8.44%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 15%). The 5 available candidates span 3.80%–5.55% (1.76pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40). For an unhedged foreign sovereign basket, late-cycle usually helps the local duration leg as foreign central banks near the end of tightening. The USD leg cuts the other way: a risk-off turn or a 25-35% recession scenario tends to bid the dollar, and this asset's (--) dollar sensitivity would then dominate. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. Here the valuation method is the yield building block, which gets the largest weight. The regime_adjusted candidate is conditioned on past 'expansion' months, not late-cycle, so it does not match today's call. It also has the lowest confidence (0.25). I keep it at 15% only as a modest downside hedge. Its -0.84% conditional excess return is a reminder that this asset has struggled after benign-growth periods, when the dollar was firm.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.08% | 6.62% | -1.16 | -1.21 | -6.7% | -4.5% | 58% |
| 3y (36m) | 0.55% | 8.67% | -0.39 | -0.51 | -7.9% | -4.8% | 58% |
| 5y (60m) | -3.98% | 10.86% | -0.68 | -0.85 | -25.9% | -7.0% | 50% |
| 10y (120m) | -0.72% | 8.71% | -0.32 | -0.42 | -32.2% | -7.0% | 54% |
| since_1990 (443m) | 3.71% | 8.58% | 0.15 | 0.22 | -32.2% | -7.0% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.92 | commodities | +0.02 |
| ig_corporates | +0.81 | cash | +0.07 |
| usd_em_debt | +0.75 | us_small_cap | +0.43 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.4159 | +0.541 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The starting point is the main valuation input: 4.06% on the mean of German, Japanese, UK, French and Canadian 10-year yields, plus a 0.36% variance add-back and zero credit loss for sovereigns. The yield_level signal (+0.54) says this is high against the basket's own history, which is the post-zero-rate normalisation. That supports anchoring on yield rather than history. Two caveats. First, this is an equal-weight local-yield proxy, not the capped index's own yield-to-worst, so it may not match index weights such as Japan's large, low-yielding share. Second, it is a local-currency yield on a USD-unhedged holding. My central dollar assumption is that the dollar is flat in trade-weighted terms over 3 years (a random walk, no forecast). On that assumption the unhedged USD return is roughly the local yield. If uncovered interest parity held, the dollar would weaken to offset the carry gap; I do not bank on that. Hedged-index evidence is not used anywhere.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0281 | -0.254 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0228 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.0273 | +0.058 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0281 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals are mixed and mostly small. The macro alignment terms are near zero (-0.00 to -0.04). Valuation is positive: the yield level (+0.54) is the one forward-looking signal with real predictive record for bonds. Technicals are negative: momentum -0.25, trend -0.32, relative momentum -0.67. That reflects a -4.1% 1-year and -4.0% annualised 5-year USD return, largely the dollar's strength. The composite of +0.09 is effectively neutral. I read the technicals as currency momentum that could persist near-term. That is one reason to hold the estimate near the yield building block and not near the higher BL or historical figures. The positive yield signal argues against going below the starting yield. The two roughly offset, so the yield anchor stands.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0006 | -0.053 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0813 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.2315 | -0.040 | correlation with the inflation score (+0.23) times its level today (-0.17) |
| monetary_policy_alignment | +0.0087 | -0.003 | correlation with the monetary_policy score (+0.01) times its level today (-0.32) |
| financial_conditions_alignment | +0.1465 | -0.003 | correlation with the financial_conditions score (+0.15) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.55% | 0.30 | — | +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 3.80% | 0.25 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.44%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.34% | 0.40 | 15% | Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.41% | 0.48 | 70% | 4.06% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.80% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 15%. Final estimate 4.46%, inside the hard [3.80, 5.55] range Exhibit 4 requires.

> I anchor on yield_building_block (70%) because, for a sovereign bond held near duration, the starting yield is the best single predictor. I set historical_erp to zero weight, following key consideration 2: its 1.27% excess return was earned from 1990 onward across a long secular fall in yields, and across a decade of zero or negative yields in Japan and Europe. That cannot repeat from here, and the 10-year realised -0.72% shows how unrepresentative the long average is. BL equilibrium gets 15%. It is a CAPM-style anchor rooted in the asset's covariance with an equity-heavy ETF portfolio, which is mostly a dollar-beta effect. But it rests on a 0.08% ETF market-value weight, a thin proxy for the asset's true size, so it does not merit its 28% blend weight. Regime_adjusted gets 15% as a downside hedge, discounted because it is conditioned on 'expansion' and not today's late-cycle call. The result, 4.46% (0.7×4.41 + 0.15×5.34 + 0.15×3.80 = 4.46), sits below the 4.80% auto-blend and inside the [3.80, 5.55] range. Key consideration 1 applies directly: this is a currency position wearing a bond label. With 8.44% volatility against roughly 3-4% local-bond volatility, the dollar supplies most of the risk, and the estimate assumes a flat dollar. Key consideration 3: the implied Sharpe ratio is about (4.46-4.28)/8.44 ≈ 0.02, the weakest risk-adjusted profile in the universe. In effect the asset offers T-bill-like expected return with currency risk attached, so any case for holding it rests on dollar diversification, not return. Key consideration 5: it shares that currency leg with intl_corporates, so the two add less diversification together than two line items suggest. Confidence is low because the dominant risk, the dollar, is unforecast. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.80% | the most pessimistic available candidate is `regime_adjusted` at 3.80%, -0.66pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.44%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 4.46% | The judge's estimate, 4.46%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.55% | the most optimistic available candidate is `historical_erp` at 5.55%, +1.09pp against the judged estimate. +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- `BWX` (etf): 2007-11-30 to 2026-11-30, 229 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
