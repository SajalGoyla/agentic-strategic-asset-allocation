# Short-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.65%** over 3 years, nominal, against expected volatility of 1.69%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 5 available candidates span 4.28%–5.13% (0.86pp), described as **tight** dispersion.

## 2. The asset class

**Short-Term Treasuries** (fixed income), tracked by `SHY` against ICE US Treasury 1-3 Year.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS1`, `DGS2`, `DGS3`); carry is almost the whole return
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at low confidence (0.40): restrictive real rates, monetary_policy at -0.32, and a 25-40% recession probability. For a 1-3 year Treasury sleeve this matters through the expected short-rate path. In a late-cycle turn the Fed eases, which is Key consideration 5. Over a 3-year horizon longer than the sleeve's ~1.9-year duration, the early price gain from falling rates is partly given back as coupons and maturities roll into lower yields. That argues for shading slightly below the starting yield, not above it. The regime_adjusted candidate (5.04) conditions on months labelled 'expansion', not on today's late-cycle call. Its conditioning does not match the stage-1 regime, so I give it zero weight. Its premium (+0.79% vs +0.68% unconditional) is also too close to the unconditional figure to carry independent information.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 1.70% | 1.34% | -1.52 | -1.62 | -0.5% | -0.5% | 83% |
| 3y (36m) | 3.79% | 1.60% | -0.37 | -0.46 | -0.6% | -0.6% | 81% |
| 5y (60m) | 2.02% | 2.09% | -0.95 | -1.08 | -4.9% | -1.4% | 67% |
| 10y (120m) | 1.77% | 1.65% | -0.45 | -0.56 | -5.4% | -1.4% | 63% |
| since_1990 (443m) | 3.64% | 1.77% | 0.53 | 0.87 | -5.4% | -1.4% | 73% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.85 | commodities | -0.26 |
| long_treasuries | +0.69 | us_small_cap | +0.05 |
| intl_sovereigns | +0.66 | us_value | +0.07 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.7100 | +0.706 | DGS2: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The yield level is the valuation lens here, and it is attractive. The yield_level signal is +0.71, with DGS2 high against its own history. Carry is the return (Key consideration 1). The mean of DGS1/2/3 is 4.70%, against a 4.28% T-bill, so the front end slopes upward. Roll-down is therefore positive rather than a drag (Key consideration 4), and the starting yield is a sound anchor with no credit loss to net out. historical_erp (5.13) is a 1990-2026 average earned during a secular fall in yields. It embeds capital gains that cannot repeat from today's starting point, so I give it zero weight. bl_equilibrium (4.28) is a CAPM artefact: a ~0 premium for a market-portfolio hedge at a 1.7% ETF weight. It is not a valuation view, but it is a useful floor that equals cash carry. I use it at a small weight to represent reinvestment risk, not as a co-equal estimate.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0160 | -0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0066 | -0.026 | price against its 10-month moving average |
| mean_reversion | +0.1122 | -0.487 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0160 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Composite +0.22, driven almost entirely by yield_level (+0.71). The macro alignment signals are all near zero, consistent with the asset's tiny factor exposures. mean_reversion is -0.49: the 36-month return of 3.79% follows a weak 2021-22 base and partly reflects the move into a high-carry regime. For a carry asset this is mostly noise, not a forecast of price loss. regime_fit is -0.22, but it is again keyed to 'expansion' months. Signals confirm that the yield anchor is sound. Nothing argues for going above the starting yield, and the small shading toward cash reflects the late-cycle reinvestment risk.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0005 | -0.220 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.3066 | -0.022 | correlation with the growth score (-0.31) times its level today (+0.07) |
| inflation_alignment | +0.1959 | -0.034 | correlation with the inflation score (+0.20) times its level today (-0.17) |
| monetary_policy_alignment | -0.0678 | +0.022 | correlation with the monetary_policy score (-0.07) times its level today (-0.32) |
| financial_conditions_alignment | -0.0370 | +0.001 | correlation with the financial_conditions score (-0.04) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (1.69%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.13% | 0.30 | — | +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 5.04% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.79% a year (all months +0.68%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.28% | 0.40 | 15% | Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.71% | 0.80 | 85% | 4.70% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 4.73% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 4.65%, inside the hard [4.28, 5.13] range Exhibit 4 requires.

> Tight dispersion (0.86pp) is expected for a short Treasury sleeve. The decision is how far to trust the starting yield, and here it is the strongest candidate (confidence 0.80) at a horizon near duration. I weight yield_building_block 85% and bl_equilibrium 15%, giving 4.65%, slightly below the 4.73% auto-blend. Specific reason for departing from the pure yield figure: the 3-year horizon exceeds the ~1.9-year duration. With late-cycle conditions and a 25-40% recession probability, a falling short-rate path would lower reinvestment yields in years 2-3. The modest weight on the cash-carry anchor (4.28%) prices that in without over-forecasting cuts. I excluded historical_erp, which is inflated by the 1990-2026 secular yield decline, and regime_adjusted, which is conditioned on expansion months rather than the stage-1 late-cycle call. Flags for downstream portfolio construction: (1) With volatility of only 1.69%, even a small premium over T-bills gives this sleeve one of the highest ex-ante Sharpe ratios in the universe. Return-optimised PC methods will tend to crowd into it; treat that as an arithmetic artefact of low volatility, not as a strong return view. Shading to 4.65% trims, but does not remove, that tilt. (2) The sleeve is a near-substitute for cash and highly correlated with it; large weights in both amount to one position. Governing IPS (config/ips.yaml) status: ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.28% | the most pessimistic available candidate is `bl_equilibrium` at 4.28%, -0.37pp against the judged estimate. Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 4.65% | The judge's estimate, 4.65%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.13% | the most optimistic available candidate is `historical_erp` at 5.13%, +0.48pp against the judged estimate. +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Carry is the return.** With duration near two years, price change is a small share of total return over a three-year horizon. The starting yield plus roll-down is close to the whole estimate, which makes this one of the most reliable CMAs in the universe.
2. **Watch the Sharpe ratio it implies.** On our inputs this asset has the highest ex-ante Sharpe of all eighteen - about 0.52 against 0.39 for the next best - because a small term premium divided by 1.7% volatility is a large ratio. That is arithmetically correct and it makes every return-optimised PC method crowd into it. Flag it in your rationale so the downstream agents are not surprised.
3. **It is a near-substitute for cash.** High correlation with `cash` and little independent diversification value. A portfolio holding large weights in both is holding one position.
4. **Roll-down matters when the curve slopes up.** A 3-year bond held for a year becomes a 2-year bond and is repriced at a lower yield, adding return beyond the coupon. An inverted curve reverses that, so the sign of the roll depends on the curve shape today.
5. **Reinvestment risk, not price risk, is the exposure.** Falling short rates hurt this sleeve over a 3-year horizon even though they raise its price today.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
