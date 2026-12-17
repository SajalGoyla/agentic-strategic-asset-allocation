# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.70%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 55%, `survey_consensus` 45%). The 6 available candidates span 3.00%–4.28% (1.28pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Late-cycle with restrictive policy (monetary_policy -0.32) and a 25-35% recession probability means the 4.28% bill yield is a starting point, not a 3-year average. Restrictive policy is what late cycles end by easing: either a soft-landing glide toward neutral or faster recession cuts. Both pull the 3-year average overnight rate below today's bill. Key consideration 2 requires averaging the expected path, so the spot yield alone overstates the horizon return. The regime_adjusted candidate is also built on months labelled 'expansion', not the stage-1 late_cycle call. That label mismatch, plus the fact that it is just spot T-bill plus a ~0 premium, means it adds no regime information. I gave it zero weight.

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
| yield_level | +4.2800 | +0.621 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Cash has no valuation in the equity sense. Its lens is the policy path. yield_building_block (4.28%, the DTB3 mean) is today's rate and is the right anchor for the first part of the horizon. survey_consensus (SPF BILL10, 3.00%) is a 10-year average and sits near a neutral terminal rate. A 3-year path from a restrictive 4.28% toward roughly 3% averages somewhere between them, nearer the start than the end. historical_erp, regime_adjusted and bl_equilibrium are each 4.28% T-bill plus an excess return of about zero, since cash has no premium over itself. Weighting them would triple-count the spot yield, as the auto-blend does: that is why it puts ~67% effective weight on the spot rate. I excluded them. The 1.28pp dispersion is not a data problem. It is a horizon mismatch between a spot rate and a decade-long average, and the blend resolves it explicitly.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0332 | +0.501 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0138 | +0.517 | price against its 10-month moving average |
| mean_reversion | +0.1286 | -0.707 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0332 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> yield_level (+0.62) and monetary_policy_alignment (+0.20) confirm that bills currently pay a high yield, because policy is restrictive. That supports keeping substantial weight on the starting yield. mean_reversion (-0.71) flags that the 3-year realised return (4.37%) is stretched against cash's own history. For a T-bill that can only mean rate normalisation, which is consistent with averaging below spot. Momentum and trend (+0.50/+0.52) say only that the accrual is smooth; they carry no forecasting information for a bill. On balance the signals hedge rather than contradict a path-averaged estimate a little below today's yield.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0003 | -0.275 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.3935 | -0.028 | correlation with the growth score (-0.39) times its level today (+0.07) |
| inflation_alignment | -0.2135 | +0.037 | correlation with the inflation score (-0.21) times its level today (-0.17) |
| monetary_policy_alignment | -0.6383 | +0.204 | correlation with the monetary_policy score (-0.64) times its level today (-0.32) |
| financial_conditions_alignment | +0.1603 | -0.003 | correlation with the financial_conditions score (+0.16) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.18% | 0.30 | — | -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.18% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.28% | 0.40 | — | Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 3.00% | 0.50 | 45% | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.28% | 0.80 | 55% | 4.28% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.97% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 55%, `survey_consensus` 45%. Final estimate 3.70%, inside the hard [3.00, 4.28] range Exhibit 4 requires.

> Final 3.70% = 0.55 x yield_building_block 4.28% + 0.45 x survey_consensus 3.00%. This approximates the average overnight rate along a path that starts restrictive and drifts toward neutral over three years, as key consideration 2 requires. There is no risk premium to estimate. I set the three 'T-bill + ~0 excess' methods to zero weight because they duplicate the spot yield rather than add independent views. This places the estimate 27bp below the 3.97% auto-blend. That is deliberate and consequential. Under decision 38 this number is the pipeline's risk-free rate, so lowering it raises every other asset's Sharpe ratio, by about 0.27pp divided by that asset's volatility. It also keeps cash from being treated as strictly dominated by return-optimisers. Volatility stays at 0.62%, the universe floor. That is why variance-minimising PC methods without IPS floors pile into cash (62-92% in four candidates); the CMA is not the cause, but reviewers should read those allocations with this in mind. Against the ratified IPS, cash at 3.70% nominal cannot clear CPI + 3% in any ordinary inflation state. It fails the return objective by construction. Its role is as the funding and liquidity account: optionality and meeting obligations without forced selling, which no expected-return figure captures. Confidence is medium-high: the first year is nearly mechanical, while the pace of easing in years 2-3 is the main uncertainty.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.00% | the most pessimistic available candidate is `survey_consensus` at 3.00%, -0.70pp against the judged estimate. SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| **base** | 3.70% | The judge's estimate, 3.70%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.28% | the most optimistic available candidate is `bl_equilibrium` at 4.28%, +0.58pp against the judged estimate. Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |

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
