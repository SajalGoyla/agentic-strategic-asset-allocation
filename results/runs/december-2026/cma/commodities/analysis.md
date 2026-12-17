# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.93%** over 3 years, nominal, against expected volatility of 19.20%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 35%, `regime_adjusted` 25%, `bl_equilibrium` 40%). The 4 available candidates span 4.82%–6.53% (1.70pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40), with a 25-35% recession probability. For commodities this cuts both ways. A late-cycle inflation impulse is historically the best stretch for this asset, its strongest exposure in the universe being inflation (++). A recession, by contrast, hits energy demand hard, as 2008 and 2020 showed in the -74.55% drawdown. Exhibit 4 would normally tilt toward regime-adjusted and valuation methods here, but there is a mismatch. The regime_adjusted candidate (and the regime_fit signal) conditions on past months labelled 'expansion', not late_cycle, so it is not measuring the regime the narrative describes. Its 0.72 credibility weight also already shrinks it heavily toward the unconditional premium. I therefore keep it at 25%, below its blend share of 31%, rather than up-weighting it as the late-cycle rule would suggest. It still carries the realistic point that forward 3-year commodity excess returns from mature-cycle starting points have been weak.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 31.65% | 28.68% | 0.97 | 1.62 | -14.3% | -12.6% | 75% |
| 3y (36m) | 11.95% | 18.31% | 0.47 | 0.73 | -14.3% | -12.6% | 67% |
| 5y (60m) | 11.62% | 17.73% | 0.49 | 0.78 | -23.0% | -12.6% | 60% |
| 10y (120m) | 8.61% | 17.56% | 0.42 | 0.62 | -37.8% | -17.3% | 58% |
| since_1990 (443m) | 3.19% | 19.14% | 0.12 | 0.17 | -74.6% | -25.1% | 53% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.45 | long_treasuries | -0.30 |
| intl_developed | +0.39 | intermediate_treasuries | -0.29 |
| us_large_cap | +0.36 | short_treasuries | -0.26 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 5 applies directly: commodities have no yield and no earnings, so there is no valuation anchor. Inverse Gordon, implied ERP/CAPE, survey consensus and the yield building block are correctly unavailable, and I did not try to substitute a spot-price valuation for them. Key consideration 2 also bears on the inputs. The historical_erp candidate is built from the fund's spliced return history, which already includes roll yield and collateral, not from oil or copper spot appreciation. So it does not carry the spot-proxy overstatement and needs no haircut on that ground. The total return here is the 4.28% T-bill collateral rate plus spot change plus roll, as key consideration 1 notes. A 1.6-2.3pp premium over cash is plausible only if the curve is not in deep contango. We have no curve-shape or inventory data in the candidates, which is a further reason for low confidence. The strong recent run (+31.65% over 1 year, 11.95% a year over 3 years) is not a valuation signal in either direction, since there is nothing to be rich or cheap relative to.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.4428 | +0.719 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.033 | price against its 10-month moving average |
| mean_reversion | +0.3893 | -0.374 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.4428 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are a momentum story, not a fundamental one. Momentum_12_1 (+0.72) and relative momentum (+1.00, top of the 18 classes) are strongly bullish. Mean reversion (-0.37) flags the stretched 36-month run, and trend is flat (-0.03). The macro alignment signals are all near zero, so the measured macro sensitivities give no directional push today. Commodity momentum decays well within a 3-year horizon, and a stretched 3-year run tends to give back. Since the composite +0.25 comes almost entirely from momentum, I treat it as confirming that the estimate should not sit at the bottom of the range. I do not treat it as grounds to move to the historical top. I hedge by keeping the estimate close to the confidence-weighted centre rather than chasing the recent 1-year return.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0008 | -0.028 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.1801 | +0.013 | correlation with the growth score (+0.18) times its level today (+0.07) |
| inflation_alignment | -0.0561 | +0.010 | correlation with the inflation score (-0.06) times its level today (-0.17) |
| monetary_policy_alignment | +0.1892 | -0.060 | correlation with the monetary_policy score (+0.19) times its level today (-0.32) |
| financial_conditions_alignment | +0.3032 | -0.006 | correlation with the financial_conditions score (+0.30) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.20%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.53% | 0.50 | 35% | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.82% | 0.40 | 25% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.11% | 0.40 | 40% | Equilibrium excess return +1.83% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 5.87% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 35%, `regime_adjusted` 25%, `bl_equilibrium` 40%. Final estimate 5.93%, inside the hard [4.82, 6.53] range Exhibit 4 requires.

> Dispersion is tight (1.70pp), so the choice moves the estimate little. Settling on 5.93% rather than the 5.87% auto-blend is a modest re-weighting, not a view.

I weight bl_equilibrium most heavily (40%). It is regime-neutral and anchors the premium to the asset's covariance with the market. The very small 0.1% ETF market weight is a caveat, but it is still the cleanest available prior for an asset with no cash flow.

Historical_erp keeps 35%. Its input is the fund's roll-inclusive return series rather than spot prices, so key consideration 2 does not apply against it. It is held back slightly because the 1990-2026 sample includes the 2000s supercycle.

Regime_adjusted gets 25%. It is trimmed because it conditions on 'expansion' months while stage 1 calls late cycle, a label mismatch the auto-blend cannot see.

The result implies an excess return of about 1.65% over the 4.28% T-bill and an ex-ante Sharpe of about 0.09 at 19.20% volatility. That is consistent with key consideration 3: this is the universe's best inflation hedge and its worst risk-adjusted return. The allocation case should therefore be argued as a hedge against the stagflationary tail flagged in stage 1, not as a return case.

Per key consideration 4, the estimate is largely an oil view, and recession risk is the main downside to it. Confidence is low: no valuation anchor, no curve or inventory data, and every candidate is backward-looking or equilibrium-based. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.82% | the most pessimistic available candidate is `regime_adjusted` at 4.82%, -1.11pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 5.93% | The judge's estimate, 5.93%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.53% | the most optimistic available candidate is `historical_erp` at 6.53%, +0.60pp against the judged estimate. +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Total return is spot plus roll plus collateral, and the roll is what decides it.** A futures-based index earns the T-bill rate on its collateral, the change in spot, and a roll yield that is negative in contango and positive in backwardation. Over long stretches the roll has dominated. DBC's 'optimum yield' rule exists specifically to choose the contract that minimises contango drag.
2. **A spot price history is not this asset's return history.** This is the most important trap on this asset: using oil or copper price appreciation as a proxy for commodity returns ignores the roll and overstates the result, often by several points a year. Our `cma_series` carries spot series for the signal layer; the return history comes from the fund, not from them.
3. **The best inflation hedge here and the worst risk-adjusted return.** Highest Inflation sensitivity in the universe and an ex-ante Sharpe near 0.09 on our inputs. Its case is a hedging case, and it should be argued as one rather than as a return case.
4. **Energy-weighted, so largely an oil position.** The diversified label understates how much of the variance comes from crude. Judge it partly as an oil exposure with industrial metals and agriculture attached.
5. **No yield and no earnings, so no valuation anchor exists.** There is nothing to be cheap or expensive relative to. Inventory levels, the curve shape and marginal production cost are the closest available substitutes for a valuation signal.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `^SPGSCI` (index): 1984-02-29 to 2006-02-28, 265 months
- `DBC` (etf): 2006-03-31 to 2026-11-30, 249 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
