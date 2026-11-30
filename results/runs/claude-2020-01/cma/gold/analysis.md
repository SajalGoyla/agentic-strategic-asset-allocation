# Gold — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.38%** over 3 years, nominal, against expected volatility of 18.06%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 30%, `regime_adjusted` 40%, `bl_equilibrium` 30%). The 4 available candidates span 2.58%–4.53% (1.95pp), described as **tight** dispersion.

## 2. The asset class

**Gold** (real assets), tracked by `GLD` against LBMA Gold Price PM.

- **Macro sensitivity:** Growth (0), Rates (--), Inflation (+), Dollar (--)
- **Primary valuation lens:** no cash flow: real yields (`DFII10`), inflation expectations (`T5YIFR`) and the dollar (`DTWEXBGS`)
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion extended by 2019 easing, with live late-cycle risk, at only medium confidence (0.50). Exhibit 4 would default an expansion toward the auto-blend. Late-cycle risk argues for keeping the regime-adjusted method prominent. For gold, the post-expansion record is the relevant one: past expansion months were followed by roughly zero excess return over the next 3 years (-0.05%). Credibility shrinkage toward the unconditional +5.16% lifts that to a 3.12% candidate. The regime_fit signal (-0.17) agrees that gold has historically lagged in expansions. Gold's hedge value is concentrated in the recession tail, which sits at 20-30% here, so the estimate should not be cut much below the blend either. I therefore raise regime_adjusted to the largest weight (40%) and make it the anchor. I do not take the uncredibility-weighted ~1.5% figure, which would fall outside the range anyway.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 17.86% | 13.14% | 1.16 | 2.85 | -4.1% | -3.4% | 58% |
| 3y (36m) | 9.24% | 10.43% | 0.74 | 1.50 | -11.7% | -3.6% | 53% |
| 5y (60m) | 4.70% | 13.88% | 0.32 | 0.54 | -17.8% | -8.4% | 48% |
| 10y (120m) | 2.91% | 16.17% | 0.22 | 0.34 | -42.9% | -11.1% | 49% |
| since_1990 (360m) | 4.13% | 18.26% | 0.16 | 0.24 | -43.6% | -17.9% | 49% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.48 | us_value | -0.02 |
| short_treasuries | +0.40 | us_large_cap | +0.01 |
| usd_em_debt | +0.37 | us_small_cap | +0.01 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Gold has no cash flow, so inverse_gordon and implied_erp_cape are structurally inapplicable. They are correctly unavailable and I discard them, as Key consideration 1 requires. survey_consensus and yield_building_block also do not apply. The valuation lens is real yields, inflation expectations and the dollar, which I judge from the asset brief rather than from any candidate number. In January 2020 the 10-year TIPS yield had fallen from about 1% in late 2018 to roughly 0.1-0.2%, after the 2019 Fed cuts. That cut the opportunity cost of holding gold and largely explains the +17.9% trailing year. It also means much of the real-yield tailwind is already priced. A further leg needs real yields to go negative, which is a recession or easing scenario rather than the base case. Long-run inflation expectations near 1.7-2% and a still-firm broad dollar give no extra lift. Central-bank reserve buying is a price-insensitive support absent from pre-2010 history, so it argues against a sub-zero real estimate (Key consideration 3). Sanity check against Key consideration 5: 3.38% arithmetic, less the roughly 1.6pp variance add-back at 18% volatility, implies about 1.75% compound nominal. Net of about 1.8% inflation and a small storage carry, that is a real return of about zero. This is consistent with gold preserving rather than compounding purchasing power, and it embeds no regime-change claim.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1366 | +0.198 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0712 | +0.256 | price against its 10-month moving average |
| mean_reversion | +0.2820 | -0.049 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1366 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.05, essentially neutral, and it splits. Technicals are positive: trend +0.26, 12-1 momentum +0.20, relative momentum +0.11. These reflect the 2019 real-yield-driven rally. The macro alignment signals sit at or near zero because gold's measured correlation with the growth, inflation, policy and financial-conditions scores is close to nil. regime_fit is negative at -0.17, and mean reversion is mildly negative after a strong 3-year run. Momentum is a short-horizon effect that decays well within a 3-year horizon. It confirms that the estimate need not sit at the bottom of the range, but it does not justify weighting the trend-driven historical candidate up. No fund-flow or positioning view is claimed, because the pipeline does not source one.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0044 | -0.172 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0447 | -0.011 | correlation with the growth score (-0.04) times its level today (+0.25) |
| inflation_alignment | +0.0118 | +0.006 | correlation with the inflation score (+0.01) times its level today (+0.52) |
| monetary_policy_alignment | -0.0056 | -0.001 | correlation with the monetary_policy score (-0.01) times its level today (+0.11) |
| financial_conditions_alignment | -0.1049 | -0.025 | correlation with the financial_conditions score (-0.10) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.06%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.53% | 0.50 | 30% | +2.99% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 3.12% | 0.40 | 40% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.05% a year (all months +5.16%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.58% | 0.40 | 30% | Equilibrium excess return +1.04% at a 5.8% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 3.50% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 30%, `regime_adjusted` 40%, `bl_equilibrium` 30%. Final estimate 3.38%, inside the hard [2.58, 4.53] range Exhibit 4 requires.

> Only three candidates apply, and they span a tight 2.58-4.53% range. I use a custom blend: 40% regime_adjusted, 30% bl_equilibrium, 30% historical_erp, giving 3.38%. This is slightly below the 3.50% auto-blend. I cut historical_erp from its 38% auto-weight to 30%. For a non-yielding asset it measures a price trend, not a premium (Key consideration 1). Its 1990-2020 sample is dominated by the 2001-2011 bull market, driven by falling real yields, which a 3-year horizon starting near zero real yields cannot repeat. I raise regime_adjusted to 40% because its forward-looking construction suits a mature, late-cycle expansion. I keep bl_equilibrium at 30%. Its low implied premium follows from gold's near-zero correlation with an equity-heavy ETF market (Key consideration 4): in a CAPM equilibrium, a diversifier earns little. That is the honest return expectation, and gold's portfolio case rests on diversification. Expect risk-based PC methods to weight gold more than this return estimate supports; that disagreement is by design. The result implies about zero real compound return after the variance add-back, inflation and storage carry, matching gold's long-run behaviour. Confidence is low because none of the remaining candidates is a fundamental anchor for an asset without cash flow. The governing IPS (config/ips.yaml) is ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.58% | the most pessimistic available candidate is `bl_equilibrium` at 2.58%, -0.80pp against the judged estimate. Equilibrium excess return +1.04% at a 5.8% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 3.38% | The judge's estimate, 3.38%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.53% | the most optimistic available candidate is `historical_erp` at 4.53%, +1.15pp against the judged estimate. +2.99% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `GLD` (etf): 2004-12-31 to 2019-12-31, 181 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
