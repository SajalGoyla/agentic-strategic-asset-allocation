# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.14%** over 3 years, nominal, against expected volatility of 16.08%. Judge confidence **medium**, selection by **custom blend** (`implied_erp_cape` 50%, `bl_equilibrium` 25%, `inverse_gordon` 10%, `regime_adjusted` 10%, `historical_erp` 5%). The 6 available candidates span 5.62%–9.64% (4.02pp), described as **moderate** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 reads a mature expansion, extended by the 2019 easing, with a goods-sector soft patch, a flat curve and a 20-30% recession probability, at only medium confidence (0.50). That is closer to Exhibit 4's late-cycle branch than to a clean expansion, so I do not default to the auto-blend. Late-cycle logic favours valuation and regime-adjusted methods. I hold the regime-adjusted candidate to 10%. Its 8.27% forward excess return comes from expansion months whose following three years were dominated by the 1990s and post-2009 growth rallies. Its credibility weight of 0.69 still leaves it close to the historical figure, so it adds little independent information. US Growth is the longest-duration equity sleeve and is exposed through the discount-rate channel. The 1.54% T-bill and easing policy have supported multiples, but that support cannot repeat from here. A late-cycle shock, or any rise in real rates, would hit this sleeve first.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 35.86% | 13.16% | 2.26 | 4.55 | -6.3% | -6.3% | 83% |
| 3y (36m) | 20.19% | 13.07% | 1.36 | 2.10 | -15.8% | -8.9% | 81% |
| 5y (60m) | 14.40% | 12.83% | 1.04 | 1.70 | -15.8% | -8.9% | 68% |
| 10y (120m) | 14.99% | 13.12% | 1.09 | 1.86 | -15.8% | -8.9% | 67% |
| since_1990 (360m) | 9.93% | 16.09% | 0.50 | 0.73 | -61.9% | -17.8% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.98 | long_treasuries | -0.44 |
| us_value | +0.91 | intermediate_treasuries | -0.38 |
| us_small_cap | +0.87 | short_treasuries | -0.26 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> This is the most expensive sleeve, and both valuation lenses should read expensive. The implied-ERP/CAPE candidate (6.77%) does: a 3.28% real earnings yield is only about 1.7pp above T-bills, so the implied premium is thin. The inverse-Gordon headline of 9.23% overstates the return, because its valuation-change term is set to zero for lack of a long valuation history for this sleeve. It also books a 2.49% net buyback yield plus full GDP growth, with no reversion from a stretched multiple. It is therefore not a genuine valuation-based markdown. I cut it to 10% and do not treat it as a counterweight to the CAPE build. Black-Litterman (5.62%) is the range floor. It reflects a CAPM equilibrium at a 6.5% ETF-weight share, and that floor is what anchors the markdown. The historical ERP (9.64%) is the top of the range and embeds a 1990-2020 sample in which growth multiples re-rated upward. Mean reversion is slow over a 3-year horizon, so I do not push to the floor. Even so, the historical figure gets only 5%, in line with the paper's allocation. Concentration matters here too: the top ten names approach half the index, so effective breadth is low and the valuation risk sits in a handful of mega-cap technology firms.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2897 | +0.559 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0989 | +0.396 | price against its 10-month moving average |
| mean_reversion | +0.5825 | -0.486 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2897 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals point the other way from the valuation methods. Relative momentum is at +1.00, the top of the 18 classes, with 12-1 momentum at +0.56 and trend at +0.40. The 36-month mean-reversion signal is -0.49 after a 20% three-year annualised run. Macro alignment is essentially zero on every dimension, so the +0.36 composite comes from price action and regime fit rather than fundamentals. Momentum is a short-horizon effect, and the strong trailing returns are the same thing that stretched valuations. I hedge rather than follow the signals: they argue against pinning the estimate to the 5.62% floor, which is one reason the result sits above the CAPE candidate. They do not justify leaning on the historical or Gordon figures.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0076 | +0.310 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0021 | -0.001 | correlation with the growth score (-0.00) times its level today (+0.25) |
| inflation_alignment | +0.0079 | +0.004 | correlation with the inflation score (+0.01) times its level today (+0.52) |
| monetary_policy_alignment | +0.0167 | +0.002 | correlation with the monetary_policy score (+0.02) times its level today (+0.11) |
| financial_conditions_alignment | +0.3438 | +0.082 | correlation with the financial_conditions score (+0.34) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.08%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.64% | 0.50 | 5% | +8.10% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.42% | 0.40 | 10% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +8.27% a year (all months +7.03%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.62% | 0.40 | 25% | Equilibrium excess return +4.08% at a 6.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 9.23% | 0.42 | 10% | 1.27% dividends +2.49% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.29% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.77% | 0.35 | 50% | 3.28% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.29% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.25% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `implied_erp_cape` 50%, `bl_equilibrium` 25%, `inverse_gordon` 10%, `regime_adjusted` 10%, `historical_erp` 5%. Final estimate 7.14%, inside the hard [5.62, 9.64] range Exhibit 4 requires.

> Custom blend: implied ERP/CAPE 50%, Black-Litterman 25%, inverse Gordon 10%, regime-adjusted 10%, historical ERP 5%, giving 7.14%. That is 1.11pp below the 8.25% auto-blend and inside the [5.62, 9.64] range. Valuation methods carry 60% and the historical ERP 5%, matching the paper's Exhibit 8 weighting for this sleeve. The auto-blend's main flaw is that it gives 20% to an inverse-Gordon figure carrying no valuation markdown. Together with the historical and regime candidates, roughly 63% of its weight sits on estimates above 9%. My markdown is smaller than the paper's -2.0pp for structural reasons. As of January 2020 the candidate range is only moderate (4.02pp), and the CAPE candidate itself is just 1.48pp below the blend. A 2pp cut would put the estimate at about 6.25%, leaning almost entirely on the BL floor, which is an ETF-size proxy rather than a valuation view. The markdown should still be the largest among the equity sleeves. If US Large Cap's judged cut ends up comparable, the PC agents should read this sleeve as a concentrated, higher-duration tilt on large cap: correlation with US Large Cap is above 0.9, and holding both concentrates rather than diversifies. An estimate of 7.14% at 16.08% volatility implies a Sharpe ratio of about 0.35, below the since-1990 realised 0.50. That is consistent with the starting valuations. Confidence is medium because the regime call itself is only medium-confidence and survey data is unavailable. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.62% | the most pessimistic available candidate is `bl_equilibrium` at 5.62%, -1.52pp against the judged estimate. Equilibrium excess return +4.08% at a 6.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 7.14% | The judge's estimate, 7.14%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.64% | the most optimistic available candidate is `historical_erp` at 9.64%, +2.50pp against the judged estimate. +8.10% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most expensive sleeve, and the paper's largest markdown.** Exhibit 8 gives US Growth a -2.0% adjustment to the auto-blend, the largest in the universe, with the judge putting 60% weight on valuation methods and 5% on the historical ERP. If your markdown here is not the largest of the equity sleeves, justify why.
2. **Longest-duration equity in the universe.** The most rate-sensitive equity sleeve on the discount-rate channel, as distinct from US Small Cap's coverage-ratio channel.
3. **Extreme concentration.** The top ten names can exceed half the index, so this is a concentrated position in a handful of mega-cap technology companies, not a diversified growth exposure. Effective breadth is far below the nominal constituent count.
4. **Valuation methods can produce very low or negative estimates.** When the earnings yield sits near or below the risk-free rate, the implied-ERP and inverse-Gordon builds return an equity premium near zero. That is information, not an error, but it is also why the candidate range for this asset is the widest in the universe. Do not let one extreme candidate drag the blend without saying so.
5. **It overlaps US Large Cap almost completely.** The two correlate above 0.9, so growth is a tilt on top of large cap rather than a separate holding. A portfolio holding both is concentrating, and the PC agents will not see that unless the CMAs make the overlap clear.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2019-12-31, 235 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
