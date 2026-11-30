# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.61%** over 3 years, nominal, against expected volatility of 19.10%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 40%, `regime_adjusted` 40%, `bl_equilibrium` 20%). The 4 available candidates span 4.56%–6.54% (1.98pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, with sticky above-trend inflation, but only at low confidence (0.35). It also puts recession probability at 20-30%. For commodities this cuts both ways. Late-cycle, inflation-heavy phases are historically where an energy-weighted futures basket does best, which argues against leaning fully on regime_adjusted. That method's -0.49% forward excess return after expansion months is also conditioned on a label the macro view itself holds weakly. Against that, the forward-looking construction (3 years after each expansion month) captures what tends to follow broad expansions for commodities, including the 2008 and 2014-15 collapses, and a 20-30% recession probability is a real downside for a growth-positive, oil-dominated asset. I therefore give regime_adjusted equal weight with the historical premium rather than discounting it. The credibility weighting already shrinks it toward the +3.17% unconditional premium.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 48.28% | 23.68% | 1.64 | 3.44 | -14.3% | -9.6% | 83% |
| 3y (36m) | 13.94% | 16.58% | 0.60 | 1.07 | -14.3% | -9.6% | 64% |
| 5y (60m) | 12.98% | 17.28% | 0.57 | 0.96 | -23.0% | -9.6% | 60% |
| 10y (120m) | 9.80% | 17.01% | 0.49 | 0.75 | -37.8% | -17.3% | 58% |
| since_1990 (441m) | 3.48% | 19.06% | 0.13 | 0.19 | -74.6% | -25.1% | 53% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.46 | long_treasuries | -0.31 |
| intl_developed | +0.38 | intermediate_treasuries | -0.31 |
| us_small_cap | +0.36 | short_treasuries | -0.29 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Per key consideration 5, commodities have no yield or earnings, so no valuation anchor exists. Inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are correctly unavailable, and nothing here is cheap or expensive in a cash-flow sense. The closest substitutes are curve shape, inventories and marginal cost, and we have no sourced curve or inventory data, so I make no roll-yield or backwardation claim. On key considerations 1 and 2: the historical_erp candidate is built from the fund/index total-return series, so it already embeds roll yield and collateral, not spot appreciation. The oil and copper spot series enter only the signal layer and were not used to raise the estimate. Because T-bills are 4.03% today, the collateral leg is mechanically higher than its post-1990 average. The excess-return-plus-current-T-bill construction handles that correctly. On key consideration 4, the basket is largely an oil position, so its equity-beta-driven Black-Litterman premium is a weak description of its risk. That premium also rests on a 0.1% ETF market weight, a thin proxy for asset-class size. I cut its weight from the blend's 31% to 20%.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.3935 | +0.672 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.1598 | +0.560 | price against its 10-month moving average |
| mean_reversion | +0.4333 | -0.421 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.3935 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.34, but it is almost entirely technical. The 1-year return is +48%, relative momentum ranks first of 18 (+1.00), trend is +0.56 and 12-1 momentum is +0.67. The macro alignment signals are near zero, and inflation alignment is only +0.01 despite this being the most inflation-sensitive asset in the universe. Momentum in commodity futures decays well inside a 3-year horizon. The 36-month mean-reversion signal (-0.42) flags that the run is stretched and that the recent 13-14% 3- and 5-year returns are unlikely to repeat. I therefore do not chase the signals toward the 6.54% top of the range. I hedge against them by keeping the regime-adjusted figure at full equal weight, which lands slightly below the auto-blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0007 | +0.024 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.1943 | +0.010 | correlation with the growth score (+0.19) times its level today (+0.05) |
| inflation_alignment | -0.0478 | +0.013 | correlation with the inflation score (-0.05) times its level today (-0.27) |
| monetary_policy_alignment | +0.1890 | -0.041 | correlation with the monetary_policy score (+0.19) times its level today (-0.22) |
| financial_conditions_alignment | +0.2912 | +0.103 | correlation with the financial_conditions score (+0.29) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.10%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.54% | 0.50 | 40% | +2.51% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 4.56% | 0.40 | 40% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.17%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 5.87% | 0.40 | 20% | Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 5.72% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 40%, `regime_adjusted` 40%, `bl_equilibrium` 20%. Final estimate 5.61%, inside the hard [4.56, 6.54] range Exhibit 4 requires.

> The final estimate is 5.61%, a custom blend of 40% historical_erp (6.54), 40% regime_adjusted (4.56) and 20% bl_equilibrium (5.87). That is within [4.56, 6.54] and 0.11pp below the 5.72% auto-blend.

Dispersion is tight (1.98pp), so the choice matters little numerically. The adjustments are deliberate but small:
- Black-Litterman is down-weighted because its premium comes from a 0.1% ETF-size weight and CAPM covariance with an equity-heavy market. This is a poor fit for an oil-dominated basket.
- Historical and regime-adjusted are set equal. The low-confidence regime call is roughly offset by the post-rally mean-reversion risk and the 20-30% recession probability.

None of the candidates uses spot price appreciation as the return history, so the roll trap in key consideration 2 does not inflate the number.

At 19.1% volatility, the estimate implies a Sharpe of about 0.08, consistent with the roughly 0.09 ex-ante figure in key consideration 3. The case for holding commodities should be made as an inflation hedge, not a return case, and the estimate deliberately takes no credit for the strong momentum.

Confidence is low:
- there is no valuation anchor;
- only three historical or equilibrium candidates exist;
- the regime call is weak.

Governing policy is config/ips.yaml, which the header records as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.56% | the most pessimistic available candidate is `regime_adjusted` at 4.56%, -1.05pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.17%); credibility weight 0.72, plus 4.03% T-bill. |
| **base** | 5.61% | The judge's estimate, 5.61%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.54% | the most optimistic available candidate is `historical_erp` at 6.54%, +0.93pp against the judged estimate. +2.51% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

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
- `DBC` (etf): 2006-03-31 to 2026-09-30, 247 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
