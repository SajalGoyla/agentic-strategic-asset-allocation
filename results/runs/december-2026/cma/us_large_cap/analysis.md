# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.54%** over 3 years, nominal, against expected volatility of 14.75%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 20%, `implied_erp_cape` 25%, `survey_consensus` 20%, `bl_equilibrium` 20%, `historical_erp` 10%, `regime_adjusted` 5%). The 7 available candidates span 3.89%–13.09% (9.20pp), described as **wide** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy (monetary_policy -0.32) and stagflationary risk, at only medium confidence (0.40) and a 25-35% recession probability. Exhibit 4 tilts late-cycle toward valuation methods, and that is what I did. Exhibit 4 also tilts late-cycle toward regime-adjusted, but I did not follow that here. The regime_adjusted candidate (13.09%) conditions on the 155 past months labelled 'expansion', not late-cycle, so it answers a question about a different regime. It also inherits the hindsight-free but strong post-1990 equity run. I cut it to 5%, well below the blend's 14%, because its input does not match today's classification. Historical ERP (12.76%) is a full-sample average that takes no view of the cycle, so I kept it only as a 10% anchor. This sleeve behaves like a long-duration asset because of its technology and AI weighting. Restrictive policy with sticky inflation is the setting in which rising real yields compress its multiple, which argues against the two backward-looking candidates.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 8.40% | 13.89% | 0.38 | 0.79 | -5.8% | -4.9% | 50% |
| 3y (36m) | 18.53% | 11.83% | 1.14 | 2.20 | -7.6% | -5.6% | 67% |
| 5y (60m) | 11.46% | 15.55% | 0.53 | 0.83 | -23.9% | -9.2% | 62% |
| 10y (120m) | 14.56% | 15.36% | 0.81 | 1.27 | -23.9% | -12.5% | 69% |
| since_1990 (443m) | 10.62% | 14.67% | 0.58 | 0.86 | -50.8% | -16.5% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_growth | +0.94 | cash | -0.02 |
| us_value | +0.91 | short_treasuries | +0.10 |
| us_small_cap | +0.86 | gold | +0.16 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| cape | +40.2669 | -0.767 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> CAPE is 40.3, against a post-1990 median of 26.4. The valuation signal is -0.77, the most bearish in the table. The two valuation methods disagree with the historical ones by 6-9pp, and that gap is the main decision for this asset. It is information about the environment, not noise. Inverse Gordon (3.89%) is low because of its -4.14% valuation-change term, not because of its yield. Its income side correctly uses net payout: 0.99% dividends plus 1.36% net buybacks, which is consideration 4. A dividend-only build would understate return by more than a point, and this one does not. That valuation term assumes reversion to 26.4 over 10 years. Mean reversion is real but slow, and a 3-year horizon is short for it, so I did not give Gordon full credit; it gets 20%, roughly its blend weight. The CAPE earnings-yield method (6.06%) carries no reversion assumption and is the cleanest valuation anchor, so it gets the largest single weight (25%). Concentration also matters here. The top ten names are about a third of the index, and they carry the highest multiples. A CAPE of 40 is therefore partly a bet on a few companies sustaining their earnings growth, which adds downside skew that the historical averages do not capture.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1197 | +0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.237 | price against its 10-month moving average |
| mean_reversion | +0.5348 | -0.413 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1197 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.27. It is driven by CAPE (-0.77), mean reversion on a stretched 36-month run (-0.41, with a 3y return of 18.5%) and price below its 10-month average (-0.24). All of these confirm the valuation-led tilt below the auto-blend. Relative momentum (+0.44) is the main offset. US Large Cap still ranks well against the other 17 classes, which argues against a deep cut toward the Gordon floor. regime_fit (+0.23) is scored on expansion months, so it shares the regime mismatch noted above and I discount it. The macro alignment signals are all near zero, so they neither confirm nor contradict. Dollar sensitivity (consideration 5): the index return tends to hold up when the dollar rises on safe-haven flows, but about 40% of revenue is earned abroad. A strong-dollar stress episode would therefore hurt earnings even if the price is cushioned, so I read no extra support from the dollar.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0052 | +0.235 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0606 | -0.004 | correlation with the growth score (-0.06) times its level today (+0.07) |
| inflation_alignment | +0.1106 | -0.019 | correlation with the inflation score (+0.11) times its level today (-0.17) |
| monetary_policy_alignment | +0.0723 | -0.023 | correlation with the monetary_policy score (+0.07) times its level today (-0.32) |
| financial_conditions_alignment | +0.3396 | -0.007 | correlation with the financial_conditions score (+0.34) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.75%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.76% | 0.50 | 10% | +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.09% | 0.40 | 5% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.50% | 0.40 | 20% | Equilibrium excess return +4.22% at a 49.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 3.89% | 0.60 | 20% | 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y). |
| `implied_erp_cape` | 6.06% | 0.50 | 25% | 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back. |
| `survey_consensus` | 8.09% | 0.50 | 20% | SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.42% | 0.49 | — | Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 20%, `implied_erp_cape` 25%, `survey_consensus` 20%, `bl_equilibrium` 20%, `historical_erp` 10%, `regime_adjusted` 5%. Final estimate 7.54%, inside the hard [3.89, 13.09] range Exhibit 4 requires.

