# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.62%** over 3 years, nominal, against expected volatility of 14.75%. Judge confidence **medium**, selection by **custom blend** (`implied_erp_cape` 30%, `survey_consensus` 25%, `bl_equilibrium` 20%, `regime_adjusted` 15%, `inverse_gordon` 10%). The 7 available candidates span 2.61%–12.70% (10.09pp), described as **wide** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle with stagflationary risk at only medium confidence (0.50): flat growth, above-trend inflation, restrictive real rates, and a 20-30% recession probability. Exhibit 4 says late cycle should tilt toward valuation and regime-adjusted methods. US Large Cap is now a technology-heavy, long-duration sleeve (consideration 3), and it is the asset most exposed to restrictive real rates holding multiples down. The regime_adjusted candidate (12.16%) helps less than its label suggests. Its conditional premium (+7.74%) sits only slightly below the unconditional one, it is drawn from a 1990-2026 sample of unusually strong equity returns, and its credibility weight (0.69) rests on a regime call that is itself only medium-confidence. I keep it at 15% as the regime-conditioned voice. I give zero weight to historical_erp (12.70%), because it is the backward-looking method least suited to a late-cycle environment at extreme valuations.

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
| cape | +40.2683 | -0.772 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> Valuations are stretched. CAPE is 40.3 against a post-1990 median of 26.4, and the CAPE signal is the most bearish reading in the panel (-0.77), so I tilt toward the valuation methods. implied_erp_cape (6.06%) gets the largest weight. It is a clean earnings-yield anchor and makes no assumption about how fast valuations revert. inverse_gordon (2.61%) understates the return for two reasons, so it gets only 10%. First, consideration 4: its net buyback yield is 0.00% because WRDS payout data were unavailable. Net buybacks have run about 1-3% a year, so the true figure is likely 1-3pp higher, and that is the bias decision 23 was meant to remove. Second, the -4.14% valuation-drift term assumes reversion to 26.4 at a steady pace, but valuation mean reversion is slow and a 3-year horizon is short for it to play out. I did not adjust its number. I down-weighted it and kept it only as a directional reminder of downside if multiples compress. Concentration (consideration 2) adds to the case for caution: with the top ten names near a third of the index, the index return depends on a few richly valued growth franchises.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1197 | +0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.237 | price against its 10-month moving average |
| mean_reversion | +0.5348 | -0.413 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1197 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.30 and agrees with the valuation methods rather than the historical ones. The CAPE signal (-0.77), mean reversion after a strong 3-year run (-0.41; the trailing 3-year return is 18.5% at a Sharpe of 1.14) and a price below its 10-month average (trend -0.24) all point to below-history returns. Relative momentum is still positive (+0.44), so US large caps lead the other asset classes, and 12-1 momentum is flat. That argues against going all the way to the low end of the range. The macro alignments are near zero, so they neither confirm nor contradict. On the dollar (consideration 5): with about 40% of revenue earned abroad, a strong dollar is an earnings headwind, but the index has tended to hold up on safe-haven dollar rallies. I did not read the dollar's return sign as an earnings signal, and it does not shift the estimate. The signals support pulling the estimate below the 8.37% auto-blend, not a move to the floor.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0010 | +0.044 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0615 | -0.004 | correlation with the growth score (-0.06) times its level today (+0.07) |
| inflation_alignment | +0.1145 | -0.038 | correlation with the inflation score (+0.11) times its level today (-0.33) |
| monetary_policy_alignment | +0.0703 | -0.020 | correlation with the monetary_policy score (+0.07) times its level today (-0.29) |
| financial_conditions_alignment | +0.3330 | +0.024 | correlation with the financial_conditions score (+0.33) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.75%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.70% | 0.50 | — | +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 12.16% | 0.40 | 15% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +7.74% a year (all months +8.38%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 8.45% | 0.40 | 20% | Equilibrium excess return +4.23% at a 49.3% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 2.61% | 0.42 | 10% | 1.07% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (Shiller dividend yield; no buyback yield (no WRDS equity valuation); CAPE 40.3 reverting to 26.4 over 10y). |
| `implied_erp_cape` | 6.06% | 0.50 | 30% | 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back. |
| `survey_consensus` | 8.09% | 0.50 | 25% | SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.37% | 0.46 | — | Confidence-weighted average of 6 methods: historical_erp 18%, regime_adjusted 15%, bl_equilibrium 15%, inverse_gordon 15%, implied_erp_cape 18%, survey_consensus 18%. |

## 10. The judgment

Selection: **custom blend** — `implied_erp_cape` 30%, `survey_consensus` 25%, `bl_equilibrium` 20%, `regime_adjusted` 15%, `inverse_gordon` 10%. Final estimate 7.62%, inside the hard [2.61, 12.70] range Exhibit 4 requires.

> The final estimate is 7.62%, a custom blend: implied_erp_cape 30%, survey_consensus 25%, bl_equilibrium 20%, regime_adjusted 15%, inverse_gordon 10%, historical_erp 0%. Wide dispersion (10.1pp) reflects a real split between backward-looking premia (12-13%) and valuation anchors (2.6-6%), so I took a view rather than averaging by stated confidence. Survey (8.09%, the SPF 10-year median plus variance add-back) and Black-Litterman equilibrium (8.45%) are forward-looking and not tied to the hindsight in the post-1990 sample, so together they carry 45% as the centre of gravity. The valuation tilt brings the result 0.75pp below the auto-blend. That is deliberate but restrained. Mean reversion is slow over 3 years, the Gordon figure is biased low by missing buybacks, and relative momentum is still positive. The implied excess return is about 3.4pp over a 4.22% T-bill, a Sharpe of roughly 0.23 at 14.75% volatility. That is modest but consistent with CAPE above 40. Because the S&P 500 is 60% of the IPS benchmark (consideration 1), this estimate moves every tracking-error figure downstream, which is another reason to stay near the centre of the credible forward-looking methods rather than at an extreme. The estimate lies within [2.61, 12.70]. It is governed by config/ips.yaml, which is ratified as of this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.61% | the most pessimistic available candidate is `inverse_gordon` at 2.61%, -5.01pp against the judged estimate. 1.07% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (Shiller dividend yield; no buyback yield (no WRDS equity valuation); CAPE 40.3 reverting to 26.4 over 10y). |
| **base** | 7.62% | The judge's estimate, 7.62%, by custom blend across 7 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.70% | the most optimistic available candidate is `historical_erp` at 12.70%, +5.08pp against the judged estimate. +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
