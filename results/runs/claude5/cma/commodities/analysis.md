# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.54%** over 3 years, nominal, against expected volatility of 19.20%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 45%, `bl_equilibrium` 35%, `regime_adjusted` 20%). The 4 available candidates span 6.06%–7.53% (1.46pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle with stagflationary risk at only medium confidence (0.50). Flat growth, above-trend inflation and restrictive real rates are the one environment where a commodity basket earns its place, because inflation is its strongest exposure in the universe. Exhibit 4 tilts late cycle toward regime-adjusted methods, but the regime candidate adds little here. Its late-cycle forward excess return (+3.35%) is almost identical to its own unconditional figure (+3.21%), so the regime label barely changes the forecast. Most of its 1.06pp gap over historical_erp comes from the different forward-window sample, not from the regime. With regime confidence only medium and a 20-30% recession probability, I give regime_adjusted 20%, below its auto-blend share of 31%. A recession would hit energy-heavy demand hard, the downside of a crude-dominated basket (consideration 4).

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

> Commodities have no yield and no earnings, so there is no valuation anchor (consideration 5). The two cash-flow methods and the yield builder are correctly unavailable and carry no weight. The only usable valuation-like information is the curve and spot path. A 31.7% one-year gain and 12% over three years mean spot has already moved a long way, and the -0.37 mean-reversion signal flags that stretch. Spot strength is not this asset's return (consideration 2). The forward return is collateral (the 4.22% T-bill) plus spot change plus roll, and over long stretches the roll has dominated. DBC's optimum-yield rule reduces contango drag but does not remove it. The historical_erp candidate is built from the fund/index total-return series since 1990, so roll is already embedded, and I treat it as the most honest anchor. I did not lean on the strong recent windows (8.6% over 10y, 11.6% over 5y), which reflect an inflation episode rather than a durable premium.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.4428 | +0.719 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.033 | price against its 10-month moving average |
| mean_reversion | +0.3893 | -0.374 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.4428 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The +0.30 composite is driven almost entirely by momentum. Relative momentum is +1.00 (top of 18) and 12-1 momentum is +0.72, offset by mean reversion at -0.37 and a flat trend at -0.03. The macro alignment signals are near zero, so the measured dimension exposures give no directional support beyond the regime_fit of +0.19. Commodity momentum is real but decays well within a 3-year horizon, and a stretched three-year run argues for some giveback. I therefore treat the signals as permission to sit modestly above the equilibrium floor, not as a reason to go to the top of the range. The blend sits slightly below the auto-blend, hedging against the momentum reading.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0054 | +0.191 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.1892 | +0.014 | correlation with the growth score (+0.19) times its level today (+0.07) |
| inflation_alignment | -0.0558 | +0.019 | correlation with the inflation score (-0.06) times its level today (-0.33) |
| monetary_policy_alignment | +0.1857 | -0.053 | correlation with the monetary_policy score (+0.19) times its level today (-0.29) |
| financial_conditions_alignment | +0.2897 | +0.021 | correlation with the financial_conditions score (+0.29) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.20%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.47% | 0.50 | 45% | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 7.53% | 0.40 | 20% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.35% a year (all months +3.21%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 6.06% | 0.40 | 35% | Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 6.67% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 45%, `bl_equilibrium` 35%, `regime_adjusted` 20%. Final estimate 6.54%, inside the hard [6.06, 7.53] range Exhibit 4 requires.

> Dispersion is tight (6.06-7.53%, 1.46pp), so the choice matters at the margin. The guidance for gold and commodities is to keep confidence modest, since the remaining candidates are weaker than for cash-flow assets.

The weights are 45% historical_erp, 35% bl_equilibrium and 20% regime_adjusted, giving 6.54%. That is 2.32pp of excess over the 4.22% T-bill and an ex-ante Sharpe of about 0.12 at 19.2% volatility.

- **historical_erp (45%)** is the anchor. It comes from the fund/index total-return history, so it already nets roll costs, the trap consideration 2 warns about.
- **bl_equilibrium (35%)** is held up despite its proxy weight (DBC's 0.1% share of ETF AUM). Its 1.84% excess, Sharpe about 0.10, matches the near-0.09 ex-ante Sharpe consideration 3 cites for this asset.
- **regime_adjusted (20%)** is cut from 31%. Its regime premium barely differs from its own unconditional figure, and the regime call is only medium confidence.

Consideration 3 drives the framing. Commodities belong in the portfolio as the strongest inflation hedge in a late-cycle, stagflation-risk environment, not as a return engine. The estimate should not be pushed up on the back of a 31.7% trailing year. Consideration 4 also applies: the basket is largely an oil position, so the 19.2% volatility and the recession tail are crude risk.

The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.06% | the most pessimistic available candidate is `bl_equilibrium` at 6.06%, -0.48pp against the judged estimate. Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 6.54% | The judge's estimate, 6.54%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.53% | the most optimistic available candidate is `regime_adjusted` at 7.53%, +0.99pp against the judged estimate. After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.35% a year (all months +3.21%); credibility weight 0.69, plus 4.22% T-bill. |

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
