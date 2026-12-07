# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.47%** over 3 years, nominal, against expected volatility of 8.44%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%). The 5 available candidates span 3.96%–5.49% (1.54pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle with stagflationary risk, at only medium confidence (0.50). Exhibit 4 tilts late cycle toward valuation and regime-adjusted methods. For a bond, the valuation method is the starting-yield building block, so it carries the core weight.

The regime_adjusted candidate gets a meaningful 20%. Its forward-looking evidence agrees with the macro signals:
- After past late-cycle months, this index earned a negative excess return over the following three years (-0.58% a year against +0.44% unconditionally).
- regime_fit (-0.08) and inflation_alignment (-0.07) point the same way.

The mechanism matters because this is an unhedged holding. Late-cycle US inflation that keeps the Fed restrictive tends to support the dollar against low-yielding funders such as the yen and the euro. That hurts the USD return even when local bonds hold up.

If the 20-30% recession risk materialises, local yields would fall and the dollar could weaken on Fed cuts. That is upside the regime method cannot see, so I do not let it dominate.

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
| yield_level | +3.4741 | +0.554 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Starting local long yields across Germany, Japan, the UK, France and Canada average about 4.0%. yield_level (+0.55) says that is high against this index's own history. That history includes a decade of zero and negative yields in Japan and the euro area.

This is the asset's main valuation positive: the carry starting point is better than at any time in the last fifteen years. It is still below the 4.22% US T-bill, so the expected excess return is close to zero before any currency move.

On currency, which supplies most of this asset's roughly 8.4% volatility, I assume the trade-weighted dollar is flat over the three years. I take no view beyond a random walk. I do not impute the interest-rate-parity appreciation of foreign currencies, which the forward-premium evidence does not support.

Under that assumption the USD return is approximately the local yield plus the variance add-back. That is the yield_building_block's 4.37%.

The yield is a local-currency measure on an unhedged holding, so its confidence (0.48) is appropriately modest. Hedged-index evidence, which would carry a quite different return and much lower volatility, is not used anywhere in this judgment.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0281 | -0.254 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0228 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.0273 | +0.058 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0281 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly positive (+0.09), but the parts split cleanly.

Valuation is the one clear bullish input (yield_level +0.55). Technicals are bearish:
- trend -0.32
- 12-1 momentum -0.25
- relative momentum -0.67, near the bottom of the 18 asset classes

The weak technicals reflect a strong dollar and a -4.1% trailing year. Momentum in this asset is largely currency momentum, which can persist over months but has little bearing over three years. The macro alignment signals are near zero apart from a small inflation drag.

I hedge the yield-based estimate modestly toward the bearish technical and regime evidence. I do this by including regime_adjusted, which pulls the estimate below the pure yield figure. I do not let momentum override the carry anchor over a 3-year horizon.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0010 | -0.077 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0717 | -0.005 | correlation with the growth score (-0.07) times its level today (+0.07) |
| inflation_alignment | +0.2122 | -0.071 | correlation with the inflation score (+0.21) times its level today (-0.33) |
| monetary_policy_alignment | +0.0017 | -0.000 | correlation with the monetary_policy score (+0.00) times its level today (-0.29) |
| financial_conditions_alignment | +0.1429 | +0.010 | correlation with the financial_conditions score (+0.14) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.49% | 0.30 | — | +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 3.96% | 0.25 | 20% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.58% a year (all months +0.44%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.28% | 0.40 | 20% | Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.37% | 0.48 | 60% | 4.02% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.79% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%. Final estimate 4.47%, inside the hard [3.96, 5.49] range Exhibit 4 requires.

> Final estimate: 4.47%, a custom blend of 60% yield_building_block (4.37), 20% regime_adjusted (3.96) and 20% bl_equilibrium (5.28). It sits slightly below the 4.79% auto-blend and inside the 3.96-5.49 range.

**Historical_erp gets zero weight**, per this asset's key consideration 2. Its +1.27% excess return over T-bills since 1990 was earned:
- while global yields fell secularly from high levels, and
- during long stretches when the dollar weakened.

Neither condition can repeat from today's starting point. The auto-blend's 21% weight on that method is the main reason the blend sits higher than my estimate.

**Bl_equilibrium is kept at 20%, not more.** The asset's 0.08% ETF market weight means its premium comes almost entirely from covariance with an equity-heavy portfolio, through the pro-cyclical currency leg. That makes it a CAPM statement about ETF holders, not a forecast of foreign bond returns.

**Dollar assumption:** flat in expectation. The variance of the outcome is dominated by FX, which no candidate forecasts, so confidence is low even though dispersion is tight.

**Weakest risk-adjusted profile in the universe.** The implied excess return is about 0.25pp over the 4.22% T-bill at 8.44% volatility, an ex-ante Sharpe of about 0.03, the lowest of the eighteen. I am stating this explicitly rather than letting it pass. Portfolio construction should treat any allocation here as a currency-diversification decision, not a carry or duration one.

**Overlap with intl_corporates.** This asset shares the unhedged currency leg with intl_corporates, so holding both diversifies less than two line items suggest.

**Governance:** this assumption is set under config/ips.yaml, whose header status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.96% | the most pessimistic available candidate is `regime_adjusted` at 3.96%, -0.51pp against the judged estimate. After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.58% a year (all months +0.44%); credibility weight 0.69, plus 4.22% T-bill. |
| **base** | 4.47% | The judge's estimate, 4.47%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.49% | the most optimistic available candidate is `historical_erp` at 5.49%, +1.02pp against the judged estimate. +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
