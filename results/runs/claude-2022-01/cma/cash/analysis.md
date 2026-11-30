# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.13%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium**, selection by **custom blend** (`survey_consensus` 60%, `yield_building_block` 40%). The 6 available candidates span 0.10%–1.75% (1.66pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late cycle with an inflation squeeze and imminent policy tightening. For cash that is the decisive fact, because the return is simply the average overnight rate the Fed sets over the next three years. In January 2022 the funds rate sits at the zero floor while inflation runs far above target. The tightening the regime label describes means the 3-year average bill rate will be well above today's 0.19%. The near-zero monetary_policy score (+0.02) is a level reading, not a path forecast, so it does not argue against lift-off. With 15-25% recession odds, the hiking cycle could be cut short, which argues for staying short of the 1.75% long-run survey figure rather than reaching it. The regime-adjusted candidate cannot express any of this. It estimates an excess return of cash over itself, which is structurally about zero, and then re-adds today's bill yield, so the regime enters it only as noise.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -0.10% | 0.03% | -4.50 | -2.82 | -0.1% | -0.0% | 8% |
| 3y (36m) | 0.77% | 0.31% | -1.19 | -1.75 | -0.1% | -0.0% | 53% |
| 5y (60m) | 0.95% | 0.27% | -1.57 | -1.77 | -0.1% | -0.0% | 70% |
| 10y (120m) | 0.45% | 0.24% | -1.84 | -1.85 | -0.3% | -0.0% | 46% |
| since_1990 (384m) | 2.49% | 0.66% | -0.69 | -0.92 | -0.4% | -0.2% | 76% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.44 | us_value | -0.23 |
| intermediate_treasuries | +0.21 | us_small_cap | -0.22 |
| long_treasuries | +0.17 | us_large_cap | -0.19 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +0.1900 | -0.330 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Cash has no valuation in the equity sense. Its lens is the policy path (DTB3, DGS1MO, DFF), and all three are pinned near zero after the pandemic easing. The yield_level signal (-0.33) correctly says the starting yield is low against its own history. For a bond, the starting yield is the best predictor at a horizon near duration. Cash, however, has a duration of about one month against a 36-month horizon, so the starting yield predicts only the first few weeks of the return. That is why yield_building_block, despite its 0.80 confidence, cannot carry the estimate alone. Key consideration 2 says a 3-year CMA must average the expected path, not quote today's bill. The SPF BILL10 median of 1.75% is the only candidate that embeds an expected path, but it is a 10-year average, and normalisation takes time. A path that starts at 0.19% and climbs toward the 1.75% long-run level averages roughly 1.1% over three years. That is consistent with a hiking cycle of the size then widely anticipated. Real return is deeply negative against prevailing inflation, so cash fails the CPI + 3% objective by construction (key consideration 4). That is a true statement about the asset, not a reason to move the number.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0010 | -0.414 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0004 | -0.397 | price against its 10-month moving average |
| mean_reversion | +0.0231 | +0.224 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0010 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite of -0.14 is driven by negative 12-1 momentum (-0.41) and trend (-0.40). Both reflect the BIL price drifting as bill yields sat at or below zero after fees, i.e. the trailing 1-year return of -0.10%. These are backward-looking readings of the zero-rate period. They do not forecast cash's forward return, which is set mechanically by the policy path. The regime_fit signal (+0.37) is the one that points the right way: cash historically earned more in late-cycle months, because policy rates are typically being raised then. That confirms the upward tilt away from the spot yield. The macro alignment signals are all near zero, consistent with cash's lack of growth, inflation and dollar exposure. I hedge the technicals by not going all the way to the survey figure, but I do not let them pull the estimate toward 0.19%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0004 | +0.372 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.1448 | +0.001 | correlation with the growth score (-0.14) times its level today (-0.01) |
| inflation_alignment | -0.1424 | +0.027 | correlation with the inflation score (-0.14) times its level today (-0.19) |
| monetary_policy_alignment | -0.6723 | -0.013 | correlation with the monetary_policy score (-0.67) times its level today (+0.02) |
| financial_conditions_alignment | +0.1764 | +0.013 | correlation with the financial_conditions score (+0.18) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 0.10% | 0.30 | — | -0.09% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 0.13% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged -0.05% a year (all months -0.08%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.19% | 0.40 | — | Equilibrium excess return -0.00% at a 1.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 1.75% | 0.50 | 60% | SPF median BILL10 1.75% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 0.19% | 0.80 | 40% | 0.19% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 0.52% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `survey_consensus` 60%, `yield_building_block` 40%. Final estimate 1.13%, inside the hard [0.10, 1.75] range Exhibit 4 requires.

> I blend survey_consensus at 60% and yield_building_block at 40% for 1.13% (0.6 x 1.75 + 0.4 x 0.19 = 1.126). The yield_building_block anchors the near end of the path at today's 0.19% bill yield. The survey supplies the expected normalisation that the regime's imminent tightening implies. Together they approximate a 3-year average overnight rate on a gradual hiking path, which is the build-up key consideration 2 requires.

I give zero weight to historical_erp, regime_adjusted and bl_equilibrium. For the risk-free asset each one measures an excess return of cash over T-bills, which is structurally about zero (-0.09%, -0.05%, -0.00%), and then adds back the same 0.19% spot bill yield. They are three restatements of the spot yield, not independent evidence. The auto-blend (0.52%) counts that spot yield four times over and so understates the path. Their confidence scores reflect generic priors, not applicability here.

Dispersion is tight at 1.66pp. It reflects a horizon mismatch between a one-month yield and a ten-year survey, not a data error. Confidence is medium because the pace and extent of hiking were uncertain and the recession probability is non-trivial.

Consequences:
- **Sharpe denominator.** Under decision 38 this 1.13% becomes the risk-free rate for every Sharpe ratio in the universe. Using the forward-looking path rather than 0.19% lowers every asset's implied Sharpe by roughly 0.9pp of excess return, and it is internally consistent with cash's own CMA. This is the most consequential number in the set (key consideration 1).
- **Variance-minimising methods.** Cash's 0.62% volatility remains the universe floor, so those methods will still gravitate to it absent IPS floors (key consideration 3).
- **Return objective.** With inflation far above the yield, cash cannot meet CPI + 3%. Its case is liquidity and optionality as the funding account, which no expected-return number captures (key considerations 4 and 5).

The IPS governing this run is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 0.10% | the most pessimistic available candidate is `historical_erp` at 0.10%, -1.03pp against the judged estimate. -0.09% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| **base** | 1.13% | The judge's estimate, 1.13%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 1.75% | the most optimistic available candidate is `survey_consensus` at 1.75%, +0.62pp against the judged estimate. SPF median BILL10 1.75% a year over 10 years + 0.00% variance add-back. |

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
- `BIL` (etf): 2007-06-30 to 2021-12-31, 175 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
