# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.05%** over 3 years, nominal, against expected volatility of 8.45%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 60%, `regime_adjusted` 25%, `bl_equilibrium` 15%). The 5 available candidates span 3.55%–5.32% (1.77pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> The stage-1 call is a marginal expansion at the late-cycle boundary, with sticky inflation, and it carries low confidence (0.35, recession probability 20-30%). The framework tilts toward regime-adjusted methods late in the cycle. For an unhedged ex-US sovereign basket, the regime that matters most is the dollar regime, and the regime candidate captures it indirectly. In the three years after past expansion months, this index earned -0.84% a year over T-bills, consistent with the dollar tending to firm when US growth outpaces the rest of the world. Low regime confidence argues against leaning on it alone. I gave it 25% as a counterweight to the equilibrium and historical figures, not as the anchor. Sensitivities are negative to growth, rates, inflation and especially the dollar. With inflation sticky and policy restrictive, a fall in global yields large enough to deliver duration gains over the horizon is not the base case.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -5.73% | 6.35% | -1.47 | -1.47 | -6.7% | -4.5% | 50% |
| 3y (36m) | 2.01% | 9.33% | -0.21 | -0.29 | -7.9% | -4.8% | 58% |
| 5y (60m) | -4.22% | 10.83% | -0.70 | -0.86 | -26.7% | -7.0% | 48% |
| 10y (120m) | -1.74% | 8.97% | -0.42 | -0.53 | -32.2% | -7.0% | 53% |
| since_1990 (441m) | 3.72% | 8.60% | 0.15 | 0.22 | -32.2% | -7.0% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.92 | commodities | +0.01 |
| ig_corporates | +0.82 | cash | +0.10 |
| usd_em_debt | +0.75 | us_small_cap | +0.39 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.0704 | +0.449 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The primary lens is local long yields. The basket of German, Japanese, UK, French and Canadian 10-year yields averages 3.64%. That is high against the index's own post-2014 history (the yield_level signal is +0.45), but still roughly 40bp below the 4.03% US T-bill. Key consideration 2 applies directly: the historical figure of +1.29% excess since 1990 was earned during a three-decade fall in yields, including a decade of zero and negative yields in Japan and the euro area, which cannot repeat from here. I gave historical_erp zero weight. The yield building block is the anchor (60%). It translates the local yield directly into return and assumes no FX drift, which is my explicit dollar assumption: spot exchange rates flat over three years. I do not assume uncovered interest parity, which would imply foreign currencies appreciating by the roughly 40bp yield gap, nor a dollar trend in either direction. Key consideration 1: this is a currency position wearing a bond label. Most of the 8.45% volatility is FX, so the realised return will be dominated by the dollar's path, not by this yield anchor. The estimate is the unhedged expectation. Hedged-index evidence, with its very different carry and roughly 3-4% volatility, was not used (consideration 4).

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0296 | -0.267 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0334 | -0.428 | price against its 10-month moving average |
| mean_reversion | +0.0722 | -0.106 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0296 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is near flat (+0.03), but its parts disagree. The one bullish input is valuation: local yields are elevated against their own history. Every technical signal is bearish: trend -0.43, 12-1 momentum -0.27 and relative momentum -0.78, the last near the bottom of the 18 assets. The 1-, 5- and 10-year trailing returns are all negative. This pattern fits a strong-dollar phase still in progress, not a cheap bond about to rally. Macro alignments are essentially zero. Taken together, the signals argue against the higher equilibrium and historical candidates and support the yield-anchored estimate, shaded slightly lower by the regime candidate. They do not justify going below the yield anchor by more than the regime weight provides.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0007 | -0.059 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0629 | -0.003 | correlation with the growth score (-0.06) times its level today (+0.05) |
| inflation_alignment | +0.2008 | -0.054 | correlation with the inflation score (+0.20) times its level today (-0.27) |
| monetary_policy_alignment | -0.0014 | +0.000 | correlation with the monetary_policy score (-0.00) times its level today (-0.22) |
| financial_conditions_alignment | +0.1530 | +0.054 | correlation with the financial_conditions score (+0.15) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.45%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.32% | 0.30 | — | +1.29% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 3.55% | 0.25 | 25% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.46%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 5.11% | 0.40 | 15% | Equilibrium excess return +1.08% at a 0.1% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.00% | 0.48 | 60% | 3.64% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.51% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `regime_adjusted` 25%, `bl_equilibrium` 15%. Final estimate 4.05%, inside the hard [3.55, 5.32] range Exhibit 4 requires.

> I set 4.05% through a custom blend: yield_building_block 60%, regime_adjusted 25%, bl_equilibrium 15%, historical_erp 0%. Dispersion is tight (1.77pp), so the choice moves the number only modestly, but the reasons are specific. (1) Starting yield is the best single predictor for a bond basket at a horizon near its duration, so it anchors the estimate. (2) historical_erp is structurally inapplicable under key consideration 2, because the post-1990 carry and yield decline cannot recur from today's lower ex-US starting point. I excluded it rather than let its 30% confidence pull the auto-blend up. (3) bl_equilibrium is kept at only 15%. Its +1.08% premium rests on a 0.08% ETF-size weight and on the covariance of currency exposure with an equity-heavy ETF market portfolio, which is a thin basis for a return view. (4) regime_adjusted adds the empirical tendency for this unhedged index to lag after expansion months, plausibly a dollar effect, weighted modestly because regime confidence is low. The result sits about 46bp below the auto-blend (4.51%) and essentially at the 4.03% T-bill. That implies an ex-ante Sharpe of about 0.00 at 8.45% volatility, the weakest risk-adjusted profile in the universe (consideration 3, previously about 0.05 on the blend). Portfolio construction should treat any allocation as a currency-diversification decision, not a source of return. The currency leg overlaps intl_corporates (consideration 5), so holding both adds less diversification than two line items suggest. The key risk is the dollar: a 10% dollar decline over the horizon would add about 3pp a year, and a renewed rally would subtract a similar amount. Governing policy is config/ips.yaml, reported as ratified for this run. Confidence is low.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.55% | the most pessimistic available candidate is `regime_adjusted` at 3.55%, -0.50pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.46%); credibility weight 0.72, plus 4.03% T-bill. |
| **base** | 4.05% | The judge's estimate, 4.05%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.32% | the most optimistic available candidate is `historical_erp` at 5.32%, +1.27pp against the judged estimate. +1.29% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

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
- `BWX` (etf): 2007-11-30 to 2026-09-30, 227 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
