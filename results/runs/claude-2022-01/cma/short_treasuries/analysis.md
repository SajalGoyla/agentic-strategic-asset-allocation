# Short-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.11%** over 3 years, nominal, against expected volatility of 1.61%. Judge confidence **medium_high**, selection by **single method** (`yield_building_block` 100%). The 5 available candidates span 0.12%–1.46% (1.34pp), described as **tight** dispersion.

## 2. The asset class

**Short-Term Treasuries** (fixed income), tracked by `SHY` against ICE US Treasury 1-3 Year.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS1`, `DGS2`, `DGS3`); carry is almost the whole return
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The late-cycle label with an inflation squeeze and imminent Fed tightening matters for this sleeve mainly through the path of short rates. A sharp sell-off at the 1-3 year point has already pushed the starting yield up. With duration near 1.9 years and a 3-year horizon, the price loss from further hikes is largely recovered within the horizon by reinvesting at higher yields. That makes the starting yield a better guide than any regime average. regime_adjusted (1.43%) draws its 88 late-cycle months from a 1990-2021 sample dominated by secular yield declines, when late-cycle episodes were followed by easing and capital gains. A tightening cycle starting from near-zero rates is a poor match for that history, so I give it no weight. Recession odds of 15-25% are the main upside risk to the estimate: cuts would lift prices but cut reinvestment yields, so over three years the net effect is small (consideration 5).

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -0.72% | 0.47% | -1.63 | -1.64 | -0.7% | -0.3% | 33% |
| 3y (36m) | 1.88% | 1.19% | 0.96 | 2.73 | -0.7% | -0.3% | 58% |
| 5y (60m) | 1.47% | 1.06% | 0.41 | 0.83 | -0.9% | -0.3% | 58% |
| 10y (120m) | 0.95% | 0.91% | 0.43 | 0.83 | -0.9% | -0.5% | 60% |
| since_1990 (384m) | 3.88% | 1.71% | 0.84 | 1.56 | -1.6% | -1.1% | 74% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.79 | us_value | -0.47 |
| long_treasuries | +0.66 | us_small_cap | -0.43 |
| cash | +0.44 | us_large_cap | -0.39 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.1500 | -0.165 | DGS2: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Carry is the return (consideration 1). The mean of DGS1, DGS2 and DGS3 is 1.09%, essentially zero credit loss and a negligible variance add-back, giving 1.11%. In January 2022 the 1-3 year curve slopes steeply upward, roughly from 0.8% at 1 year to 1.4% at 3 years. Roll-down is therefore positive (consideration 4), but the market's priced path of hikes offsets it over the horizon, so I make no explicit roll-down add-on. On its own history the yield is still low (yield_level -0.17). historical_erp (1.46%) is structurally inapplicable at this point: its +1.27% excess return reflects price gains from three decades of falling yields that cannot repeat from a 1% starting yield. bl_equilibrium (0.12%) is a CAPM artefact. A hedge asset with a 2% ETF weight gets a near-zero or negative implied premium, so the 0.12% says little about Treasury carry. I set both to zero rather than let the auto-blend average them in.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0050 | -0.551 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0052 | -0.614 | price against its 10-month moving average |
| mean_reversion | +0.0562 | +0.174 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0050 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The bearish technical signals, trend -0.61 and momentum -0.55, reflect the repricing of the front end in late 2021 and early 2022 ahead of liftoff. That repricing is already captured in the higher starting yield the building block uses, so it confirms the yield-based method rather than arguing for a lower number. Mean reversion (+0.17) and a slightly positive regime fit (+0.06) offset part of it. The macro alignment signals are near zero, as expected for a sleeve whose exposure is to the path of the policy rate. The composite of -0.17 points in the same direction as choosing the starting yield over the higher historical candidates. It does not justify going below the yield, because further hikes are reinvested within the horizon.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0001 | +0.055 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.2836 | +0.003 | correlation with the growth score (-0.28) times its level today (-0.01) |
| inflation_alignment | +0.1088 | -0.021 | correlation with the inflation score (+0.11) times its level today (-0.19) |
| monetary_policy_alignment | -0.1212 | -0.002 | correlation with the monetary_policy score (-0.12) times its level today (+0.02) |
| financial_conditions_alignment | -0.3403 | -0.025 | correlation with the financial_conditions score (-0.34) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (1.61%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 1.46% | 0.30 | — | +1.27% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 1.43% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.32% a year (all months +1.12%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 0.12% | 0.40 | — | Equilibrium excess return -0.07% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 1.11% | 0.80 | 100% | 1.09% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 0.99% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **single method** — `yield_building_block` 100%. Final estimate 1.11%, inside the hard [0.12, 1.46] range Exhibit 4 requires.

> I select yield_building_block alone at 1.11%. Its 0.80 confidence and its starting-yield anchor are the strongest single predictor for a bond held over a horizon near or beyond its duration. The estimate sits inside the [0.12, 1.46] range and slightly above the 0.99% auto-blend. The blend is pulled down by the structurally uninformative BL equilibrium, and the backward-looking historical and regime methods inflate it, so the gap between them is not a reason to blend. Downstream flags: (1) Implied Sharpe. Against today's 0.19% T-bill and 1.61% volatility the ex-ante Sharpe is about 0.57, among the highest in the universe (consideration 2). It is arithmetically correct, but it comes from a small term premium over very low volatility and will make return-optimised PC methods crowd into this sleeve. The current T-bill also understates cash returns over a hiking cycle, so the true premium over cash is smaller than it looks. (2) This is a near-substitute for cash (consideration 3). Large weights in both are effectively one position. (3) The real exposure is reinvestment risk, not price risk (consideration 5). The governing IPS is ratified, so no draft caveat applies.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 0.12% | the most pessimistic available candidate is `bl_equilibrium` at 0.12%, -0.99pp against the judged estimate. Equilibrium excess return -0.07% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 1.11% | The judge's estimate, 1.11%, by single method across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 1.46% | the most optimistic available candidate is `historical_erp` at 1.46%, +0.35pp against the judged estimate. +1.27% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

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
- `SHY` (etf): 2002-08-31 to 2021-12-31, 233 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
