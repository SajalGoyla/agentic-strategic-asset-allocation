# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.73%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 60%, `survey_consensus` 40%). The 6 available candidates span 3.00%–4.22% (1.22pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 reads late cycle with stagflationary risk, restrictive real rates (monetary_policy -0.29) and a 20-30% recession probability. For cash this is not a return premium question but a policy-path question: the 3-year return is the average overnight rate over 2027-2029, not today's bill yield. Restrictive policy late in the cycle more often ends in easing than in further tightening, and a recession would bring faster cuts. Above-trend inflation argues against a quick fall, so I assume a gradual glide down from 4.22% rather than a collapse. The regime_adjusted candidate does not capture this. It measures excess return over bills after late-cycle months, which is about zero by construction, and then adds today's 4.22% bill. It holds the rate flat when this regime calls for a declining path.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.68% | 0.10% | -1.09 | -1.29 | 0.0% | 0.3% | 100% |
| 3y (36m) | 4.37% | 0.20% | -0.37 | -0.49 | 0.0% | 0.3% | 100% |
| 5y (60m) | 3.80% | 0.46% | -1.21 | -1.27 | -0.0% | -0.0% | 93% |
| 10y (120m) | 2.36% | 0.55% | -1.37 | -1.46 | -0.2% | -0.0% | 82% |
| since_1990 (443m) | 2.67% | 0.65% | -0.75 | -0.96 | -0.4% | -0.2% | 79% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.35 | commodities | -0.16 |
| gold | +0.13 | us_small_cap | -0.05 |
| intermediate_treasuries | +0.10 | reits | -0.04 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.2200 | +0.611 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF). DTB3 at 4.22% is high against its own history (yield_level +0.61), so cash offers a solid real yield today. A 3-year arithmetic CMA has to average the expected path. Two independent pieces of information are available. The first is the starting yield of 4.22%, the year-1 anchor. The second is the SPF BILL10 median of 3.00%, a 10-year average that implies normalisation toward roughly 3%. A 3-year horizon sits between them, weighted toward the near end. I have no forward curve in the inputs, so I do not claim a market-implied path. The 60/40 blend approximates a path starting near 4.2% and drifting toward the mid-3s by year 3. There is no risk premium, no credit loss and a negligible variance add-back (0.62% vol), so nothing is netted or added beyond the rate path itself.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0332 | +0.501 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0138 | +0.517 | price against its 10-month moving average |
| mean_reversion | +0.1286 | -0.707 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0332 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.41, driven by yield_level (+0.61), trend (+0.52) and momentum (+0.50). For cash these largely restate that bill yields have been elevated, which the 4.22% anchor already reflects. Mean reversion at -0.71 is the more forward-looking signal here: a high 36-month cash return (3y realised 4.37%) tends to revert as policy normalises. It points the same way as the survey. The 1-year realised return of 3.68%, below the 3-year 4.37%, is consistent with the rate path already rolling over. The monetary_policy_alignment of +0.18 reflects cash benefiting from restrictive policy now, not a forecast that policy stays restrictive. On balance the signals support keeping a majority weight on the starting yield while hedging down toward the survey, not adopting either extreme.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0005 | +0.499 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.3860 | -0.028 | correlation with the growth score (-0.39) times its level today (+0.07) |
| inflation_alignment | -0.2212 | +0.074 | correlation with the inflation score (-0.22) times its level today (-0.33) |
| monetary_policy_alignment | -0.6350 | +0.182 | correlation with the monetary_policy score (-0.64) times its level today (-0.29) |
| financial_conditions_alignment | +0.1676 | +0.012 | correlation with the financial_conditions score (+0.17) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.12% | 0.30 | — | -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.14% | 0.25 | — | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.08% a year (all months -0.09%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.22% | 0.40 | — | Equilibrium excess return +0.00% at a 3.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 3.00% | 0.50 | 40% | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.22% | 0.80 | 60% | 4.22% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.93% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `survey_consensus` 40%. Final estimate 3.73%, inside the hard [3.00, 4.22] range Exhibit 4 requires.

> I blend yield_building_block at 60% with survey_consensus at 40%, giving 3.73%, inside the 3.00-4.22% range.

I gave zero weight to historical_erp, regime_adjusted and bl_equilibrium. Each is the current 4.22% T-bill plus an excess return over bills of about zero, which is tautological for the bill asset itself. Weighting them would triple-count today's bill yield. That is exactly what Key consideration 2 warns against: a 3-year CMA must average the expected path, not quote today's yield. The auto-blend's 3.93% inherits that redundancy, putting 78% of its weight on 4.22% restated four ways.

The tight 1.22pp dispersion is not a data problem. It is the gap between today's rate and the long-run consensus rate, which is genuine information about the expected easing path.

Consequences (Key consideration 1): this 3.73% is the risk-free rate for every Sharpe ratio in the pipeline under decision 38. Choosing 3.73% instead of 4.22% raises every other asset's excess return by about 0.5pp, so the cross-asset ranking moves with it. The negative historical Sharpe ratios shown for cash come from a mismatched risk-free series and should not be read as a property of the asset.

Volatility stays at 0.62%, the universe floor. That is why variance-minimising PC methods load heavily on cash when the IPS sets no class floors. The CMA does not cause this, but it should be flagged.

Against the ratified IPS objective of CPI + 3%, 3.73% nominal clears neither that objective nor much beyond above-trend inflation. Cash fails the return objective by construction. Its role is liquidity, funding and optionality, none of which appears in this number.

I rate confidence medium-high. The yield anchor is near-mechanical, but the path assumption (pace of cuts under stagflationary risk) is the main uncertainty: roughly ±0.4pp either side.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.00% | the most pessimistic available candidate is `survey_consensus` at 3.00%, -0.73pp against the judged estimate. SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| **base** | 3.73% | The judge's estimate, 3.73%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.22% | the most optimistic available candidate is `bl_equilibrium` at 4.22%, +0.49pp against the judged estimate. Equilibrium excess return +0.00% at a 3.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **This asset's CMA *is* the risk-free rate the whole pipeline uses.** Decision 38 sets the Sharpe-ratio denominator's risk-free rate to this asset's own judged CMA, because cash is the risk-free asset of this universe. Two different numbers for one thing gave cash a negative Sharpe and made every return-optimised method treat it as strictly dominated. Your estimate therefore reprices the risk-adjusted ranking of all eighteen assets - the most consequential CMA in the set, and the one least likely to look that way.
2. **The build-up is the expected average overnight rate, not a premium over anything.** There is no risk premium to estimate. The forward curve and the macro agent's monetary-policy score are the inputs, and the horizon matters: a 3-year CMA has to average the expected path, not quote today's bill yield.
3. **It sets the volatility floor of the universe at 0.62%,** about a thirty-sixth of emerging markets'. That is why every variance-minimising PC method converges on it when the IPS sets no asset-class floors, and why four of our candidates hold 62-92% cash. The CMA is not the cause, but your rationale is the right place to note the consequence.
4. **It fails the IPS return objective by construction.** A bill yield minus expected inflation does not clear CPI + 3% in any ordinary state, so a portfolio that holds much of it cannot meet the objective. That is a true statement about the asset, not a defect in it.
5. **It is the funding and liquidity account, not a return-seeking holding.** The honest case for cash is optionality and the ability to meet obligations without selling, neither of which appears in an expected-return number.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2026-11-30, 234 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
