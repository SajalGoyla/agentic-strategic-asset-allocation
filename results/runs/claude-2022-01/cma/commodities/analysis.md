# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.88%** over 3 years, nominal, against expected volatility of 19.45%. Judge confidence **low**, selection by **custom blend** (`regime_adjusted` 45%, `historical_erp` 35%, `bl_equilibrium` 20%). The 4 available candidates span 1.63%–2.33% (0.70pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with an inflation squeeze and imminent tightening, at only medium confidence (0.50). Late-cycle tilts Exhibit 4 toward regime-adjusted methods. For commodities that is the right lean: this is the asset with the strongest inflation sensitivity in the universe, and late-cycle is when it has historically earned its keep. So regime_adjusted carries the largest weight. It is forward-looking (3 years after each late-cycle month, not contemporaneous) and shrunk toward the unconditional premium at a 0.59 credibility weight. I did not push the weight further because the regime confidence is only 0.50 and the 15-25% recession probability is a real tail. Commodities lose heavily in recessions, and the forward window after a late-cycle month often contains one. One regime-specific point the candidates miss: every method adds today's 0.19% T-bill, but a tightening cycle should lift the collateral yield over the 3-year horizon. That argues against anchoring at the bottom of the range.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 41.36% | 17.42% | 2.09 | 4.08 | -8.8% | -8.8% | 75% |
| 3y (36m) | 13.37% | 20.51% | 0.67 | 0.98 | -31.7% | -17.3% | 61% |
| 5y (60m) | 6.19% | 17.65% | 0.37 | 0.52 | -37.8% | -17.3% | 57% |
| 10y (120m) | -2.25% | 16.92% | -0.08 | -0.11 | -61.7% | -17.3% | 50% |
| since_1990 (384m) | 2.13% | 19.36% | 0.07 | 0.11 | -74.6% | -25.1% | 52% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.60 | long_treasuries | -0.42 |
| hy_corporates | +0.58 | intermediate_treasuries | -0.39 |
| us_value | +0.56 | short_treasuries | -0.33 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> There is no valuation anchor here (key consideration 5). Commodities have no yield or earnings, which is why inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are all structurally unavailable, so nothing is cheap or dear in a cash-flow sense. The closest substitutes would be curve shape, inventories and marginal cost. The roll yield in particular decides long-run returns for a futures index (key consideration 1), but we have no sourced curve or inventory read in this pipeline and I do not claim one. On key consideration 2, the historical candidate uses the fund and index return series, which already net the roll. It does not use WTI, Brent or copper spot appreciation, so it does not carry the spot-proxy overstatement and needs no haircut for it. The 10-year return of -2.25% and the 74.6% maximum drawdown show how punishing contango and roll drag have been. That supports a low single-digit expected return regardless of the recent spot rally.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2987 | +0.506 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0848 | +0.266 | price against its 10-month moving average |
| mean_reversion | +0.4419 | -0.396 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2987 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite of +0.29 is driven almost entirely by technicals. Relative momentum ranks first in the universe (+1.00), 12-1 momentum is +0.51 and trend is +0.27, after a 41% one-year return. Against that, mean reversion is -0.40: the 36-month run is stretched, and a commodity rally led by energy (key consideration 4: this is largely an oil position) can reverse quickly. The macro alignment signals are close to zero, apart from a modest +0.16 regime fit. Momentum is a horizon of months, not three years, so I treat the signals as confirming the regime tilt rather than as grounds to move toward the top of the range. They do argue against the bottom.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0045 | +0.157 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0958 | -0.001 | correlation with the growth score (+0.10) times its level today (-0.01) |
| inflation_alignment | -0.1427 | +0.027 | correlation with the inflation score (-0.14) times its level today (-0.19) |
| monetary_policy_alignment | -0.0012 | -0.000 | correlation with the monetary_policy score (-0.00) times its level today (+0.02) |
| financial_conditions_alignment | +0.3093 | +0.023 | correlation with the financial_conditions score (+0.31) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.45%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 1.63% | 0.50 | 35% | +1.44% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 1.88% | 0.40 | 45% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.57% a year (all months +1.86%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 2.33% | 0.40 | 20% | Equilibrium excess return +2.14% at a 0.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 1.92% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 45%, `historical_erp` 35%, `bl_equilibrium` 20%. Final estimate 1.88%, inside the hard [1.63, 2.33] range Exhibit 4 requires.

> Dispersion is tight (0.70pp), so the choice moves the estimate by at most a few tenths of a point. The weighting still reflects which inputs fit the asset. Regime_adjusted gets 45%, as the method best matched to a late-cycle, inflationary backdrop for the most inflation-sensitive asset. Historical_erp gets 35%: it is built on the fund and index return series, so it correctly embeds roll drag rather than spot appreciation. Bl_equilibrium is cut to 20%, below its auto-blend share. Its premium comes from a CAPM equilibrium at a 0.27% ETF-size weight, which is a weak proxy for the commodity futures market and says more about covariance with an equity-heavy portfolio than about commodity returns. The result is 1.88%, inside [1.63, 2.33] and close to the 1.92% blend. Confidence is low, per the shared guidance for no-cash-flow assets and because only three thin candidates exist. At about 19.5% volatility, this implies an ex-ante Sharpe near 0.09. As key consideration 3 says, the case for holding commodities is an inflation-hedging case, especially in this regime, not a return case. Portfolio construction should value it for that diversification rather than for the mean. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.63% | the most pessimistic available candidate is `historical_erp` at 1.63%, -0.25pp against the judged estimate. +1.44% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| **base** | 1.88% | The judge's estimate, 1.88%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 2.33% | the most optimistic available candidate is `bl_equilibrium` at 2.33%, +0.45pp against the judged estimate. Equilibrium excess return +2.14% at a 0.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |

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
- `DBC` (etf): 2006-03-31 to 2021-12-31, 190 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
