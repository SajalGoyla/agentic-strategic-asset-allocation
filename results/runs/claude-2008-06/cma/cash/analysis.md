# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.11%** over 3 years, nominal, against expected volatility of 0.47%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `survey_consensus` 20%). The 5 available candidates span 1.56%–4.00% (2.44pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 puts us in recession with 55-75% recession odds, a +0.27 monetary-policy score and stagflationary energy pressure. For cash the regime matters only through the policy path. A recession with deteriorating financial conditions (-0.56) argues for policy held at or below today's level for at least the first year. Headline inflation limits further cuts and rules out a fast move back to neutral. Over a 3-year horizon the realistic path is a low first year and partial normalisation in years two and three as growth recovers. The average therefore sits modestly above today's 1.64% bill yield and well below a full return to a 4% neutral rate. The regime_adjusted candidate rests on only 14 recession months at 0.19 credibility, and it is just today's T-bill plus a near-zero excess return. It adds no independent information about the path, so I give it no weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.35% | 0.55% | 0.30 | 0.42 | -0.1% | -0.1% | 92% |
| 3y (36m) | 4.07% | 0.39% | 0.12 | 0.16 | -0.1% | -0.1% | 97% |
| 5y (60m) | 2.98% | 0.49% | -0.21 | -0.27 | -0.1% | -0.1% | 98% |
| 10y (120m) | 3.37% | 0.50% | -0.44 | -0.55 | -0.1% | -0.1% | 99% |
| since_1990 (221m) | 4.06% | 0.50% | -0.77 | -0.91 | -0.1% | -0.1% | 100% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.35 | emerging_markets | -0.15 |
| intermediate_treasuries | +0.11 | intl_sovereigns | -0.14 |
| long_treasuries | +0.06 | intl_developed | -0.13 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.6400 | -0.601 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF), not a premium. Key consideration 2 says there is no risk premium to estimate: the CMA is the expected average bill rate over three years. Today's 1.64% bill yield is low against its own history (yield_level -0.60), and the effective funds rate sits slightly above it, which reflects flight-to-quality demand for bills. The SPF BILL10 figure of 4.00% is a 10-year average. It embeds full normalisation to a neutral rate, so as a 3-year forecast it is horizon-mismatched rather than wrong. That mismatch is the whole of the 2.44pp dispersion, which is a horizon problem, not a data error or genuine disagreement about the asset. historical_erp and regime_adjusted are mechanically today's T-bill plus about -0.06%. Weighting them alongside yield_building_block would triple-count the spot yield and treat the curve as flat for three years. I excluded them on that basis, not for being wrong.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0320 | -0.230 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0080 | -0.529 | price against its 10-month moving average |
| mean_reversion | +0.1200 | +0.123 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0320 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite of -0.34 is driven by trend (-0.53), yield_level (-0.60) and monetary-policy alignment (-0.23). These signals say the same thing: bill returns are falling because policy has eased sharply, and the near-term carry is low. That supports anchoring heavily on the low starting yield rather than on the 10-year survey. The modest mean-reversion signal (+0.12) and the stagflation caveat in the macro view are the only reasons to allow some rebound in later years. I take them up through a small survey weight rather than a larger tilt. The signals confirm the downward lean and give no reason to go higher than a partial-normalisation path.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.2199 | -0.129 | correlation with the growth score (+0.22) times its level today (-0.59) |
| inflation_alignment | -0.2477 | +0.024 | correlation with the inflation score (-0.25) times its level today (-0.10) |
| monetary_policy_alignment | -0.8492 | -0.233 | correlation with the monetary_policy score (-0.85) times its level today (+0.27) |
| financial_conditions_alignment | -0.0456 | +0.025 | correlation with the financial_conditions score (-0.05) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.47%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 1.56% | 0.18 | — | -0.08% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 1.58% | 0.25 | — | After the 14 past months labelled recession, excess returns over the next 3 years averaged -0.04% a year (all months -0.06%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 4.00% | 0.50 | 20% | SPF median BILL10 4.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 1.64% | 0.80 | 80% | 1.64% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 2.30% | 0.57 | — | Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `survey_consensus` 20%. Final estimate 2.11%, inside the hard [1.56, 4.00] range Exhibit 4 requires.

> Final estimate: 2.11%, weighting yield_building_block 80% and survey_consensus 20%. Today's 1.64% bill yield is the right anchor for the recession-dominated near term. A 3-year CMA must average the expected path rather than quote spot (key consideration 2). The 20% survey weight stands in for partial normalisation in years two and three without importing the full 10-year neutral rate. historical_erp and regime_adjusted get zero weight because they restate the spot yield. I depart from the 2.30% auto-blend because it gives the 10-year survey 29% and adds the spot yield three times through near-duplicate methods, which is both too high and conceptually muddled. Volatility of 0.47% is the universe floor (key consideration 3). Variance-minimising PC methods will gravitate to cash absent IPS floors; that is a property of the asset, not of this CMA. This number is also the pipeline's risk-free rate (key consideration 1), so a deliberately unexaggerated 2.11% sets the Sharpe denominator for all eighteen assets. An inflated figure would understate every risky asset's risk-adjusted return. At roughly 2% nominal with energy-driven headline inflation, cash cannot meet the CPI + 3% objective under the ratified IPS (key consideration 4). Its role is funding and liquidity optionality, especially valuable in a recession with tightening financial conditions, and that value does not show in an expected-return figure (key consideration 5). Confidence is medium rather than high: the policy path in a recession with stagflationary pressure is genuinely uncertain in both directions.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.56% | the most pessimistic available candidate is `historical_erp` at 1.56%, -0.55pp against the judged estimate. -0.08% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 2.11% | The judge's estimate, 2.11%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.00% | the most optimistic available candidate is `survey_consensus` at 4.00%, +1.89pp against the judged estimate. SPF median BILL10 4.00% a year over 10 years + 0.00% variance add-back. |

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
- `BIL` (etf): 2007-06-30 to 2008-05-31, 12 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
