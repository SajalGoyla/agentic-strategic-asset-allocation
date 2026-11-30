# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.12%** over 3 years, nominal, against expected volatility of 19.13%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 45%, `regime_adjusted` 30%, `bl_equilibrium` 25%). The 4 available candidates span 1.23%–3.38% (2.15pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion at medium confidence (0.50), with a flat curve, a goods-sector soft patch and a 20-30% recession probability, so late-cycle risk is live. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. No valuation method exists for commodities, so the late-cycle tilt can only go to regime_adjusted. I give it 0.30, close to its auto-blend share and not more, for two reasons. First, its -1.37% forward excess return after expansion months leans heavily on 2011-2015, when the commodity supercycle unwound, a single episode rather than a repeatable regime effect. Second, the credibility weight is already 0.69. Commodities are strongly pro-inflation and pro-growth, and a late-cycle inflation score of +0.52 is the textbook setting in which they have historically held up. That argues against leaning fully on the bearish regime figure.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 11.84% | 13.30% | 0.75 | 1.25 | -7.8% | -6.0% | 58% |
| 3y (36m) | 1.20% | 12.38% | 0.03 | 0.04 | -18.6% | -9.8% | 53% |
| 5y (60m) | -2.31% | 14.87% | -0.15 | -0.20 | -30.9% | -12.6% | 52% |
| 10y (120m) | -3.97% | 16.10% | -0.20 | -0.26 | -60.0% | -14.6% | 48% |
| since_1990 (360m) | 1.38% | 19.07% | 0.03 | 0.04 | -71.1% | -25.1% | 51% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| hy_corporates | +0.63 | long_treasuries | -0.46 |
| emerging_markets | +0.61 | intermediate_treasuries | -0.36 |
| intl_developed | +0.59 | short_treasuries | -0.14 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 5 applies: commodities have no yield and no earnings, so there is no cash-flow anchor. That is why inverse_gordon, implied_erp_cape and yield_building_block are correctly unavailable, and I do not try to substitute for them. The closest substitutes are curve shape (roll yield), inventories and marginal cost. None of these is quantified in the candidates, so I cannot tilt on valuation; I treat valuation as neutral and say so. On key considerations 1 and 2: the historical_erp and regime_adjusted figures are built from the fund/index total-return series, not spot oil or copper. They therefore already include roll drag and collateral, and I make no further roll adjustment, which would subtract it twice. The 10-year return of -3.97% and the 60% drawdown show how damaging contango-heavy periods have been. DBC's optimum-yield rule reduces that drag but does not remove it.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0620 | +0.034 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0470 | +0.134 | price against its 10-month moving average |
| mean_reversion | +0.0582 | +0.125 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0620 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.03, effectively neutral, and the macro alignments are all near zero. That is notable for an asset whose nominal sensitivity is Inflation (++): the measured correlation with the inflation score is slightly negative over the sample. In other words, the hedge has not paid off reliably against our inflation measure, which argues against an upward tilt. Trend (+0.13) and mean reversion (+0.13) are mildly positive after a weak 5-year run. Relative momentum (-0.56) ranks commodities near the bottom of the 18 assets. Taken together, the signals neither confirm the higher bl_equilibrium figure nor the low regime figure. That supports staying near the centre of the range, slightly below the auto-blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0014 | +0.050 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1442 | -0.036 | correlation with the growth score (-0.14) times its level today (+0.25) |
| inflation_alignment | -0.0580 | -0.030 | correlation with the inflation score (-0.06) times its level today (+0.52) |
| monetary_policy_alignment | -0.0084 | -0.001 | correlation with the monetary_policy score (-0.01) times its level today (+0.11) |
| financial_conditions_alignment | +0.1972 | +0.047 | correlation with the financial_conditions score (+0.20) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.13%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 2.02% | 0.50 | 45% | +0.48% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 1.23% | 0.40 | 30% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -1.37% a year (all months +2.02%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 3.38% | 0.40 | 25% | Equilibrium excess return +1.84% at a 0.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 2.20% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 45%, `regime_adjusted` 30%, `bl_equilibrium` 25%. Final estimate 2.12%, inside the hard [1.23, 3.38] range Exhibit 4 requires.

> The final estimate is 2.12%, a custom blend of historical_erp 0.45, regime_adjusted 0.30 and bl_equilibrium 0.25. It sits just below the 2.20% auto-blend and inside the [1.23, 3.38] range. Dispersion is tight at 2.15pp, so the choice of weights matters little. My adjustments move weight between the three methods rather than away from the blend.

historical_erp gets the most weight. It uses 30 years of the index's own total return, so roll and collateral are included (key consideration 2). Its long sample also covers several inflation episodes, which is exactly the hedging environment in which this asset is held.

bl_equilibrium is cut from 0.31 to 0.25. Its 1.84% premium is a CAPM covariance with an equity-heavy ETF market proxy at a 0.2% weight. That makes it a statement about equity beta, not about commodity fundamentals, and the measured macro alignments do not support its being the highest candidate.

regime_adjusted keeps roughly its blend share. The late-cycle regime argues for it, but its sample is dominated by one post-2011 bust.

The resulting excess return over the 1.54% T-bill is about 0.6pp at 19.1% volatility, an ex-ante Sharpe near 0.03 (key consideration 3). The return case is weak; the asset belongs in the portfolio as an inflation and oil-shock hedge, given that much of its variance is crude (key consideration 4). Confidence is low, as the guidance for no-cash-flow assets requires. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.23% | the most pessimistic available candidate is `regime_adjusted` at 1.23%, -0.89pp against the judged estimate. After the 132 past months labelled expansion, excess returns over the next 3 years averaged -1.37% a year (all months +2.02%); credibility weight 0.69, plus 1.54% T-bill. |
| **base** | 2.12% | The judge's estimate, 2.12%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 3.38% | the most optimistic available candidate is `bl_equilibrium` at 3.38%, +1.26pp against the judged estimate. Equilibrium excess return +1.84% at a 0.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |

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
- `DBC` (etf): 2006-03-31 to 2019-12-31, 166 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
