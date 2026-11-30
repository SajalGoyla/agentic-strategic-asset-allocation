# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.61%** over 3 years, nominal, against expected volatility of 14.20%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 35%, `implied_erp_cape` 20%, `historical_erp` 15%, `regime_adjusted` 10%, `survey_consensus` 10%, `bl_equilibrium` 10%). The 7 available candidates span 5.40%–9.42% (4.02pp), described as **moderate** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls this a mature expansion at only 0.50 confidence. 2019 policy easing prolonged it, but the goods-sector soft patch and a flat curve keep late-cycle risk live, with a 20-30% recession probability. Exhibit 4 says late-cycle conditions tilt toward valuation and regime-adjusted methods, and plain expansion tilts toward the auto-blend. Given that ambiguity, I give the most weight to the valuation builds (inverse_gordon, implied_erp_cape) and keep a modest 10% on regime_adjusted. The regime_adjusted figure (9.42%) averages forward returns after every expansion month, early and late alike. Its 132-month sample does not separate a mature, 11th-year expansion from an early one, so it likely overstates what follows this point in the cycle. On a 3-year horizon, a recession arriving inside the window is a real possibility that a generic expansion premium does not price.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 31.22% | 12.90% | 2.03 | 3.83 | -6.4% | -6.4% | 83% |
| 3y (36m) | 15.08% | 12.04% | 1.10 | 1.62 | -13.5% | -8.8% | 83% |
| 5y (60m) | 11.56% | 11.95% | 0.89 | 1.40 | -13.5% | -8.8% | 75% |
| 10y (120m) | 13.44% | 12.44% | 1.04 | 1.71 | -16.2% | -8.8% | 71% |
| since_1990 (360m) | 9.81% | 14.17% | 0.54 | 0.80 | -50.8% | -16.5% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_growth | +0.98 | long_treasuries | -0.49 |
| us_value | +0.98 | intermediate_treasuries | -0.45 |
| us_small_cap | +0.89 | short_treasuries | -0.31 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| cape | +29.8369 | -0.321 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> CAPE of 29.8 is above the post-1990 anchor of 25.4, and the cape signal is bearish (-0.32). The Gordon build already charges a -1.59pp a year valuation drag from reversion over 10 years. Mean reversion is slow, and only part of it lands in a 3-year window, which is why I do not lean further toward the CAPE yield alone. Key consideration 4 matters here. The inverse_gordon candidate uses WRDS net payout: a 1.69% dividend yield plus 2.69% net buybacks, for 4.38% shareholder yield. A dividend-only build would understate income by roughly 2.7pp, so this candidate is the most structurally complete and gets the largest weight. implied_erp_cape (1/CAPE) is a cleaner, slower valuation read and gets 20%. historical_erp (9.23%) embeds a 1990-2019 sample that included a large multiple expansion. With valuations starting stretched, that back-test tailwind should not be extrapolated, so it gets only 15%. Concentration (key consideration 2) and the heavy tech/long-duration tilt (key consideration 3) mean index valuations rest on a few mega-caps priced off very low real yields. A rise in real yields would compress multiples faster than CAPE-based reversion assumes. That is another reason not to sit at the top of the range.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2536 | +0.548 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0921 | +0.405 | price against its 10-month moving average |
| mean_reversion | +0.4460 | -0.379 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2536 | +0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is near neutral (+0.06), but it splits sharply by horizon. Technicals are strongly positive: momentum +0.55, trend +0.41, relative momentum +0.78 against the other 17 classes, after a 31% trailing year. Valuation (cape -0.32) and 36-month mean reversion (-0.38) point the other way. Macro alignment signals are essentially zero, so they neither confirm nor contradict the methods. Momentum is a short-horizon signal and fades well inside 3 years, while the mean-reversion and valuation signals line up with the valuation-based candidates that carry most of my weight. I therefore treat the signals as a hedge against cutting the estimate too far toward the CAPE and survey floor, not as a reason to move toward the historical or regime figures. On key consideration 5: the dollar was firm into 2020, a headwind to the roughly 40% of earnings earned abroad. The index return has a positive dollar sensitivity, though, so I do not apply a separate earnings haircut beyond what the payout and earnings yields already reflect.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0058 | +0.272 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0311 | -0.008 | correlation with the growth score (-0.03) times its level today (+0.25) |
| inflation_alignment | +0.0010 | +0.001 | correlation with the inflation score (+0.00) times its level today (+0.52) |
| monetary_policy_alignment | +0.0365 | +0.004 | correlation with the monetary_policy score (+0.04) times its level today (+0.11) |
| financial_conditions_alignment | +0.3312 | +0.079 | correlation with the financial_conditions score (+0.33) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.20%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.23% | 0.50 | 15% | +7.69% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.42% | 0.40 | 10% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +8.26% a year (all months +7.04%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.40% | 0.40 | 10% | Equilibrium excess return +3.86% at a 40.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 7.98% | 0.60 | 35% | 1.69% dividends +2.69% net buybacks + 2.0% real growth + 2.2% inflation -1.59% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; CAPE 29.8 reverting to 25.4 over 10y). |
| `implied_erp_cape` | 6.56% | 0.50 | 20% | 3.35% real earnings yield (1/CAPE, CAPE 29.8) + 2.2% expected inflation + 1.01% variance add-back. |
| `survey_consensus` | 6.36% | 0.50 | 10% | SPF median STOCK10 5.35% a year over 10 years + 1.01% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.51% | 0.49 | — | Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 35%, `implied_erp_cape` 20%, `historical_erp` 15%, `regime_adjusted` 10%, `survey_consensus` 10%, `bl_equilibrium` 10%. Final estimate 7.61%, inside the hard [5.40, 9.42] range Exhibit 4 requires.

