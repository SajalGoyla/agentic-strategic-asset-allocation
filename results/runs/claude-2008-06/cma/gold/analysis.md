# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.28%** over 3 years, nominal, against expected volatility of 18.33%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 70%, `regime_adjusted` 30%). The 3 available candidates span 3.21%–6.76% (3.55pp), described as **moderate** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50), with recession probability put at 55-75%. For gold the relevant channels are real rates and the dollar, not growth. Its macro sensitivity to growth is zero, and the measured alignment signals with all four dimensions are close to nil (correlations of -0.07 to +0.03). Exhibit 4 tilts toward regime-adjusted methods in recession, so the regime candidate gets real weight. It does not get majority weight, for three reasons. (1) Its +12.0% conditional excess return rests on just 14 recession-labelled months since 1990, concentrated in two episodes (1990-91 and 2001). (2) The method's own credibility weight is only 0.19. (3) The 3-year windows following 2001 overlap the start of the 2002-08 gold bull, so the figure largely captures one secular move rather than a repeatable recession effect. A recession does argue for policy easing and lower real yields, which supports gold. However, energy-driven headline inflation is already limiting further Fed cuts, which caps how far real policy rates can fall from here.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 33.43% | 19.15% | 1.45 | 3.42 | -9.9% | -6.0% | 67% |
| 3y (36m) | 28.05% | 16.28% | 1.37 | 3.23 | -9.9% | -6.0% | 61% |
| 5y (60m) | 19.13% | 15.53% | 1.02 | 1.98 | -9.9% | -9.4% | 58% |
| 10y (120m) | 10.79% | 16.72% | 0.50 | 0.80 | -28.5% | -17.9% | 55% |
| since_1990 (221m) | 4.00% | 18.61% | 0.08 | 0.12 | -43.6% | -17.9% | 48% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.45 | cash | -0.08 |
| intl_sovereigns | +0.44 | hy_corporates | +0.03 |
| commodities | +0.31 | us_growth | +0.04 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Gold has no cash flow, so it has no yield-based valuation anchor. inverse_gordon and implied_erp_cape are discarded as structurally inapplicable, and the pipeline already marks them unavailable. survey_consensus and yield_building_block also do not apply. bl_equilibrium is unavailable because not all 18 ETFs have market sizes before 2010. The relevant lens is real yields (DFII10), inflation expectations (T5YIFR) and the dollar (DTWEXBGS). By mid-2008 the price already reflects much of the supportive case: T-bills are at 1.64%, real short rates are negative and the dollar is near multi-decade lows. The 3-year trailing return of 28% a year and a strongly negative mean-reversion score (-0.81) show the price is stretched relative to those drivers rather than cheap. Key consideration 5 holds that gold's long-run real return is close to zero, with storage a small negative carry. With roughly 2.5% expected inflation and about 1.7pp of half-variance add-back at 18.3% volatility, a near-zero real geometric return maps to roughly 4% to 4.5% nominal arithmetic. The regime candidate's 6.8% would imply a sustained real return of about 2.5%, which amounts to a regime-change claim. Key consideration 3, on price-insensitive central-bank buying, is deliberately not built in. As of 2008 the official sector was still a net seller under the Central Bank Gold Agreements, and the shift to net buying lies after this as-of date.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2993 | +0.673 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0646 | +0.269 | price against its 10-month moving average |
| mean_reversion | +0.7896 | -0.813 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2993 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals disagree, and that disagreement is the reason to hedge rather than lean. Momentum (+0.67), relative momentum (+0.89, gold ranks near the top of the 18) and trend (+0.27) all point bullish over the next year. The 36-month mean-reversion signal (-0.81) says the multi-year run is stretched and prone to giving back gains over a 3-year horizon. The macro alignment signals contribute almost nothing. The +0.24 composite is driven by short-horizon technicals, which decay well inside a 3-year horizon, so they do not justify moving toward the top of the range. They do argue against sitting at the historical floor, which is part of why the regime candidate keeps a 30% weight.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.0507 | +0.030 | correlation with the growth score (-0.05) times its level today (-0.59) |
| inflation_alignment | -0.0672 | +0.006 | correlation with the inflation score (-0.07) times its level today (-0.10) |
| monetary_policy_alignment | +0.0350 | +0.010 | correlation with the monetary_policy score (+0.03) times its level today (+0.27) |
| financial_conditions_alignment | -0.0064 | +0.004 | correlation with the financial_conditions score (-0.01) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.33%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.21% | 0.31 | 70% | +1.57% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.76% | 0.40 | 30% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.00% a year (all months +3.51%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 5.22% | 0.36 | — | Confidence-weighted average of 2 methods: historical_erp 43%, regime_adjusted 57%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 70%, `regime_adjusted` 30%. Final estimate 4.28%, inside the hard [3.21, 6.76] range Exhibit 4 requires.

> The final estimate is 4.275%, a custom blend of 70% historical_erp (3.21%) and 30% regime_adjusted (6.76%). This sits within the 3.21-6.76% range and about 0.95pp below the 5.22% auto-blend. Only two candidates exist for gold. The DCF-based inverse_gordon and implied_erp_cape are structurally inapplicable because gold produces no dividends, earnings or coupons, so they were discarded. The auto-blend gives majority weight to regime_adjusted on the strength of a self-assessed confidence of 0.40. That confidence overstates how informative 14 recession months, dominated by the start of one secular bull market, really are. The historical figure measures a price trend rather than a premium. It spans the 1990s bear market and the 2000s bull, which makes it a reasonable long-run anchor consistent with near-zero real returns. The chosen 4.3% implies roughly 0% to 0.5% real geometric return plus the variance add-back. That is consistent with key consideration 5, while still crediting the recession and easing backdrop and the positive momentum. Gold's case in the portfolio is diversification, not return: correlation with US large cap is roughly zero (-0.02 on the current matrix). Risk-based portfolio-construction methods will therefore likely allocate more to gold than this modest return justifies in mean-variance terms, and that disagreement is expected and appropriate. Confidence is low: only two candidates, both backward-looking, a stretched price and high volatility. Governing policy is config/ips.yaml, which is ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.21% | the most pessimistic available candidate is `historical_erp` at 3.21%, -1.07pp against the judged estimate. +1.57% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 4.28% | The judge's estimate, 4.28%, by custom blend across 3 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.76% | the most optimistic available candidate is `regime_adjusted` at 6.76%, +2.48pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.00% a year (all months +3.51%); credibility weight 0.19, plus 1.64% T-bill. |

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
- `GLD` (etf): 2004-12-31 to 2008-05-31, 42 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
