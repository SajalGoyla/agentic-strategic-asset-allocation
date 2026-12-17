# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.80%** over 3 years, nominal, against expected volatility of 16.95%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 10%, `bl_equilibrium` 30%, `inverse_gordon` 30%, `implied_erp_cape` 30%). The 6 available candidates span 8.03%–13.94% (5.92pp), described as **moderate** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 classifies the market as late-cycle, with restrictive policy (monetary_policy -0.32) and stagflation risk, at only medium confidence (0.40) and a 25-35% recession probability. Exhibit 4 says late-cycle should tilt toward valuation and regime-adjusted methods. The regime_adjusted candidate cannot serve that role here, though. Its 13.94% averages the 3-year-forward returns after 155 months labelled 'expansion', and the regime_fit signal (+0.27) uses the same expansion label. That conditions on a regime the macro agent does not currently assign. I therefore give regime_adjusted zero weight rather than reading it as late-cycle evidence. As the longest-duration equity sleeve, US Growth is the most exposed equity sleeve to the discount-rate channel. With policy restrictive and rate cuts not assured under stagflation risk, that argues against the backward-looking candidates. The 1990-2026 sample behind historical_erp was a period of secularly falling discount rates that flattered long-duration equity.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -6.23% | 19.46% | -0.43 | -0.67 | -12.8% | -6.1% | 33% |
| 3y (36m) | 15.76% | 16.40% | 0.72 | 1.21 | -12.8% | -8.4% | 61% |
| 5y (60m) | 8.85% | 19.45% | 0.34 | 0.51 | -30.7% | -12.2% | 57% |
| 10y (120m) | 16.58% | 18.05% | 0.81 | 1.30 | -30.7% | -12.2% | 66% |
| since_1990 (443m) | 10.87% | 16.88% | 0.54 | 0.80 | -61.9% | -17.8% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.94 | cash | -0.01 |
| us_small_cap | +0.76 | short_treasuries | +0.10 |
| us_value | +0.72 | gold | +0.15 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Both valuation builds land near 8%. implied_erp_cape gives 8.06% from IWF's 4.13% trailing earnings yield, which is a proxy rather than a growth-specific CAPE. inverse_gordon gives 8.03% from a 2.0% net payout yield plus nominal GDP growth. Neither is the near-zero premium Key consideration 4 warns about, because the earnings yield still sits only slightly below the 4.28% T-bill. That small gap is itself the warning: the real equity premium implied by valuations is thin. The Gordon build carries 0% valuation drift only because growth has no long CAPE history to anchor a reversion, not because valuations are neutral. It therefore likely flatters the estimate rather than penalising stretched multiples. I put 60% weight on the two valuation methods, in line with the paper's Exhibit 8 treatment of this sleeve. I keep historical_erp at 10% because a 3-year horizon is short for multiple compression to play out fully. The 10% is also partly a hedge against the valuation proxies' weakness, which is reflected in their 0.35-0.42 confidences.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0064 | -0.351 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0545 | -0.560 | price against its 10-month moving average |
| mean_reversion | +0.4813 | -0.177 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0064 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals lean bearish and support the markdown. Trend is -0.56 with price below its 10-month average, 12-1 momentum is -0.35, mean reversion is -0.18 after a strong 3-year run, and relative momentum is -0.11. The 1-year return of -6.2% against a 10-year return of +16.6% fits a long-duration sleeve losing leadership under restrictive policy. The macro alignment scores are all near zero, so they neither confirm nor contradict. The only positive signal, regime_fit +0.27, is built on the expansion label I have set aside. Overall the composite (-0.12) points the same way as the valuation methods, toward the bottom of the range, rather than toward the historical and regime candidates at 13-14%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0069 | +0.269 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0784 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.1523 | -0.026 | correlation with the inflation score (+0.15) times its level today (-0.17) |
| monetary_policy_alignment | +0.0704 | -0.022 | correlation with the monetary_policy score (+0.07) times its level today (-0.32) |
| financial_conditions_alignment | +0.2844 | -0.006 | correlation with the financial_conditions score (+0.28) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.95%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 13.33% | 0.50 | 10% | +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.94% | 0.40 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.79% | 0.40 | 30% | Equilibrium excess return +4.51% at a 7.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 8.03% | 0.42 | 30% | 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.06% | 0.35 | 30% | 4.13% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.60% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 10%, `bl_equilibrium` 30%, `inverse_gordon` 30%, `implied_erp_cape` 30%. Final estimate 8.80%, inside the hard [8.03, 13.94] range Exhibit 4 requires.

> Final estimate 8.80% = 0.10×13.33 (historical_erp) + 0.30×8.79 (bl_equilibrium) + 0.30×8.03 (inverse_gordon) + 0.30×8.06 (implied_erp_cape). That is a -1.80pp markdown from the 10.60% auto-blend. The auto-blend weights by stated confidence and so gives about 43% to the two backward-looking candidates (historical 13.33%, regime 13.94%). Neither suits a late-cycle, restrictive-policy environment for the most expensive and longest-duration equity sleeve. On Key consideration 1, the markdown is close to the paper's -2.0% and puts 60% on valuation methods and 10% on historical. I cannot see the other sleeves' judged CMAs, so I cannot confirm it is the largest in the universe. It is bounded by the fact that three candidates cluster at 8.0-8.8%, so the estimate already sits about 0.8pp above the range floor of 8.03%. Pushing further would mean effectively selecting a single proxy-based valuation method. On Key consideration 4, no single extreme candidate drives the result. The low end is a consensus of three independent builds (payout, earnings yield, equilibrium), while the high end rests on two related historical averages. I excluded regime_adjusted entirely because it is conditioned on the expansion label, not today's late-cycle regime. On Key considerations 3 and 5, the asset is a concentrated mega-cap technology tilt that correlates above 0.9 with US Large Cap. This estimate should not be read as an independent source of return, and the PC agents should treat a combined US LC plus Growth holding as concentration in the same handful of names. The 16.95% volatility gives an implied Sharpe of about 0.27 over the 4.28% T-bill, which is consistent with a thin valuation-implied premium. Confidence is medium. Dispersion is moderate (5.92pp), but the valuation inputs are proxies: IWF's trailing earnings yield, and payout data rolled forward from 2025-12. Governing policy is config/ips.yaml, recorded for this run as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.03% | the most pessimistic available candidate is `inverse_gordon` at 8.03%, -0.77pp against the judged estimate. 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0). |
| **base** | 8.80% | The judge's estimate, 8.80%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.94% | the most optimistic available candidate is `regime_adjusted` at 13.94%, +5.14pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill. |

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
- `IWF` (etf): 2000-06-30 to 2026-11-30, 318 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
