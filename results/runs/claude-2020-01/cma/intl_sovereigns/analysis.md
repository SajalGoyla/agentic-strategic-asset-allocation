# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.20%** over 3 years, nominal, against expected volatility of 8.01%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%). The 5 available candidates span 0.68%–4.33% (3.64pp), described as **moderate** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 call is a mature expansion that 2019 easing extended, with late-cycle risk still live. This is held at medium confidence (0.50), with recession probability put at 20-30%. For an unhedged ex-US sovereign holding, the regime matters mainly through the dollar, not through duration. Late in a US-led expansion, with the Fed still holding a positive rate gap over the ECB and BoJ, the dollar has tended to stay firm. A recession scare could cut either way: there is some local duration rally, but also a dollar safe-haven bid. The regime-adjusted candidate captures this. Excess returns in the three years after past expansion months averaged -0.74% a year, against +1.82% unconditionally, so the regime has historically been a poor one for this asset relative to cash. The regime_fit signal (-0.15) agrees. Exhibit 4's late-cycle tilt is toward valuation and regime-adjusted methods. Here the valuation method is the yield building block, so I weight that block and the regime-adjusted candidate. Black-Litterman gets a modest weight as a cross-check.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 5.58% | 5.29% | 0.66 | 1.21 | -1.6% | -1.5% | 58% |
| 3y (36m) | 4.48% | 5.36% | 0.54 | 0.87 | -8.3% | -2.8% | 61% |
| 5y (60m) | 1.38% | 6.72% | 0.08 | 0.12 | -10.1% | -5.7% | 55% |
| 10y (120m) | 1.39% | 7.30% | 0.15 | 0.21 | -15.1% | -6.8% | 56% |
| since_1990 (360m) | 5.29% | 8.22% | 0.34 | 0.52 | -16.2% | -6.8% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.84 | cash | +0.02 |
| usd_em_debt | +0.70 | long_treasuries | +0.13 |
| emerging_markets | +0.60 | us_small_cap | +0.18 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | -0.3524 | -0.688 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens is local long yields, and they sit near historic lows. The simple mean of the German, Japanese, UK, French and Canadian 10-year yields is 0.36%. Bunds and JGBs are at or below zero, and the yield_level signal is -0.69. The starting yield is the best predictor of a bond's return over a horizon near duration. That puts the local-currency return close to 0.4% before the variance add-back, which brings the candidate to 0.68%. There is one known bias in the input: it is a simple five-country mean rather than index weights. A heavier Japan weight would pull it lower, while the index's peripheral and Australian holdings would pull it somewhat higher; on balance it is a fair anchor. The decisive point is Key consideration 1: this is a currency position wearing a bond label. My base assumption is that the trade-weighted dollar is roughly flat over the three years, with currency treated as a random walk. Forward-premium evidence means I do not credit the roughly 1-1.5pp uncovered-interest-parity appreciation that the rate gap would imply. Currency therefore supplies variance but no expected return beyond a small allowance. That allowance enters through the Black-Litterman and regime-adjusted weights, which lift the estimate above the bare yield. Per Key consideration 4, all evidence here is unhedged. I have not used hedged-index returns or hedged carry, which would include a hedge pickup of roughly 1.5-2pp.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0422 | +0.046 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0167 | +0.023 | price against its 10-month moving average |
| mean_reversion | +0.1358 | -0.067 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0422 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.35 and bearish, and it confirms the low end of the candidate range rather than the high end. The bearishness comes from valuation (yield_level -0.69) and from relative momentum (-0.67, near the bottom of the 18 asset classes). The macro alignment signals are all close to zero (between -0.03 and +0.02), consistent with exchange rates rather than macro factors driving the return. Short-run trend and 12-1 momentum are marginally positive (+0.02, +0.05), reflecting the strong past year (+5.58%). That strength came from a duration rally that pushed yields further below zero, which mechanically lowers forward returns. The trailing 5-year and 10-year returns of about 1.4% are closer to what today's starting point implies than the 5.3% since 1990. I lean with the signals rather than hedging against them.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0017 | -0.147 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1212 | -0.030 | correlation with the growth score (-0.12) times its level today (+0.25) |
| inflation_alignment | +0.0465 | +0.024 | correlation with the inflation score (+0.05) times its level today (+0.52) |
| monetary_policy_alignment | -0.0195 | -0.002 | correlation with the monetary_policy score (-0.02) times its level today (+0.11) |
| financial_conditions_alignment | +0.0494 | +0.012 | correlation with the financial_conditions score (+0.05) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.01%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.33% | 0.30 | — | +2.79% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 1.60% | 0.25 | 20% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.74% a year (all months +1.82%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.36% | 0.40 | 20% | Equilibrium excess return +0.82% at a 0.1% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 0.68% | 0.48 | 60% | 0.36% starting yield - 0.00% expected credit loss + 0.32% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 2.08% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%. Final estimate 1.20%, inside the hard [0.68, 4.33] range Exhibit 4 requires.

> Final estimate: 1.20%, a custom blend of yield_building_block 60%, regime_adjusted 20% and bl_equilibrium 20%. historical_erp gets zero weight. Per Key consideration 2, its 4.33% was earned from a 1990s-2000s carry starting point that no longer exists, so it is structurally inapplicable here. The auto-blend gave it 21%, and removing it is the main reason I depart from the blend's 2.08%. The yield block is the strongest single anchor for a bond near its duration, so it carries the most weight. I do not take it alone, because the holding is unhedged. The 20% each on Black-Litterman (2.36%) and regime-adjusted (1.60%) is a deliberately modest allowance for currency and equilibrium-premium uncertainty, under a base case of a flat dollar. The 1.20% sits below the 1.54% T-bill, giving an expected excess return of about -0.34pp on 8.01% volatility, an ex-ante Sharpe near -0.04. Per Key consideration 3, that is the weakest risk-adjusted profile in the universe, and I state it plainly rather than nudge the number up to avoid a negative premium. Any role for this asset in the portfolio rests on dollar diversification, not on expected return. Per Key consideration 5, that currency leg overlaps intl_corporates, so the two together diversify less than two line items suggest. Confidence is low because exchange-rate variance dominates and no method forecasts the dollar. Governing IPS (config/ips.yaml) status: ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 0.68% | the most pessimistic available candidate is `yield_building_block` at 0.68%, -0.52pp against the judged estimate. 0.36% starting yield - 0.00% expected credit loss + 0.32% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| **base** | 1.20% | The judge's estimate, 1.20%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.33% | the most optimistic available candidate is `historical_erp` at 4.33%, +3.13pp against the judged estimate. +2.79% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `BWX` (etf): 2007-11-30 to 2019-12-31, 146 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
