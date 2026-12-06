# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.12%** over 3 years, nominal, against expected volatility of 16.95%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 5%, `regime_adjusted` 5%, `bl_equilibrium` 30%, `inverse_gordon` 25%, `implied_erp_cape` 35%). The 6 available candidates span 6.40%–13.27% (6.88pp), described as **wide** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 reads late-cycle with stagflationary risk at medium confidence (0.50): flat growth, above-trend inflation and restrictive real rates. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. US Growth is the longest-duration equity sleeve in the universe and loses value mainly through the discount-rate channel, so restrictive real rates and sticky inflation hurt it directly. The regime_adjusted candidate (13.25%) adds almost nothing over historical_erp (13.27%). Its late-cycle premium (+8.97%) is close to the unconditional one (+9.15%), and the regime_fit signal (-0.01) also shows little regime dependence. It is mostly the 1990-2026 sample again, which included a secular fall in rates that powered growth multiples. I therefore give it only 5% and do not treat it as an independent regime view. A 20-30% recession probability adds downside that the backward-looking methods do not price.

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

> Valuation is the main decision here. IWF's trailing earnings yield is 3.42%, below the 4.22% T-bill, so the implied ERP over cash is near zero or negative before the inflation and variance terms; this is Key consideration 4 in action. I treat it as information about how expensive the sleeve is, not as an error. Neither valuation candidate is a clean read. implied_erp_cape uses the ETF trailing P/E rather than a CAPE, which is a proxy. inverse_gordon has two flaws that pull in opposite directions. It omits buybacks (no WRDS input), and buybacks are the main way mega-cap growth firms return cash, so its income is understated. It also sets valuation drift to zero, so it applies no multiple-compression markdown despite the extreme starting valuation. I judge these roughly offsetting and keep the Gordon figure at 25% rather than discarding it. Mean reversion in multiples is slow over a 3-year horizon, so I do not go to the bottom of the range. Black-Litterman (8.74%) is a third, cash-flow-independent anchor that sits near the valuation cluster, which supports the markdown. Following Key consideration 1, 60% sits on the valuation methods and 5% on historical_erp. That gives a -2.1pp adjustment to the auto-blend, in line with the paper's -2.0% and intended to be the largest markdown among the equity sleeves.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0064 | -0.351 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0545 | -0.560 | price against its 10-month moving average |
| mean_reversion | +0.4813 | -0.177 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0064 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals confirm rather than contradict the valuation markdown. The composite is -0.19. Trend is -0.56, with price below its 10-month average. 12-1 momentum is -0.35 against the asset's own history. The 1-year return is -6.2% after a 15.8% annualised 3-year run, and the mean-reversion score (-0.18) flags that run as stretched. The macro alignment signals are all near zero, so the bearish tilt comes from price action, not measured macro exposure. Because nothing points bullish, I see no reason to hedge back toward the historical methods. I also do not push below the valuation cluster on momentum alone, because technical signals have little power at a 3-year horizon.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0002 | -0.008 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0782 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.1543 | -0.051 | correlation with the inflation score (+0.15) times its level today (-0.33) |
| monetary_policy_alignment | +0.0665 | -0.019 | correlation with the monetary_policy score (+0.07) times its level today (-0.29) |
| financial_conditions_alignment | +0.2760 | +0.020 | correlation with the financial_conditions score (+0.28) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.95%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 13.27% | 0.50 | 5% | +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 13.25% | 0.40 | 5% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.97% a year (all months +9.15%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 8.74% | 0.40 | 30% | Equilibrium excess return +4.52% at a 7.4% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 6.40% | 0.29 | 25% | 0.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (IWF distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 7.35% | 0.35 | 35% | 3.42% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.23% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 5%, `regime_adjusted` 5%, `bl_equilibrium` 30%, `inverse_gordon` 25%, `implied_erp_cape` 35%. Final estimate 8.12%, inside the hard [6.40, 13.27] range Exhibit 4 requires.

> Final estimate: 8.12%, a custom blend weighted toward the valuation and equilibrium methods. The weights are implied_erp_cape 35%, inverse_gordon 25%, bl_equilibrium 30%, regime_adjusted 5% and historical_erp 5%. The result lies inside the [6.40, 13.27] range and is about 2.1pp below the 10.23% auto-blend. Dispersion is wide (6.88pp) because of a structural gap between backward-looking estimates (~13.3%), inflated by a 1990-2026 sample of falling rates and multiple expansion, and forward-looking estimates (6.4-7.4%) starting from a sub-T-bill earnings yield. In a late-cycle, restrictive-real-rate regime, for the longest-duration and most concentrated equity sleeve, the forward-looking side deserves most of the weight. That matches the paper's 60% valuation / 5% historical split and its -2.0% markdown. I did not let the lowest candidate (inverse_gordon, 6.40%) set the estimate. Its missing buyback yield understates income, and its zero valuation drift understates the markdown, so I capped it at 25%. I placed Black-Litterman at 30% as a cash-flow-free cross-check. The implied Sharpe ratio is about 0.23 ((8.12-4.22)/16.95), below US Growth's long-run 0.54, which is consistent with stretched valuations. For the PC agents: US Growth correlates above 0.9 with US Large Cap, so it is a tilt toward a handful of mega-cap technology names, not a separate diversifying holding. Its effective breadth is far below its constituent count, because the top ten names can exceed half the index. This lower CMA should keep optimisers from stacking it on top of large cap. Fund-flow and positioning data were not available to this pipeline and played no part. Confidence is medium given the wide range and proxy valuation inputs. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.40% | the most pessimistic available candidate is `inverse_gordon` at 6.40%, -1.72pp against the judged estimate. 0.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (IWF distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| **base** | 8.12% | The judge's estimate, 8.12%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.27% | the most optimistic available candidate is `historical_erp` at 13.27%, +5.15pp against the judged estimate. +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