> Final estimate 7.61%, roughly the confidence-weighted auto-blend (7.51%) and well inside [5.40, 9.42]. Dispersion is moderate (4.02pp). The disagreement is informative: the backward-looking candidates (historical 9.23%, regime 9.42%) carry the 1990-2019 multiple expansion, while the valuation and consensus candidates (Gordon 7.98%, CAPE 6.56%, SPF survey 6.36%) start from a 29.8 CAPE and a 1.54% T-bill. I weight inverse_gordon most (35%) because it uses net payout including buybacks, as key consideration 4 requires, and because it explicitly prices partial valuation reversion. implied_erp_cape takes 20% as the second valuation anchor, and historical_erp 15% as a check against excessive pessimism given slow reversion over 3 years. regime_adjusted takes 10% because its expansion sample mixes early and late cycle. survey_consensus takes 10% because it is a 10-year SPF median with a horizon mismatch. bl_equilibrium takes 10% because its weights are ETF sizes, with SPY dominating, not true market capitalisation. That leaves its 3.86% premium a CAPM equilibrium relative to what ETF investors hold. Because the S&P 500 is 60% of the IPS benchmark (key consideration 1), I deliberately stay near the blend rather than make a large discretionary tilt: an error here propagates into every tracking-error figure downstream. The implied Sharpe is about (7.61 - 1.54) / 14.2, roughly 0.43, consistent with long-run equity norms. Governing policy is config/ips.yaml, which the run header reports as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.40% | the most pessimistic available candidate is `bl_equilibrium` at 5.40%, -2.21pp against the judged estimate. Equilibrium excess return +3.86% at a 40.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 7.61% | The judge's estimate, 7.61%, by custom blend across 7 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.42% | the most optimistic available candidate is `regime_adjusted` at 9.42%, +1.81pp against the judged estimate. After the 132 past months labelled expansion, excess returns over the next 3 years averaged +8.26% a year (all months +7.04%); credibility weight 0.69, plus 1.54% T-bill. |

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
- `SPY` (etf): 1993-02-28 to 2019-12-31, 323 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
