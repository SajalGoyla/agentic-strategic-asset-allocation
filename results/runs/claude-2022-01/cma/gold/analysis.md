# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.92%** over 3 years, nominal, against expected volatility of 17.90%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 50%, `bl_equilibrium` 40%, `regime_adjusted` 10%). The 4 available candidates span 1.24%–6.13% (4.89pp), described as **moderate** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late-cycle, with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). For gold the decisive late-cycle variable is the path of real rates, not growth. In January 2022 the 10-year TIPS yield (DFII10) was still deeply negative, near -0.6%, but the market was pricing a hiking cycle. A move from negative toward zero or positive real yields raises the opportunity cost of a zero-coupon asset (Key consideration 2), and a hawkish Fed usually supports the dollar, gold's other '--' exposure. The regime_adjusted candidate (6.13%) averages the 3 years after 88 past late-cycle months. Those months sit mostly in a 1990-2021 sample dominated by the 2001-2011 gold bull and the post-2008 collapse in real yields, which is not the setup ahead of a tightening cycle that starts from negative real yields. Its credibility weight is only 0.59, and the gap between its conditional premium (+6.17%) and the unconditional one (+5.60%) is small, so the regime signal adds little. I cut it to 10%, below its auto-blend share of 31%.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.15% | 14.88% | -0.22 | -0.31 | -10.3% | -7.1% | 42% |
| 3y (36m) | 12.13% | 14.90% | 0.79 | 1.47 | -13.7% | -7.1% | 50% |
| 5y (60m) | 9.30% | 12.79% | 0.68 | 1.25 | -13.7% | -7.1% | 50% |
| 10y (120m) | 1.18% | 15.15% | 0.11 | 0.18 | -41.0% | -11.1% | 45% |
| since_1990 (384m) | 4.45% | 18.11% | 0.19 | 0.28 | -43.6% | -17.9% | 49% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.61 | us_small_cap | -0.01 |
| intl_corporates | +0.42 | us_value | +0.03 |
| ig_corporates | +0.42 | us_large_cap | +0.08 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Gold has no cash flow, so inverse_gordon and implied_erp_cape are structurally inapplicable and correctly unavailable. survey_consensus and yield_building_block also do not apply (Key consideration 1). The lens is therefore real yields, inflation expectations and the dollar. On real yields, the starting level is very negative, which has already been capitalised into the 2019-2020 rally (3-year return +12.1%), and the direction of travel is up: a headwind. On inflation expectations, the 5y5y forward (T5YIFR) is anchored at roughly 2.0-2.3% despite 7% realised CPI, so markets expect inflation to normalise. That limits the inflation-hedge tailwind to roughly the expected-inflation pass-through. On the dollar, tightening supports the broad dollar, another mild headwind. Central-bank buying is a structural, price-insensitive support absent from the pre-2010 history (Key consideration 3), and it argues against going all the way to the 1.24% floor. Long-run real return is near zero after storage carry (Key consideration 5). With about 2.2% expected inflation and about 1.6pp of variance add-back at 17.9% volatility, a zero-real compound path is near 3.8% arithmetic. My 2.92% implies a modestly negative real compound return over 3 years, which I attribute to the rising-real-yield headwind rather than to a structural claim.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0652 | -0.518 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0224 | -0.114 | price against its 10-month moving average |
| mean_reversion | +0.3775 | -0.135 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0652 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are bearish (composite -0.22). The technical block drives this: 12-1 momentum is -0.52, relative momentum ranks gold near the bottom of the 18 assets at -0.67, price sits below its 10-month average at -0.11, and mean reversion against the strong 36-month run is -0.14. Macro alignment scores are essentially zero, because gold's measured correlation with the stage-1 dimension scores is weak, so the macro signals neither confirm nor contradict. The technical weakness agrees with the real-yield headwind and supports leaning below the auto-blend (3.66%) rather than toward the regime candidate. I do not cut to the 1.24% floor: momentum signals decay over a 3-year horizon, and I have no sourced flow or positioning view to add (no runtime web search, decision 26).

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0013 | +0.052 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0965 | +0.001 | correlation with the growth score (-0.10) times its level today (-0.01) |
| inflation_alignment | +0.0019 | -0.000 | correlation with the inflation score (+0.00) times its level today (-0.19) |
| monetary_policy_alignment | -0.0801 | -0.002 | correlation with the monetary_policy score (-0.08) times its level today (+0.02) |
| financial_conditions_alignment | -0.1237 | -0.009 | correlation with the financial_conditions score (-0.12) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (17.90%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.62% | 0.50 | 50% | +3.43% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.13% | 0.40 | 10% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.16% a year (all months +5.60%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.24% | 0.40 | 40% | Equilibrium excess return +1.04% at a 5.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 3.66% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 50%, `bl_equilibrium` 40%, `regime_adjusted` 10%. Final estimate 2.92%, inside the hard [1.24, 6.13] range Exhibit 4 requires.

> Custom blend of historical_erp 50%, bl_equilibrium 40% and regime_adjusted 10%, giving 2.92% nominal arithmetic, inside the [1.24, 6.13] range and below the 3.66% auto-blend.

Discarded as structurally inapplicable: inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block, since gold has no dividend, earnings or coupon.

The historical_erp candidate (3.62%) measures a 1990-2021 price trend, not a premium (Key consideration 1). It is still the closest of the three to gold's long-run near-zero real return plus inflation and variance add-back, so it carries half the weight.

The bl_equilibrium candidate (1.24%) is a CAPM equilibrium. Gold's roughly zero correlation with US large cap (-0.02) gives it a small implied premium by construction. That is a statement about gold's diversification value, not a forecast of its price. I weight it at 40% because it anchors the near-zero real-carry view and fits the rising-real-yield, firmer-dollar backdrop of a 2022 tightening cycle.

The regime_adjusted candidate (6.13%) is cut to 10%. It implies a sustained real return of about 4% a year, which Key consideration 5 says would be a claim about a regime change. Its late-cycle sample is dominated by a falling-real-yield era that the coming hikes are unlikely to repeat.

Key consideration 4 bears on use downstream: gold's portfolio role is diversification, so risk-based PC methods will allocate to it even though this modest return estimate would not justify much weight in return-based optimisers. That disagreement is expected and should not be resolved by inflating this CMA.

Confidence is low. The applicable candidates are all weak for a no-cash-flow asset, and gold's 17.9% volatility swamps a 3-year mean estimate.

Governing policy is config/ips.yaml, recorded as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.24% | the most pessimistic available candidate is `bl_equilibrium` at 1.24%, -1.68pp against the judged estimate. Equilibrium excess return +1.04% at a 5.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 2.92% | The judge's estimate, 2.92%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.13% | the most optimistic available candidate is `regime_adjusted` at 6.13%, +3.21pp against the judged estimate. After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.16% a year (all months +5.60%); credibility weight 0.59, plus 0.19% T-bill. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **There is no cash flow, so every discounted-cash-flow method is inapplicable.** No dividend, no earnings, no coupon. The inverse-Gordon and implied-ERP candidates cannot speak to this asset at all, and a historical-ERP method is measuring a price trend rather than a premium. Build the estimate from real rates, inflation expectations and the dollar, and say which candidates you discarded as structurally inapplicable.
2. **The real 10-year yield is the strongest single driver.** Gold is a zero-coupon real asset, so its price moves against the real opportunity cost of holding it. `DFII10` is in the `cma_series` for exactly that reason.
3. **Central banks have become a large, price-insensitive buyer.** Official-sector demand responds to reserve policy rather than to price, which supports the market in ways the pre-2010 history does not contain.
4. **Its portfolio role is the diversification, not the return.** Correlation with US large cap is roughly zero on our matrix (-0.02), which is why risk-based PC methods give it weight that return-based methods will not justify. Expect that disagreement and address it.
5. **Long-run real return is close to zero, and storage is a small negative carry.** Gold preserves purchasing power over very long periods rather than compounding it. A CMA that implies a sustained real return materially above zero is making a claim about a regime change, not about an asset with a yield.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `worldbank:Gold` (monthly_average_price): 1980-01-31 to 1986-04-30, 76 months
- `crsp:CEF(69251)` (bullion_fund): 1986-05-31 to 2000-08-31, 172 months
- `GC=F` (futures): 2000-09-30 to 2004-11-30, 51 months
- `GLD` (etf): 2004-12-31 to 2021-12-31, 205 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
