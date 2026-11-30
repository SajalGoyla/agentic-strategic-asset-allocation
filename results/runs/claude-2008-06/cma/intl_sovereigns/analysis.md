# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.07%** over 3 years, nominal, against expected volatility of 7.62%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 4 available candidates span 3.93%–5.26% (1.34pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50). Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman. BL is unavailable before 2010, so regime_adjusted is the only regime-conditioned candidate. It rests on just 14 recession months with a 0.19 credibility weight, and its +8.90% forward excess return mostly reflects the post-2001 dollar slide and falling global yields that followed those months, which is one episode rather than a repeatable relationship. I keep a 20% weight as a nod to the regime framework. It gets no more because the result depends on a single currency cycle. The asset's measured macro alignments are near zero (correlations of -0.12 to +0.16 with each dimension), so the regime call carries little information for this unhedged holding. The relevant regime channel is the dollar. The Fed has cut to about 2% while the ECB is holding or leaning toward tightening against energy inflation, which supports foreign currencies near term. A deepening global recession, however, can bring safe-haven repatriation into USD.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 15.04% | 6.47% | 1.74 | 3.63 | -3.8% | -2.3% | 75% |
| 3y (36m) | 6.16% | 6.15% | 0.36 | 0.57 | -5.2% | -2.3% | 58% |
| 5y (60m) | 6.48% | 7.35% | 0.49 | 0.81 | -9.3% | -4.6% | 58% |
| 10y (120m) | 5.90% | 8.05% | 0.33 | 0.53 | -16.2% | -4.6% | 56% |
| since_1990 (221m) | 7.64% | 8.02% | 0.45 | 0.73 | -16.2% | -6.7% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +1.00 | cash | -0.14 |
| intermediate_treasuries | +0.57 | us_growth | +0.01 |
| ig_corporates | +0.50 | us_small_cap | +0.03 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.0400 | -0.465 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The yield anchor is a 3.64% average of German, Japanese, UK, French and Canadian 10-year yields. Within that average, Japan near 1.6% drags it below the European and UK levels. The yield_level signal (-0.46) says the starting yield is low against its own history. That makes the 1990-2008 historical average a poor guide: it was earned during a secular fall in global yields and a long dollar-weakening stretch, neither of which can repeat from this starting point (key consideration 2). I therefore give historical_erp zero weight despite its 5.26% headline. The yield building block is the strongest candidate at a 3-year horizon near duration, but it measures only the local-currency leg. For the currency leg I assume no net change in the dollar over the horizon, which is a neutral FX assumption rather than a forecast. That neutral assumption is itself a judgment call. The dollar sits near multi-decade lows on a trade-weighted basis (EUR/USD around 1.57), so mean reversion makes dollar strength the larger tail risk to an unhedged holder. This is one reason I do not move toward the top of the range.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1580 | +0.543 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0297 | +0.043 | price against its 10-month moving average |
| mean_reversion | +0.1854 | +0.105 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1580 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is essentially flat (-0.04), but it hides a split. Technical signals are strongly positive (12-1 momentum +0.54, relative momentum +0.67). They reflect a 15% one-year return driven largely by dollar weakness, not by bond carry. Valuation is clearly negative (yield level -0.46). Macro alignments are negligible. Momentum on a currency-driven return is not something to extrapolate over three years, especially when the dollar is already depressed. The valuation signal confirms leaning on the starting yield rather than on trailing returns. I treat the technical strength as a reason not to anchor on recent history, so the estimate sits just above the yield candidate rather than near the 6-15% trailing returns.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.0874 | +0.051 | correlation with the growth score (-0.09) times its level today (-0.59) |
| inflation_alignment | +0.0559 | -0.005 | correlation with the inflation score (+0.06) times its level today (-0.10) |
| monetary_policy_alignment | +0.1618 | +0.044 | correlation with the monetary_policy score (+0.16) times its level today (+0.27) |
| financial_conditions_alignment | -0.1165 | +0.065 | correlation with the financial_conditions score (-0.12) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.26% | 0.18 | — | +3.62% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.65% | 0.25 | 20% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 3.93% | 0.48 | 80% | 3.64% starting yield - 0.00% expected credit loss + 0.29% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.39% | 0.36 | — | Confidence-weighted average of 3 methods: historical_erp 20%, regime_adjusted 27%, yield_building_block 53%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 4.07%, inside the hard [3.93, 5.26] range Exhibit 4 requires.

> Final estimate 4.07%: 80% yield_building_block (3.93%) and 20% regime_adjusted (4.65%), with historical_erp excluded. This sits slightly below the 4.39% auto-blend because the blend gives 20% to a historical premium that key consideration 2 rules structurally inapplicable. The candidate range is tight (1.34pp), but that tightness understates the true uncertainty. This is a currency position wearing a bond label (key consideration 1): most of the 7.62% volatility comes from exchange rates, which none of the candidates forecast. The estimate assumes a flat dollar, with dollar strength from current lows as the main downside risk; confidence is therefore low. The evidence is unhedged throughout: the yield is local, the history and volatility are unhedged USD, and no hedged-index evidence is mixed in (key consideration 4). On these 2008 inputs the implied Sharpe is about (4.07-1.64)/7.62 = 0.32. That is better than the roughly 0.05 the asset file cites for current inputs, because T-bills have been cut to 1.64%. It is still a thin reward for carrying unhedged currency risk, and it should be read as weak on a risk-adjusted basis (key consideration 3). Portfolio construction should also note that this position shares its currency leg with intl_corporates, so the two add less diversification together than two line items suggest (key consideration 5). Governing policy is config/ips.yaml, recorded as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.93% | the most pessimistic available candidate is `yield_building_block` at 3.93%, -0.14pp against the judged estimate. 3.64% starting yield - 0.00% expected credit loss + 0.29% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| **base** | 4.07% | The judge's estimate, 4.07%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.26% | the most optimistic available candidate is `historical_erp` at 5.26%, +1.19pp against the judged estimate. +3.62% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |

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
- `BWX` (etf): 2007-11-30 to 2008-05-31, 7 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
