# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.93%** over 3 years, nominal, against expected volatility of 17.88%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 65%, `regime_adjusted` 35%). The 4 available candidates span 5.39%–8.90% (3.51pp), described as **moderate** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, with sticky above-trend inflation, at low confidence (0.35). That confidence is too weak to justify a strong regime tilt either way. Exhibit 4 tilts late-cycle environments toward regime-adjusted and valuation methods. Gold has no valuation candidate, so the regime-adjusted method is the only regime-aware input available. Its forward-looking construction is informative: in the 3 years after past expansion months, gold earned only +1.48% a year over T-bills, against +6.57% across all months. Gold has historically done its best work after expansions end, not during them. The candidate shrinks that weak conditional premium toward the unconditional one (credibility 0.72) to reach 6.93%, and I keep it as the secondary weight. A 20-30% recession probability is a real upside tail for gold through falling real rates and safe-haven demand, but it is a tail rather than the base case. It argues against going all the way to the floor, not for the historical figure.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 7.14% | 27.08% | 0.24 | 0.37 | -23.8% | -11.7% | 58% |
| 3y (36m) | 30.48% | 18.96% | 1.28 | 2.25 | -23.8% | -11.7% | 69% |
| 5y (60m) | 18.32% | 17.20% | 0.86 | 1.50 | -23.8% | -11.7% | 58% |
| 10y (120m) | 11.73% | 15.50% | 0.64 | 1.11 | -23.8% | -11.7% | 52% |
| since_1990 (441m) | 6.15% | 18.07% | 0.27 | 0.41 | -43.6% | -17.9% | 50% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.55 | us_small_cap | +0.02 |
| intl_corporates | +0.51 | commodities | +0.05 |
| intermediate_treasuries | +0.41 | us_growth | +0.12 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Gold has no cash flow, so inverse_gordon and implied_erp_cape are structurally inapplicable, as the asset file states (consideration 1). The skill correctly marks them unavailable, along with survey_consensus and yield_building_block, and I discard all four. The asset's real valuation lens is the 10-year real yield (DFII10), inflation expectations and the dollar. None of the computed candidates builds from these directly, and I do not have their levels in the candidate set, so I cannot re-derive a real-rate estimate. I treat that gap as a reason for modest confidence rather than inventing a number. Two anchors point to the low end of the range. First, gold's long-run real return is close to zero, net of a small storage carry (consideration 5). With T-bills at 4.03% and inflation running somewhat above trend, an estimate near the 5.39% floor already implies a positive real return of roughly 2-3%. Second, the price has run hard: 30.5% a year over three years against 6.2% since 1990, so the starting level is stretched relative to its own history. Persistent, price-insensitive central-bank buying is a structural support absent from the pre-2010 sample (consideration 3), and it is the main reason I do not put the entire weight on the floor. historical_erp (8.90%) measures a price trend over a secular gold bull rather than a premium. It would imply a sustained real return of about 6%, which is a regime-change claim I am not prepared to make, so it receives zero weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1704 | +0.210 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0629 | -0.567 | price against its 10-month moving average |
| mean_reversion | +0.8625 | -0.675 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1704 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish (-0.09), and its components agree with a below-blend estimate. Mean reversion is strongly negative (-0.68) after the extraordinary 3-year run, and the price sits below its 10-month moving average (trend -0.57). The regime-fit signal (-0.23) independently confirms that expansion months have been below average for gold. The partial offsets are positive 12-1 momentum (+0.21) and a good relative-momentum rank (+0.44). These are consistent with a strong longer-run move that has recently rolled over, not with a fresh leg higher. The four macro dimension alignments are essentially zero, which fits gold's weak link to the growth cycle. Taken together, the signals support leaning toward the equilibrium floor rather than the trend-driven historical figure.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0059 | -0.229 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1356 | -0.007 | correlation with the growth score (-0.14) times its level today (+0.05) |
| inflation_alignment | +0.0412 | -0.011 | correlation with the inflation score (+0.04) times its level today (-0.27) |
| monetary_policy_alignment | +0.0155 | -0.003 | correlation with the monetary_policy score (+0.02) times its level today (-0.22) |
| financial_conditions_alignment | +0.0275 | +0.010 | correlation with the financial_conditions score (+0.03) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (17.88%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.90% | 0.50 | — | +4.87% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 6.93% | 0.40 | 35% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +1.48% a year (all months +6.57%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 5.39% | 0.40 | 65% | Equilibrium excess return +1.36% at a 9.2% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 7.21% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 65%, `regime_adjusted` 35%. Final estimate 5.93%, inside the hard [5.39, 8.90] range Exhibit 4 requires.

> Final estimate: 5.93%, a custom blend of 65% bl_equilibrium (5.39%) and 35% regime_adjusted (6.93%). historical_erp and the auto-blend get zero weight. Of the eight candidates, four (inverse_gordon, implied_erp_cape, survey_consensus, yield_building_block) are inapplicable to a non-yielding real asset and are discarded. Of the remaining three, historical_erp extrapolates a 1990-2026 price trend that includes two major gold bull markets. It would imply a real return far above gold's near-zero long-run norm, so I exclude it rather than let its higher stated confidence (0.50) pull the auto-blend up to 7.21%. bl_equilibrium is the best fit for gold's actual role. Under CAPM, an asset that diversifies an equity-heavy portfolio (correlation with US large cap about -0.02) earns only a small equilibrium premium (+1.36%). That is exactly the tension in consideration 4: risk-based PC methods will give gold weight for diversification, while a return forecast should not pretend it compounds like equity. The caveat is that its weights are ETF AUM shares rather than true market size, which is part of why I do not use it alone. regime_adjusted adds the conditional evidence and some allowance for recession-tail and central-bank-demand upside. The binding range constraint means even the floor implies a positive real return of roughly 2-3%, above gold's long-run norm. I therefore stay near the bottom of the range and keep confidence low. The return-based allocation should be modest, and gold's place in the portfolio should rest on its diversification, not on this number. The governing IPS (config/ips.yaml) is reported as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.39% | the most pessimistic available candidate is `bl_equilibrium` at 5.39%, -0.54pp against the judged estimate. Equilibrium excess return +1.36% at a 9.2% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| **base** | 5.93% | The judge's estimate, 5.93%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.90% | the most optimistic available candidate is `historical_erp` at 8.90%, +2.97pp against the judged estimate. +4.87% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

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
- `GLD` (etf): 2004-12-31 to 2026-09-30, 262 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
