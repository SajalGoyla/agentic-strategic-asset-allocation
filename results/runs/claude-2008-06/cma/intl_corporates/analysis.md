# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.82%** over 3 years, nominal, against expected volatility of 7.63%. Judge confidence **low**, selection by **custom blend** (`regime_adjusted` 70%, `historical_erp` 30%). The 3 available candidates span 4.64%–5.23% (0.59pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> The stage-1 regime is recession with stagflationary pressure, at medium confidence (0.50) and a 55-75% recession probability. Exhibit 4 tilts toward the regime-adjusted method in a recession, and Black-Litterman is unavailable here. For an unhedged EUR-heavy corporate book, a recession has two effects. European IG spreads widen and downgrades rise, which hurts the credit leg. Eventual ECB and Fed easing helps duration. The ECB is still constrained by energy-driven headline inflation, so that relief comes later in Europe than in the US. The regime candidate rests on only 14 past recession months and has a credibility weight of 0.19. It is therefore mostly the unconditional premium shrunk toward the T-bill, so it is a cautious anchor rather than a strong regime signal. I still prefer it to the full-sample history, because that history did not include a credit-led downturn with the euro at a record high.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 14.29% | 6.82% | 1.56 | 3.20 | -3.9% | -2.4% | 67% |
| 3y (36m) | 5.93% | 6.25% | 0.32 | 0.50 | -5.2% | -2.4% | 56% |
| 5y (60m) | 6.34% | 7.40% | 0.47 | 0.78 | -9.3% | -4.6% | 57% |
| 10y (120m) | 5.83% | 8.07% | 0.32 | 0.52 | -16.2% | -4.6% | 55% |
| since_1990 (221m) | 7.60% | 8.04% | 0.45 | 0.72 | -16.2% | -6.7% | 60% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +1.00 | cash | -0.13 |
| intermediate_treasuries | +0.57 | us_growth | +0.00 |
| ig_corporates | +0.51 | us_small_cap | +0.03 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.0400 | -0.465 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Bond return is driven mainly by starting yield, but `yield_building_block` is unavailable because the credit-spread input has no point-in-time observation. That proxy would have been the US IG spread (BAMLC0A0CM), standing in for European corporate spreads that are correlated with US spreads but not identical. So no forward-looking yield anchor exists for this decision. The yield_level signal (-0.46) uses only the German 10-year yield. It shows local yields low against their post-1986 history even though corporate spreads have widened. For a USD investor the larger valuation issue is currency: EUR/USD is near 1.57, a record high. Over a 3-year horizon, a reversal in the euro is a larger risk to this unhedged, mostly EUR-denominated position than anything in the credit leg. The historical candidate (5.23%) carries two tailwinds that are unlikely to repeat: the secular fall in European yields since 1990 and the 2002-2008 dollar decline. That is why I give it the smaller weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1521 | +0.517 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0260 | -0.003 | price against its 10-month moving average |
| mean_reversion | +0.1789 | +0.127 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1521 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.06, close to neutral, and the categories conflict. Momentum is strong (12-1 at +0.52, relative momentum at +0.56). It reflects a 14% trailing year driven mostly by euro appreciation, not by credit or carry, and a 3-year forecast should not extend that. Trend is flat (0.00), which suggests the move is stalling. The macro alignment signals are all near zero because measured correlations with the dimension scores are weak (|r| at or below 0.16). That fits an asset driven first by the dollar and second by credit, not by the US macro dimensions. The valuation signal is negative. Overall the signals do not justify leaning toward the top of the range. They are consistent with a modest tilt below the auto-blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.0831 | +0.049 | correlation with the growth score (-0.08) times its level today (-0.59) |
| inflation_alignment | +0.0588 | -0.006 | correlation with the inflation score (+0.06) times its level today (-0.10) |
| monetary_policy_alignment | +0.1620 | +0.044 | correlation with the monetary_policy score (+0.16) times its level today (+0.27) |
| financial_conditions_alignment | -0.1126 | +0.063 | correlation with the financial_conditions score (-0.11) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.63%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.23% | 0.18 | 30% | +3.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.64% | 0.25 | 70% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLC0A0CM has no observation by 2008-06-30 |
| `auto_blend` | 4.89% | 0.22 | — | Confidence-weighted average of 2 methods: historical_erp 42%, regime_adjusted 58%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 70%, `historical_erp` 30%. Final estimate 4.82%, inside the hard [4.64, 5.23] range Exhibit 4 requires.

> Only two candidates are available, and they span a tight 0.59pp (4.64-5.23%). Both are backward-looking, and both are low-confidence for an unhedged foreign corporate bond. I weight regime_adjusted 70% and historical_erp 30%, giving 4.82%. That is slightly below the 4.89% auto-blend and inside the hard range.

The tilt toward the low end has three reasons. First, the historical premium was earned in a period of falling yields and a weakening dollar. Second, EUR/USD at a record high makes a dollar reversal the main 3-year risk, consistent with key consideration 1 that currency dominates, then credit. Third, a recession implies wider European spreads and higher credit losses.

I have not netted any credit loss explicitly. Neither available candidate subtracts one, and the only spread input would have been the US IG proxy, which is unavailable at this date. Under key consideration 2, the estimate therefore carries no Europe-specific credit view, only a qualitative haircut.

The index is thin and less liquid than LQD (key consideration 4), so its history is noisy. Confidence is low and the tight dispersion should not be read as precision: it reflects two similar historical methods, not agreement between independent approaches.

Under key consideration 5, this estimate should not make the asset look clearly preferable to holding intl_sovereigns and ig_corporates separately. Its currency leg duplicates the former and its credit leg duplicates the latter, and 4.82% at 7.63% volatility gives no reason to prefer it.

The governing IPS (config/ips.yaml) is recorded as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.64% | the most pessimistic available candidate is `regime_adjusted` at 4.64%, -0.18pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill. |
| **base** | 4.82% | The judge's estimate, 4.82%, by custom blend across 3 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.23% | the most optimistic available candidate is `historical_erp` at 5.23%, +0.41pp against the judged estimate. +3.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |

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

- `RPIBX` (active_fund): 1986-10-31 to 2008-05-31, 260 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
