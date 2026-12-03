# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.31%** over 3 years, nominal, against expected volatility of 17.92%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 75%, `historical_erp` 25%). The 4 available candidates span 5.51%–12.31% (6.80pp), described as **wide** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with stagflationary risk at only medium confidence (0.50). In principle this is gold's most supportive backdrop: above-trend inflation, a 20-30% recession probability and an eventual easing cycle that would pull real yields down. Exhibit 4 would tilt toward regime_adjusted here. I give it zero weight for three reasons. First, its +8.75% forward excess return comes from 133 late-cycle months concentrated in 2000-2012 and 2019-2023. Those were gold's secular bull phases, driven by falling real yields and dollar weakness, not by the regime label. Second, the measured macro alignment signals are all near zero (correlations of 0.03-0.14), so the regime classification has little demonstrated predictive grip on gold. Third, 12.31% nominal implies a sustained real return of roughly 9-10%, which Key consideration 5 says is a regime-change claim, not a forecast. The milder regime_fit signal (+0.14) is acknowledged by not dropping to the absolute floor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -14.37% | 27.94% | -0.56 | -0.75 | -31.3% | -11.7% | 42% |
| 3y (36m) | 20.73% | 20.03% | 0.83 | 1.36 | -31.3% | -11.7% | 64% |
| 5y (60m) | 14.95% | 17.92% | 0.66 | 1.10 | -31.3% | -11.7% | 57% |
| 10y (120m) | 11.51% | 15.54% | 0.62 | 1.07 | -31.3% | -11.7% | 52% |
| since_1990 (443m) | 5.73% | 18.10% | 0.25 | 0.38 | -43.6% | -17.9% | 50% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.51 | us_small_cap | +0.05 |
| intl_corporates | +0.49 | commodities | +0.08 |
| emerging_markets | +0.40 | cash | +0.13 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Gold has no cash flow. inverse_gordon, implied_erp_cape and yield_building_block are structurally inapplicable and correctly unavailable, and survey_consensus has no gold series. The lens is real yields (DFII10), inflation expectations (T5YIFR) and the dollar. Restrictive real rates, with monetary_policy at -0.29, mean a high opportunity cost of holding a zero-coupon asset (Key consideration 2), and that cost is not yet falling. After a strong 3-year run (+20.7% a year) and a sharp 1-year reversal (-14.4%, -31% drawdown), price is not cheap relative to real yields, even allowing for the structural bid from price-insensitive central-bank reserve buying (Key consideration 3). That buying is absent from pre-2010 history and is the main reason I do not push all the way to the floor. historical_erp is also mis-specified for gold. It adds the 4.22% T-bill as if gold earned it, when gold actually carries a small negative storage cost. Its 4.47% 'premium' is a 1990-2026 price trend that started from a depressed 1990s base, not a compensated risk premium. Long-run real return near zero, plus roughly 2.3-2.5% expected inflation, points to a nominal 3-4%. That is below the admissible floor of 5.51, so the estimate is pulled toward the floor.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0524 | -0.455 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.1614 | -0.840 | price against its 10-month moving average |
| mean_reversion | +0.6295 | -0.435 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0524 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals confirm a low-end estimate. The composite is -0.35, with trend at -0.84 (price below its 10-month average), relative momentum at -0.89 (near the bottom of the 18 assets), 12-1 momentum at -0.46 and mean reversion at -0.43, the last flagging that the 3-year run has room to unwind further. The macro alignment signals are essentially zero and do not offset this; only regime_fit (+0.14) is mildly positive. Technical signals mainly inform the first year of a 3-year horizon, so I use them to justify the low end rather than to go below the method range, which the contract forbids anyway.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0035 | +0.138 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.1432 | -0.010 | correlation with the growth score (-0.14) times its level today (+0.07) |
| inflation_alignment | +0.0584 | -0.020 | correlation with the inflation score (+0.06) times its level today (-0.33) |
| monetary_policy_alignment | +0.0252 | -0.007 | correlation with the monetary_policy score (+0.03) times its level today (-0.29) |
| financial_conditions_alignment | +0.0250 | +0.002 | correlation with the financial_conditions score (+0.03) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (17.92%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.69% | 0.50 | 25% | +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 12.31% | 0.40 | — | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.75% a year (all months +6.64%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.51% | 0.40 | 75% | Equilibrium excess return +1.29% at a 8.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 8.83% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 75%, `historical_erp` 25%. Final estimate 6.31%, inside the hard [5.51, 12.31] range Exhibit 4 requires.

> I chose a custom blend of 75% bl_equilibrium (5.51) and 25% historical_erp (8.69), giving 6.31%. I discarded regime_adjusted (12.31) because it depends on gold's bull-phase history and implies an implausible sustained real return. The auto-blend (8.83) was not accepted: it weights the methods by self-stated confidence with no view on their fit for an asset without a yield, and it gives regime_adjusted 31%. BL anchors the estimate because its small +1.29% implied excess return is consistent with gold's low correlation to the equity-heavy market (about -0.02 to US large cap). Gold earns its place through diversification, not return (Key consideration 4). Risk-based PC methods will weight gold for that reason, and this CMA should not be inflated to make return-based optimisers agree with them. A 25% share of historical_erp acknowledges the post-2010 structural demand from central banks and the stagflation-hedge optionality in the current regime. The resulting 6.31% still implies a real return of roughly 3.5-4%. That is above gold's long-run near-zero real return, but the hard range floor of 5.51 prevents going lower, so the estimate sits near the bottom of the admissible range. Confidence is low: all three candidates are weak proxies for an asset with no cash flow, dispersion is wide at 6.8pp, and volatility of 17.92% dwarfs the estimate. The governing IPS (config/ips.yaml) is reported as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.51% | the most pessimistic available candidate is `bl_equilibrium` at 5.51%, -0.80pp against the judged estimate. Equilibrium excess return +1.29% at a 8.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 6.31% | The judge's estimate, 6.31%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.31% | the most optimistic available candidate is `regime_adjusted` at 12.31%, +6.00pp against the judged estimate. After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.75% a year (all months +6.64%); credibility weight 0.69, plus 4.22% T-bill. |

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
- `GLD` (etf): 2004-12-31 to 2026-11-30, 264 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
