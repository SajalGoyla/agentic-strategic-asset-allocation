# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.15%** over 3 years, nominal, against expected volatility of 6.51%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `bl_equilibrium` 20%). The 5 available candidates span 0.92%–3.98% (3.06pp), described as **moderate** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The late-cycle read (medium confidence, 0.50) comes with an inflation squeeze and imminent Fed tightening. For an asset with roughly eight years of duration and a three-year horizon, that matters mainly through the Treasury leg. Rising yields over a horizon shorter than duration bring mark-to-market losses early, and higher reinvestment yields only partly recoup them by year three. So the realised return is more likely to fall short of the starting yield than exceed it. Late cycle also tends to precede spread widening, with recession probability put at 15-25%, which adds downside on the spread leg. On regime-adjusted logic I would normally tilt toward the regime_adjusted candidate here, but it is still built from 1990-2021 excess returns. Over that period yields fell secularly, which inflates its 3.66%, so I did not weight it.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -1.84% | 4.84% | -0.37 | -0.49 | -5.5% | -2.3% | 42% |
| 3y (36m) | 8.53% | 7.46% | 1.03 | 1.72 | -6.3% | -6.3% | 64% |
| 5y (60m) | 5.66% | 6.28% | 0.74 | 1.20 | -6.3% | -6.3% | 62% |
| 10y (120m) | 4.91% | 5.81% | 0.75 | 1.23 | -6.4% | -6.3% | 60% |
| since_1990 (384m) | 6.33% | 6.30% | 0.60 | 0.97 | -15.1% | -10.7% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.79 | cash | +0.01 |
| intl_sovereigns | +0.62 | commodities | +0.17 |
| hy_corporates | +0.61 | us_small_cap | +0.27 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.3000 | -0.712 | BAA: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Through the asset's lens both legs are expensive. The yield_level signal is -0.71, meaning the starting BAA yield sits near the bottom of its history, and the IG spread is near cycle tights. Decomposed, the roughly 2.35% proxy starting yield is mostly the Treasury leg, with only around a percentage point of spread. Expected credit loss is just 0.10%, consistent with consideration 2 that IG losses are small and the spread mostly pays for illiquidity and mark-to-market risk. That makes the yield the right anchor, and the 0.10% loss is netted once and not subtracted again. Consideration 4 applies directly: tight spreads cap the upside from compression while leaving widening risk intact. Consideration 3 also applies: the index is now about half BBB, so the 3.8% historical excess return was earned on a higher-quality index during a secular rate decline. Both points argue against historical_erp, which I excluded. The valuation view here is chiefly about the Treasury leg, rates rising from low levels, with the spread leg as an asymmetric secondary risk.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0172 | -0.556 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0063 | -0.245 | price against its 10-month moving average |
| mean_reversion | +0.2549 | -0.461 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0172 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.42 and every technical signal is negative: momentum -0.56, mean reversion -0.46, trend -0.24. The 1-year return of -1.84% shows the rate repricing has already begun. The macro alignment signals are essentially zero, so the bearish tilt rests on valuation and technicals rather than factor exposure. These signals argue against the two backward-looking candidates near 3.7-4.0% and support shading the estimate slightly below the starting-yield building block. I used a 20% weight on the 0.92% equilibrium figure as a hedge for that, not as a standalone forecast.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0007 | -0.077 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0010 | +0.000 | correlation with the growth score (-0.00) times its level today (-0.01) |
| inflation_alignment | +0.0655 | -0.013 | correlation with the inflation score (+0.07) times its level today (-0.19) |
| monetary_policy_alignment | -0.0308 | -0.001 | correlation with the monetary_policy score (-0.03) times its level today (+0.02) |
| financial_conditions_alignment | +0.0071 | +0.001 | correlation with the financial_conditions score (+0.01) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.51%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.98% | 0.30 | — | +3.79% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.66% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.25% a year (all months +3.78%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.92% | 0.40 | 20% | Equilibrium excess return +0.73% at a 3.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.46% | 0.56 | 80% | 2.35% starting yield - 0.10% expected credit loss + 0.21% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 2.56% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `bl_equilibrium` 20%. Final estimate 2.15%, inside the hard [0.92, 3.98] range Exhibit 4 requires.

> For a duration-near-horizon bond asset the starting yield is the strongest single candidate. I anchor 80% on yield_building_block (2.46%: 2.35% yield, less 0.10% credit loss, plus the 0.21% variance add-back). I add 20% bl_equilibrium (0.92%) to shade for a specific reason. Over a three-year horizon shorter than the ~8-year duration, the late-cycle tightening and rising-rate path implies capital losses that the starting yield does not capture. Tight spreads also cap upside (consideration 4). The BL figure is a CAPM artifact driven by ETF-size weights, so it gets only a small hedging weight. I gave historical_erp and regime_adjusted zero weight. Both embed the 1990-2021 secular fall in yields and a higher-quality, pre-BBB-heavy index (consideration 3), so their 3.7-4.0% would flatter IG today. One caveat on the anchor: it uses a WRDS proxy yield rather than ICE, which lowers my confidence slightly. The result, 0.8 x 2.46 + 0.2 x 0.92 = 2.15%, sits within [0.92, 3.98] and slightly below the auto-blend's 2.56%. It represents a Treasury-leg view of rising rates plus a thin credit kicker. Consideration 5 is noted for portfolio construction: equity correlation of 0.58, rising in stress, means this is not a Treasury substitute for hedging. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 0.92% | the most pessimistic available candidate is `bl_equilibrium` at 0.92%, -1.23pp against the judged estimate. Equilibrium excess return +0.73% at a 3.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 2.15% | The judge's estimate, 2.15%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 3.98% | the most optimistic available candidate is `historical_erp` at 3.98%, +1.83pp against the judged estimate. +3.79% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Mostly a duration position with a credit kicker.** Duration around eight years, so Treasury yield moves drive more of the return than spread moves do. Decompose the estimate into the Treasury leg and the spread leg, and say which one your view is actually about.
2. **Expected return is the yield minus expected losses, and for IG those losses are small.** Investment-grade default rates are low enough that the spread is mostly compensation for illiquidity and mark-to-market risk rather than for credit loss. That makes the yield a better starting point here than it is for high yield.
3. **The index's credit quality has drifted down.** BBB-rated issuance has grown to roughly half of the investment-grade market, so today's index is lower quality than the one the long history was earned on. A historical-spread average therefore flatters it.
4. **Spreads are mean-reverting, which makes the starting point asymmetric.** Tight spreads cap the upside and leave the downside intact; wide spreads are where the forward return is. The credit-spread signal in `config/signals.yaml` scores wide as bullish for this reason.
5. **The diversification fails when it is needed.** Correlation with equities rises in stress - 0.58 with US large cap on our matrix, and higher in the worst months - so this is not a Treasury substitute for the purpose of hedging an equity drawdown.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2021-12-31, 233 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
