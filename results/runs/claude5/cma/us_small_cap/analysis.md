# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.86%** over 3 years, nominal, against expected volatility of 19.44%. Judge confidence **medium**, selection by **custom blend** (`regime_adjusted` 30%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%, `historical_erp` 10%). The 6 available candidates span 7.46%–12.48% (5.02pp), described as **moderate** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 reads late cycle with stagflationary risk at medium confidence (0.50). Real rates are restrictive and the recession probability is 20-30%. Exhibit 4 tilts late cycle toward regime-adjusted and valuation methods, so regime_adjusted carries the largest weight (0.30). For small caps this regime is worse than for any other equity sleeve (consideration 3). Russell 2000 firms carry more floating-rate and short-maturity debt, so restrictive short rates erode interest coverage directly, not only through the discount rate. The regime-adjusted candidate captures this: forward 3-year excess returns after late-cycle months were +6.15%, against +8.04% unconditionally, a drag of about 1.9pp. Credibility is decent at 133 months. Because the asset is mostly domestic (consideration 4), it is a clean read on a flat US growth path, with no offset from foreign earnings. Flat growth and above-trend inflation are the asset's two weakest exposures (Growth ++, Inflation -). That argues against the long-run historical premium as a guide for the next three years.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 11.11% | 17.02% | 0.48 | 0.93 | -8.7% | -5.2% | 58% |
| 3y (36m) | 16.33% | 18.55% | 0.68 | 1.21 | -19.0% | -8.4% | 61% |
| 5y (60m) | 5.93% | 20.75% | 0.19 | 0.30 | -25.1% | -9.9% | 55% |
| 10y (120m) | 8.95% | 20.62% | 0.40 | 0.60 | -32.3% | -21.5% | 63% |
| since_1990 (443m) | 9.49% | 19.38% | 0.43 | 0.62 | -52.5% | -21.5% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.89 | cash | -0.05 |
| us_large_cap | +0.86 | short_treasuries | +0.05 |
| intl_developed | +0.77 | gold | +0.05 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Consideration 2 is the binding one. Roughly 40% of Russell 2000 constituents have negative trailing earnings, so index-level P/E and CAPE are unstable. The implied_erp_cape candidate uses IWM's vendor trailing earnings yield (6.14%). Vendor P/E excludes loss-makers, so this is effectively the earnings yield of the profitable subset, and it overstates what the whole index earns. I cut its weight to 0.15, below its auto-blend share once the other weights are rescaled, and read its 10.52% as an upper-leaning valuation estimate. The inverse_gordon candidate (7.46%) has the opposite flaw: it is a dividend-only yield with buybacks set to zero because WRDS was unavailable. For small caps, zero net buybacks is not a large understatement, since the segment is typically a net equity issuer through dilution and IPO inflow. I therefore treat it as a credible floor and keep a 0.20 weight. No price/book or EV/sales candidate is available, so the relative-value lens the asset file prefers cannot be scored directly. I make no claim about the size of the discount to large cap. Against corporate debt (consideration 1), the profitable-subset earnings yield plus inflation gives about 8.6% before the variance add-back. That is only a modest pickup over high-yield-type yields in a restrictive-rate world, and the whole-index figure would be lower. This does not justify leaning on the high end of the range.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1391 | +0.130 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0132 | -0.264 | price against its 10-month moving average |
| mean_reversion | +0.5067 | -0.442 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1391 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is close to neutral at +0.06, and its parts conflict. Relative momentum is strong (+0.67), and recent returns have been good: +16.3% a year over 3 years and +11.1% over 1 year. Against that, mean reversion (-0.44) flags the stretched 36-month run, and trend (-0.26) has price below its 10-month average. The macro alignment signals are all near zero, with inflation (-0.06) and monetary policy (-0.03) slightly negative, consistent with the rate-sensitivity concern. The signals give no directional reason to move off a centre-of-range estimate. They mildly confirm the decision not to extrapolate the historical premium, and the momentum strength argues against pushing toward the Gordon floor. I hedge by landing near the middle of the range.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0013 | +0.046 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0664 | -0.005 | correlation with the growth score (-0.07) times its level today (+0.07) |
| inflation_alignment | +0.1655 | -0.055 | correlation with the inflation score (+0.17) times its level today (-0.33) |
| monetary_policy_alignment | +0.0929 | -0.027 | correlation with the monetary_policy score (+0.09) times its level today (-0.29) |
| financial_conditions_alignment | +0.2689 | +0.020 | correlation with the financial_conditions score (+0.27) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.48% | 0.50 | 10% | +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 10.96% | 0.40 | 30% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +6.15% a year (all months +8.04%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 9.00% | 0.40 | 25% | Equilibrium excess return +4.78% at a 4.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 7.46% | 0.29 | 20% | 0.98% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (IWM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 10.52% | 0.35 | 15% | 6.14% real earnings yield (IWM trailing earnings yield) + 2.5% expected inflation + 1.89% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.34% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 30%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%, `historical_erp` 10%. Final estimate 9.86%, inside the hard [7.46, 12.48] range Exhibit 4 requires.

> Final estimate 9.86%, a custom blend: regime_adjusted 0.30, bl_equilibrium 0.25, inverse_gordon 0.20, implied_erp_cape 0.15, historical_erp 0.10. The result lies within [7.46, 12.48] and about 0.5pp below the 10.34% auto-blend. The main departure from the auto-blend is cutting historical_erp from 26% to 10%. Its +8.26% excess return comes from 1990-2026, a period of falling rates that flattered rate-sensitive small caps. The realised index return since 1990 was only 9.49% compound. A late-cycle, restrictive-rate starting point is a poor match for that sample. implied_erp_cape is trimmed because the vendor earnings yield excludes loss-makers (consideration 2). inverse_gordon is kept as a floor because small-cap net issuance makes zero buybacks roughly fair. bl_equilibrium gets a solid weight because it ignores return history and gives a CAPM-consistent premium for the asset's 19.4% volatility. Judged against large cap and credit (consideration 1), the estimate implies a Sharpe ratio of about 0.29 over the 4.22% T-bill. That is a modest premium for the most rate-sensitive, highest-volatility domestic equity sleeve. It also leaves no claimed edge over high-yield debt that the available valuation data cannot support. The index total-return series behind the historical figures already reflects June reconstitution turnover (consideration 5); no reconstructed series was used. No flow or positioning view is claimed, and no survey consensus exists for this asset. Confidence is medium: dispersion is moderate, no relative-value metric is available, and every valuation input is a proxy. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.46% | the most pessimistic available candidate is `inverse_gordon` at 7.46%, -2.40pp against the judged estimate. 0.98% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (IWM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| **base** | 9.86% | The judge's estimate, 9.86%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.48% | the most optimistic available candidate is `historical_erp` at 12.48%, +2.62pp against the judged estimate. +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Judge it against large cap and against corporate debt, not in isolation.** §3.3 names this explicitly for this agent. The small-cap case is almost always a relative-value case: the discount to large cap, and whether small-cap earnings yields beat high-yield debt.
2. **A large minority of the index does not earn money.** The share of Russell 2000 constituents with negative trailing earnings is commonly cited near 40%, which makes index-level P/E and CAPE unstable or meaningless. Prefer price/book, EV/sales or the earnings yield of the profitable subset, and say which you used.
3. **The most rate-sensitive equity sleeve.** Small caps carry more floating-rate and shorter-maturity debt than large caps, so a rise in short rates hits interest coverage directly rather than only through the discount rate.
4. **Mostly domestic revenue.** Less direct dollar translation exposure than large cap, which makes it a cleaner read on the US cycle and a poor hedge against a weak dollar.
5. **June reconstitution.** The annual Russell rebalance moves names in and out mechanically, so a long price history embeds turnover effects that are not a holding return. It is a reason to trust the index total-return series over any reconstructed one.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2026-11-30, 318 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