> The final estimate is 7.54%. It is a custom blend tilted toward the forward-looking anchors. CAPE earnings yield gets 25%. Inverse Gordon (with net buybacks), SPF survey and Black-Litterman equilibrium get 20% each. Historical ERP gets 10% and regime-adjusted 5%. The result is about 0.9pp below the 8.42% auto-blend and well inside the [3.89, 13.09] range. That move needs justifying, because of consideration 1: the S&P 500 is 60% of the IPS benchmark, so this number moves every tracking-error figure in the pipeline. The departure from the blend has three specific reasons. First, regime_adjusted is conditioned on expansion rather than the late-cycle call, so its input does not fit today. Second, a 1990-2026 historical premium is a weak guide at a CAPE of 40. Third, the signals lean bearish on valuation and trend. I did not go further toward Gordon or CAPE alone, for two reasons. Valuation reversion is slow relative to a 3-year horizon. And the survey (8.09%) and equilibrium (8.50%) anchors, which carry no valuation-reversion bet, both sit near 8%. The estimate implies an excess return of about 3.3% over the 4.28% T-bill, or a Sharpe of about 0.22 at 14.75% volatility. That is modest but plausible for a concentrated, long-duration equity sleeve late in the cycle. Confidence is medium. Dispersion is wide (9.2pp) and the regime call itself has only 0.40 confidence. Bull and bear scenarios should span the historical/regime estimates (around 13%) down to the Gordon floor (around 3.9%). The governing IPS is reported as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.89% | the most pessimistic available candidate is `inverse_gordon` at 3.89%, -3.65pp against the judged estimate. 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y). |
| **base** | 7.54% | The judge's estimate, 7.54%, by custom blend across 7 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.09% | the most optimistic available candidate is `regime_adjusted` at 13.09%, +5.55pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The S&P 500 is the benchmark.** Most investors compare everything against it, and it is 60% of the IPS benchmark, so an estimate here moves every tracking-error number in the pipeline.
2. **Concentration risk.** The top ten constituents have grown to roughly a third of index weight, so the index is far less diversified than its 500 names suggest and its return is increasingly a few companies' return.
3. **Technology and AI exposure.** Sector composition is heavily tilted toward technology and growth, which is why this sleeve behaves like a long-duration asset and sells off on rising real yields.
4. **Buyback yield is a real CMA component.** Net buybacks have run roughly 1-3% a year, so total shareholder yield materially exceeds the dividend yield. A Gordon-style build that uses dividends alone understates the return (decision 23 uses net payout for this reason).
5. **Dollar strength cuts multinational earnings.** Around 40% of revenue is earned abroad, so a strong dollar is a headwind to earnings even though the index's own return tends to hold up when the dollar rises on safe-haven flows. Do not read the return sign as an earnings sign.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2026-11-30, 406 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
