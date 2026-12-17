# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.87%** over 3 years, nominal, against expected volatility of 17.92%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 80%, `regime_adjusted` 20%). The 4 available candidates span 5.54%–8.75% (3.21pp), described as **moderate** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at low confidence (0.40), with restrictive real rates and monetary policy at -0.32. For a zero-coupon real asset, a restrictive real 10-year yield (DFII10) is the main headwind: it raises the opportunity cost of holding gold. That argues against carrying forward the 1990-2026 price trend. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods, but no valuation method exists for gold. I therefore lean on the equilibrium anchor. I keep only a minority weight on regime_adjusted because its conditioning set is labelled 'expansion' (155 months), not late-cycle. That mismatch with today's stage-1 label is either stale or mislabelled, and the candidate deserves less weight than its 0.40 confidence implies. Even so, its forward-looking regime excess (+1.48%) is far lower than the unconditional +6.64%, which points the same way as BL. A 25-40% recession probability is a modest upside tail for gold through falling real yields and safe-haven demand. That tail is better expressed in the bull scenario than by lifting the base case.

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

> Gold has no dividend, earnings or coupon. inverse_gordon, implied_erp_cape and yield_building_block are therefore structurally inapplicable and were already excluded. survey_consensus has no gold series. Gold's lens is real yields, inflation expectations and the dollar. Restrictive real yields make the current carry cost of holding gold high, and the inflation dimension score (-0.17) gives no inflation-hedge tailwind. A long-run real return near zero, plus about 2.5% expected inflation and the roughly 1.6pp variance add-back at 17.9% volatility, implies an arithmetic nominal return of about 4-4.5%. That is below the candidate floor of 5.54%, so the constraint binds and the estimate should sit near the bottom of the range. Price-insensitive central-bank buying supports the market in ways the pre-2010 history does not contain. It is a reason not to go to zero real, but it does not justify the 4.5% real excess embedded in historical_erp. I gave historical_erp zero weight: for gold it measures a 1990-2026 price trend, not a premium, and that window includes the 2000s bull market and the 2020s run.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0524 | -0.455 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.1614 | -0.840 | price against its 10-month moving average |
| mean_reversion | +0.6295 | -0.435 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0524 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.43. The bearish reading is entirely technical: trend -0.84, relative momentum -0.89 (near the bottom of the 18 assets), 12-1 momentum -0.46, and mean reversion -0.43 after a strong 3-year run (+20.7% annualised) followed by a -14.4% year with a -31% drawdown. The macro alignment signals are essentially zero, since gold's measured link to the dimension scores is weak. regime_fit (-0.20) is negative, but it too conditions on expansion months. The signals confirm leaning to the low end of the range rather than hedging against it. They argue against the auto-blend's 38% weight on historical_erp.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0051 | -0.199 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1521 | -0.011 | correlation with the growth score (-0.15) times its level today (+0.07) |
| inflation_alignment | +0.0720 | -0.013 | correlation with the inflation score (+0.07) times its level today (-0.17) |
| monetary_policy_alignment | +0.0364 | -0.012 | correlation with the monetary_policy score (+0.04) times its level today (-0.32) |
| financial_conditions_alignment | +0.0379 | -0.001 | correlation with the financial_conditions score (+0.04) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (17.92%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.75% | 0.50 | — | +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 7.20% | 0.40 | 20% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +1.48% a year (all months +6.64%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.54% | 0.40 | 80% | Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 7.28% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 80%, `regime_adjusted` 20%. Final estimate 5.87%, inside the hard [5.54, 8.75] range Exhibit 4 requires.

> Custom blend: 80% bl_equilibrium (5.54%) and 20% regime_adjusted (7.20%), giving 5.87%, inside [5.54, 8.75] and 1.4pp below the auto-blend of 7.28%. Reasons, against the asset's Key considerations: (1) The DCF candidates are inapplicable and absent. historical_erp is discarded because, for an asset without cash flow, it extrapolates a price trend. (2) Restrictive real yields are the dominant driver and currently a headwind. (3) Central-bank demand is a support, which keeps me from wanting to go below the range floor even if the constraint allowed it. (4) Gold's role in the portfolio is diversification (correlation of about -0.02 with US large cap), not return. Risk-based PC methods will give it weight that this modest return estimate does not justify, and that disagreement is expected and appropriate. (5) Long-run real return is near zero after a small storage drag. Even 5.87% implies roughly 1.5-2% compound real return, already generous, which is why I sit near the floor. BL is the most defensible anchor: a CAPM equilibrium premium for a low-beta diversifier, with weights as of 2026-12-17. It still rests on ETF AUM as a proxy for asset-class size. Confidence is low given only three weak candidates, a low-confidence regime call, and the regime_adjusted labelling mismatch. Governing IPS (config/ips.yaml) status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.54% | the most pessimistic available candidate is `bl_equilibrium` at 5.54%, -0.33pp against the judged estimate. Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 5.87% | The judge's estimate, 5.87%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.75% | the most optimistic available candidate is `historical_erp` at 8.75%, +2.88pp against the judged estimate. +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- **The governing IPS (v0.3) is ratified.**
