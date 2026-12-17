# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.04%** over 3 years, nominal, against expected volatility of 17.92%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 70%, `regime_adjusted` 30%). The 4 available candidates span 5.54%–8.75% (3.21pp), described as **moderate** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 classifies the environment as late-cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40). Exhibit 4 says late-cycle should tilt toward regime-adjusted and valuation methods. For gold, no valuation method exists, so the tilt goes to the regime and equilibrium candidates. One caveat on regime_adjusted: its forward-return sample is built on months labelled 'expansion', not 'late_cycle'. It is therefore a partial match to today's regime, which is why it gets a minority weight rather than the lead. Its raw forward excess return after those months is only +1.48% a year, but credibility shrinkage toward the unconditional +6.64% lifts the candidate to 7.20%. That shrinkage imports the same price-trend history I discount in historical_erp, so the candidate overstates the regime-conditional view. For gold specifically, the regime cuts both ways. A restrictive monetary-policy score (-0.32) means a high real opportunity cost of holding a zero-coupon asset, which is the main headwind. Against that, the 25-35% recession probability and stagflation risk are the conditions under which gold historically earns its hedge value. Net, the regime does not justify an estimate toward the top of the range.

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

> Gold has no cash flow, so inverse_gordon and implied_erp_cape are structurally inapplicable; the pipeline correctly marks them unavailable, and I treat that as a feature, not a data gap. survey_consensus and yield_building_block also do not apply. Gold's valuation lens is real yields (DFII10), inflation expectations (T5YIFR) and the dollar. None of these yields a candidate here, so the lens is applied qualitatively. A restrictive policy stance implies an elevated real 10-year yield, the strongest single driver and a headwind. The inflation score is mildly negative (-0.17), so there is no inflation impulse to offset it. Gold's long-run real return is close to zero, less a small storage carry. With a 4.28% T-bill and inflation expectations in the low-2% range, a zero-real-return gold would compound at roughly 2.5-3% nominal, or about 4-4.5% arithmetic after adding back half of a 17.9% variance. That sits below the 5.54% floor of the candidate range. A valuation-consistent estimate therefore belongs at the bottom of the admissible range, not in the middle. Central-bank buying is price-insensitive demand that the pre-2010 history does not contain, and it argues against assuming a fully zero real return. It is the reason I do not pin the estimate at the floor.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0524 | -0.455 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.1614 | -0.840 | price against its 10-month moving average |
| mean_reversion | +0.6295 | -0.435 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0524 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are clearly bearish (composite -0.43) and are driven almost entirely by price: trend -0.84, relative momentum -0.89, 12-1 momentum -0.46, and mean reversion -0.43 after a strong 36-month run (3y +20.7%, then 1y -14.4% with a -31% drawdown). The macro alignment signals are all near zero, so the macro data neither confirms nor contradicts a direction. Regime fit (-0.20) agrees with the low forward excess return after past 'expansion' months. The signals confirm the downward lean of the estimate toward bl_equilibrium. I do not chase them below the range floor, which the contract forbids in any case. Momentum signals also decay well inside a 3-year horizon.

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
| `regime_adjusted` | 7.20% | 0.40 | 30% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +1.48% a year (all months +6.64%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.54% | 0.40 | 70% | Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 7.28% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 70%, `regime_adjusted` 30%. Final estimate 6.04%, inside the hard [5.54, 8.75] range Exhibit 4 requires.

> I set gold at 6.04%: 70% bl_equilibrium (5.54%) and 30% regime_adjusted (7.20%). historical_erp (8.75%) gets zero weight. Since 1990 it measures a price trend, including the 2000s bull market and the 2020s run-up, not a premium. An 8.75% arithmetic estimate would imply a sustained real return of roughly 4% compound, a regime-change claim the IPS-governed CMA should not make for an asset with no yield. The DCF candidates (inverse_gordon, implied_erp_cape) are discarded as structurally inapplicable, and the bond builders and survey do not cover gold. I reject the auto-blend (7.28%) because it gives 38% to the trend-based historical method purely on its self-stated confidence. bl_equilibrium leads because its small implied premium (+1.26% over T-bills) is closest to the near-zero real-return prior. Even so, the estimate sits in the lower third of the admissible range, because the whole range lies above what a zero-real-return view implies. The 30% regime_adjusted weight reflects two things: stagflation and recession-hedge value in a late-cycle setting, and structural central-bank demand. Diversification, not return, is gold's role in the portfolio: its correlation with US large cap is about -0.02. Risk-based portfolio-construction methods will give gold weight that this modest return does not justify, and that disagreement is expected and appropriate. Confidence is low: the three candidates are weak for a non-cash-flow asset, regime evidence is a partial match, and the 1y realised volatility (27.9%) is well above the 17.9% matrix figure. Governing IPS (config/ips.yaml) status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.54% | the most pessimistic available candidate is `bl_equilibrium` at 5.54%, -0.50pp against the judged estimate. Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 6.04% | The judge's estimate, 6.04%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.75% | the most optimistic available candidate is `historical_erp` at 8.75%, +2.71pp against the judged estimate. +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
