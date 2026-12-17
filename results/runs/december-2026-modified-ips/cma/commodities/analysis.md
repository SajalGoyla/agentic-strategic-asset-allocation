# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.78%** over 3 years, nominal, against expected volatility of 19.20%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 30%, `regime_adjusted` 35%, `bl_equilibrium` 35%). The 4 available candidates span 4.82%–6.53% (1.70pp), described as **tight** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle, but only at low confidence (0.40), with a 25-40% recession probability over the horizon. For commodities that combination is two-sided. Late-cycle inflation pressure and tight supply have historically favoured the asset. The transition into recession is where it suffers most, because demand-driven crude drawdowns hit an energy-heavy index hard; Key consideration 4 is that DBC is largely an oil position. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. No valuation method exists here, so the tilt falls on regime_adjusted. One caveat: that candidate, and the regime_fit signal, condition on past 'expansion' months rather than late-cycle. The input does not match today's label. Its direction (-0.49% forward excess against +3.21% unconditional) is still consistent with what a late-cycle-to-slowdown path usually means for commodity carry and spot. I therefore keep it at a modest overweight rather than its stated 0.40 confidence share, and do not lean on it harder.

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

> Key consideration 5 applies directly: commodities have no yield and no earnings, so there is no valuation anchor. That is why inverse_gordon, implied_erp_cape, survey_consensus and yield_building_block are correctly unavailable, and I do not try to substitute for them. The closest substitutes are curve shape, inventories and marginal cost. None of these is in the candidate set, so valuation cannot tilt the estimate either way. Key considerations 1 and 2 matter for reading historical_erp. Its 2.25% excess is taken from the fund's spliced total-return history, not from spot oil or copper. It therefore already nets roll yield and should not be inflated by recent spot strength. However, the 1990-2026 sample contains the 2000s supercycle and backwardated curves. The post-2006 contango era earned much less. For that reason I underweight historical_erp relative to its 0.50 confidence. The recent 1-year return of 31.65% is spot- and roll-driven momentum, not evidence of a higher forward premium.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.4428 | +0.719 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.033 | price against its 10-month moving average |
| mean_reversion | +0.3893 | -0.374 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.4428 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite of +0.25 is almost entirely technical. Relative momentum ranks first of 18 and 12-1 momentum is strong. Against that, mean reversion is -0.37 after a stretched 36-month run, and trend is flat. The macro alignment signals are all near zero, so the fundamental read gives no directional support. Momentum argues for not cutting to the regime_adjusted floor. The 3-year horizon is long enough for 12-month momentum to decay and for the mean-reversion signal to matter. I therefore treat the signals as roughly offsetting. The final figure sits just below the auto-blend, which hedges against a reversal of the recent run rather than chasing it.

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
| `historical_erp` | 6.53% | 0.50 | 30% | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.82% | 0.40 | 35% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.11% | 0.40 | 35% | Equilibrium excess return +1.83% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 5.87% | 0.44 | — | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 30%, `regime_adjusted` 35%, `bl_equilibrium` 35%. Final estimate 5.78%, inside the hard [4.82, 6.53] range Exhibit 4 requires.

> Dispersion is tight (1.70pp), so the choice moves the estimate by only a fraction of a point. The custom blend puts 35% each on regime_adjusted (4.82) and bl_equilibrium (6.11) and 30% on historical_erp (6.53), giving 5.78%. That is slightly below the 5.87% auto-blend. I trim historical_erp because its sample is flattered by the supercycle era, when roll yield was more favourable than today's contango-prone structure. I modestly lift regime_adjusted because Exhibit 4 favours it in late cycle and the recession probability is material. Its conditioning on 'expansion' months, not late-cycle, is a known mismatch and is why it is not weighted more heavily. BL_equilibrium is a reasonable CAPM anchor, but it rests on a 0.1% ETF-AUM weight, which is a thin proxy. At 19.2% volatility, 5.78% implies an excess of about 1.5% over the 4.28% T-bill and an ex-ante Sharpe near 0.08. That is consistent with Key consideration 3: commodities belong in the portfolio as an inflation hedge with the strongest inflation sensitivity in the universe, not as a return source. Confidence is low because there is no valuation anchor, the regime call is itself low-confidence, and the asset is roll- and oil-dominated. The governing IPS (config/ips.yaml) is ratified, and this estimate is made under it.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.82% | the most pessimistic available candidate is `regime_adjusted` at 4.82%, -0.96pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 5.78% | The judge's estimate, 5.78%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.53% | the most optimistic available candidate is `historical_erp` at 6.53%, +0.75pp against the judged estimate. +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- **The governing IPS (v0.3) is ratified.**
