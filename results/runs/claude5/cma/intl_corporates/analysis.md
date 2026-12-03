# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.50%** over 3 years, nominal, against expected volatility of 9.16%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 55%, `bl_equilibrium` 25%, `regime_adjusted` 20%). The 5 available candidates span 4.99%–6.28% (1.29pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle with stagflationary risk at only medium confidence (0.50). Above-trend inflation and restrictive real rates are the headwinds for this asset: the inflation-alignment signal is the most negative macro score. Wider spreads in a downturn, with 20-30% recession odds, would hit the credit leg. Exhibit 4 tilts late-cycle judgment toward regime-adjusted and valuation methods. I gave regime_adjusted 20%. Its forward-looking late-cycle excess return (+0.51% a year against +1.36% unconditional, 133 months, credibility 0.69) is a fair warning that late-cycle entry points have underdelivered for this asset. I did not weight it more heavily because the regime call is only 50% confident and the starting-yield method already captures the valuation side.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.10% | 7.55% | -1.01 | -1.08 | -7.4% | -4.7% | 58% |
| 3y (36m) | 3.28% | 8.36% | -0.09 | -0.12 | -7.4% | -4.7% | 64% |
| 5y (60m) | -1.85% | 11.67% | -0.44 | -0.55 | -30.1% | -8.2% | 57% |
| 10y (120m) | 1.07% | 10.09% | -0.09 | -0.12 | -34.9% | -8.6% | 57% |
| since_1990 (443m) | 4.47% | 9.23% | 0.22 | 0.33 | -34.9% | -8.6% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.92 | cash | +0.05 |
| usd_em_debt | +0.84 | commodities | +0.19 |
| ig_corporates | +0.83 | long_treasuries | +0.49 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.4741 | +0.554 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +0.9400 | +0.333 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> The lens is local long yields plus a credit spread, and both are above their own history: the yield_level signal is +0.55 and credit_spread is +0.33. That is the cheap-relative-to-history case, which makes yield_building_block the anchor. Its inputs carry three caveats. (1) The 4.36% base is the mean of the German and UK 10-year yields. The index is mostly EUR issuance, so the GBP weight in that mean likely overstates the euro carry somewhat. (2) The 0.94pp spread is the US IG OAS (BAMLC0A0CM) used as a proxy. European credit cycles correlate with US ones but are not identical, and the estimate inherits that approximation. (3) The yield is in local currency on an unhedged USD holding, so the method implicitly assumes no expected EUR/GBP move against the dollar. The 0.10pp expected credit loss is netted once inside the candidate; I did not subtract any further default allowance, to avoid double counting.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0226 | -0.267 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0354 | -0.450 | price against its 10-month moving average |
| mean_reversion | +0.1072 | -0.093 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0226 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Valuation signals are bullish (yield +0.55, spread +0.33) but the technicals are clearly negative. Trend is -0.45, relative momentum -0.33 and 12-1 momentum -0.27, consistent with a -4.1% trailing year driven by currency and duration. The composite is a flat +0.06. Bond returns over a 3-year horizon near duration are dominated by starting yield, not momentum, so I let valuation set the level. I hedged the poor technicals and the negative regime fit by putting weight on regime_adjusted. That lands the estimate slightly below the yield-based figure rather than at or above it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0010 | -0.072 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.1246 | -0.009 | correlation with the growth score (-0.12) times its level today (+0.07) |
| inflation_alignment | +0.2362 | -0.079 | correlation with the inflation score (+0.24) times its level today (-0.33) |
| monetary_policy_alignment | +0.0218 | -0.006 | correlation with the monetary_policy score (+0.02) times its level today (-0.29) |
| financial_conditions_alignment | +0.2194 | +0.016 | correlation with the financial_conditions score (+0.22) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (9.16%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.28% | 0.30 | — | +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.99% | 0.25 | 20% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.51% a year (all months +1.36%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.63% | 0.40 | 25% | Equilibrium excess return +1.41% at a 0.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.62% | 0.48 | 55% | 4.36% starting yield + 0.94% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 5.65% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 55%, `bl_equilibrium` 25%, `regime_adjusted` 20%. Final estimate 5.50%, inside the hard [4.99, 6.28] range Exhibit 4 requires.

> Dispersion is tight (4.99-6.28%, 1.29pp), so the choice moves the number by tenths of a point rather than whole points.

I built a custom blend:
- yield_building_block at 55%: the fixed-income builder, and the strongest single predictor at a horizon near duration.
- bl_equilibrium at 25%: an independent, risk-based cross-check at 5.63%. Its ETF-size market weight is negligible, but it carries no backward bias.
- regime_adjusted at 20%: the late-cycle hedge.
- historical_erp at zero. Its 6.28% reflects 1990-2026, a secular decline in yields that cannot repeat from today's level. Its 443-month excess return is also partly a dollar-cycle artifact.

The result is 5.50%, about 1.3pp over the 4.22% T-bill. At 9.16% volatility that implies a Sharpe ratio of roughly 0.14.

On the key considerations:
- Currency is the dominant risk and the one the estimate cannot forecast. The yield method assumes a flat dollar, so most of the 9.16% volatility is unpriced FX noise around this mean.
- The credit spread input is a US IG proxy, not a European series.
- The index is effectively a euro corporate position, and the thinnest in the fixed-income sleeve. Its noisy history is one more reason not to lean on historical_erp.
- The estimate does not make this asset clearly preferable to holding intl_sovereigns and ig_corporates separately. Its currency leg duplicates the former and its credit leg the latter. Its only modest contribution is euro-denominated credit carry, which a separate allocation can largely replicate.

Confidence is medium: the candidates agree, but the inputs are proxies and the FX exposure is unhedged. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.99% | the most pessimistic available candidate is `regime_adjusted` at 4.99%, -0.51pp against the judged estimate. After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.51% a year (all months +1.36%); credibility weight 0.69, plus 4.22% T-bill. |
| **base** | 5.50% | The judge's estimate, 5.50%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.28% | the most optimistic available candidate is `historical_erp` at 6.28%, +0.78pp against the judged estimate. +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
- `PICB` (etf): 2010-07-31 to 2026-11-30, 197 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
