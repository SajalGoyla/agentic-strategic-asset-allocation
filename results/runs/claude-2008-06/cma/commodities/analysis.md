# Commodities — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.95%** over 3 years, nominal, against expected volatility of 19.05%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 85%, `regime_adjusted` 15%). The 3 available candidates span 6.41%–10.03% (3.61pp), described as **moderate** dispersion.

## 2. The asset class

**Commodities** (real assets), tracked by `DBC` against DBIQ Optimum Yield Diversified Commodity.

- **Macro sensitivity:** Growth (+), Rates (0), Inflation (++), Dollar (-)
- **Primary valuation lens:** no cash flow: spot prices (`DCOILWTICO`, `DCOILBRENTEU`, `PCOPPUSDM`) plus the collateral rate (`DTB3`)
- **Return history from** 1984-02-29 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at medium confidence (0.50). Exhibit 4 would normally tilt toward regime-adjusted methods in a recession. For commodities that candidate is unusually weak. Its 12.53% conditional excess rests on only 14 recession months, which is why its credibility weight is 0.19. Those months are essentially the 1990-91 and 2001 episodes, and their three-year forward windows are dominated by the 2002-05 start of the commodity upcycle from depressed price levels. Today's recession signal arrives with crude near record highs and energy as the inflation driver, not as a casualty. A growth contraction (-0.59) is a demand headwind for an energy-heavy index whose return is largely an oil position. With Black-Litterman unavailable, I keep a small regime weight in deference to the framework and the stagflation angle. I do not let a thin, starting-point-dependent sample drive the number.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 62.90% | 15.37% | 3.07 | 17.55 | -1.9% | -1.9% | 75% |
| 3y (36m) | 28.91% | 18.18% | 1.27 | 2.57 | -11.4% | -9.9% | 64% |
| 5y (60m) | 26.44% | 18.54% | 1.20 | 2.30 | -12.6% | -9.9% | 63% |
| 10y (120m) | 16.99% | 21.35% | 0.69 | 1.15 | -35.2% | -16.6% | 57% |
| since_1990 (221m) | 7.31% | 19.01% | 0.25 | 0.40 | -51.6% | -16.6% | 55% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| gold | +0.31 | cash | -0.10 |
| emerging_markets | +0.21 | reits | -0.07 |
| intl_sovereigns | +0.17 | short_treasuries | -0.04 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> There is no yield or earnings anchor, so cheap/expensive must be read from substitutes: the spot level, the curve shape and the collateral rate. All three argue against the upper candidate. Spot crude, copper and the index itself have had a parabolic run: 62.9% over 1y and 28.9% a year over 3y, versus 7.3% since 1990. The collateral leg is only 1.64% (DTB3), far below the 4-6% bills that padded commodity index returns in earlier decades. Total return is spot plus roll plus collateral. At extreme prices, the near-term spot contribution is more likely to mean-revert than extend. Roll yield is the swing factor even with DBC's optimum-yield contract selection. Contango drag is the base case once inventories rebuild in a demand slowdown. The historical candidate is built from the fund's return series, not spot oil or copper appreciation, so it does not carry the spot-proxy overstatement. It is the cleaner anchor. Even it embeds a 1990-2008 sample that ends on a boom, so I treat 6.41% as already generous rather than conservative.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.4401 | +0.803 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.2370 | +0.828 | price against its 10-month moving average |
| mean_reversion | +0.8198 | -0.794 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.4401 | +1.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite (+0.36) is bullish only because of the technical block: momentum +0.80, trend +0.83 and relative momentum ranked first of 18. Those describe the run already earned, not the 3-year forward return. The mean-reversion signal (-0.79) is the one aimed at a multi-year horizon, and it flags the 36-month run as stretched. Every macro alignment signal is near zero. The measured correlations of this asset with growth, inflation and policy scores are too weak to confirm direction, despite its nominal inflation (++) sensitivity. I therefore hedge against the momentum signals rather than follow them. That is a further reason to stay near the low end of the range.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.0711 | -0.042 | correlation with the growth score (+0.07) times its level today (-0.59) |
| inflation_alignment | -0.0188 | +0.002 | correlation with the inflation score (-0.02) times its level today (-0.10) |
| monetary_policy_alignment | +0.0204 | +0.006 | correlation with the monetary_policy score (+0.02) times its level today (+0.27) |
| financial_conditions_alignment | -0.0027 | +0.002 | correlation with the financial_conditions score (-0.00) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.05%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.41% | 0.31 | 85% | +4.77% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 10.03% | 0.40 | 15% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.53% a year (all months +7.42%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to real_assets |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to real_assets |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 8.46% | 0.36 | — | Confidence-weighted average of 2 methods: historical_erp 43%, regime_adjusted 57%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 85%, `regime_adjusted` 15%. Final estimate 6.95%, inside the hard [6.41, 10.03] range Exhibit 4 requires.

> Final estimate 6.95%: 85% historical_erp (6.41%) and 15% regime_adjusted (10.03%), against an auto-blend of 8.46%. The auto-blend gives the regime candidate 57% because its stated confidence (0.40) exceeds the historical one (0.31). That confidence takes no view on its tiny 14-month sample or on the fact that its forward windows began from cheap prices, unlike today. The historical candidate uses the fund's own return history, which respects key consideration 2: spot price appreciation is not this asset's return, and roll plus a 1.64% collateral rate decide it. Consideration 3 frames commodities as a hedging asset with an ex-ante Sharpe near 0.09. That points below the whole range, so the hard constraint binds and the result sits deliberately near the floor; the implied Sharpe is about 0.28 at 19.05% volatility. Consideration 4 means this is largely an oil position entering a growth contraction at record crude prices. Consideration 5 means there is no valuation anchor to justify a higher number. Gold and commodities guidance asks for modest confidence, so confidence is low. Portfolio construction should value this asset for its inflation-hedge and diversification role, not its return. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.41% | the most pessimistic available candidate is `historical_erp` at 6.41%, -0.54pp against the judged estimate. +4.77% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 6.95% | The judge's estimate, 6.95%, by custom blend across 3 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.03% | the most optimistic available candidate is `regime_adjusted` at 10.03%, +3.08pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.53% a year (all months +7.42%); credibility weight 0.19, plus 1.64% T-bill. |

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
- `DBC` (etf): 2006-03-31 to 2008-05-31, 27 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
