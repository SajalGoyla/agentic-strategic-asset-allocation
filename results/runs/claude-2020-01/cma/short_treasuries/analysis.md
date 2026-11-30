# Short-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.44%** over 3 years, nominal, against expected volatility of 1.63%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 5 available candidates span 1.43%–2.83% (1.40pp), described as **tight** dispersion.

## 2. The asset class

**Short-Term Treasuries** (fixed income), tracked by `SHY` against ICE US Treasury 1-3 Year.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS1`, `DGS2`, `DGS3`); carry is almost the whole return
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 view is a mature expansion that 2019 policy easing has prolonged, with medium confidence and a 20-30% recession probability. Exhibit 4 tilts late-cycle judgments toward valuation and regime methods. For a 1-3 year Treasury sleeve, the valuation method is the starting yield. The regime_adjusted candidate (2.48%) averages the three years after past expansion months, and most of those windows sit inside the 1990-2020 secular fall in yields, so it carries the same tailwind as the historical premium. If the late-cycle risk turns into Fed cuts, the sleeve would gain a little in price. With duration near 2 years against a 3-year horizon, that gain is largely given back as coupons and maturities are reinvested at lower short rates (Key consideration 5). The regime view therefore does not justify moving materially above carry. Rate cuts are a reinvestment risk for this asset, not a source of upside.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.38% | 1.08% | 1.19 | 2.86 | -0.1% | -0.1% | 75% |
| 3y (36m) | 1.69% | 0.97% | 0.07 | 0.12 | -0.9% | -0.3% | 64% |
| 5y (60m) | 1.27% | 0.97% | 0.24 | 0.41 | -0.9% | -0.5% | 62% |
| 10y (120m) | 1.09% | 0.84% | 0.65 | 1.22 | -0.9% | -0.5% | 64% |
| since_1990 (360m) | 4.07% | 1.72% | 0.84 | 1.54 | -1.6% | -1.1% | 75% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.78 | us_value | -0.36 |
| long_treasuries | +0.60 | us_small_cap | -0.33 |
| ig_corporates | +0.55 | us_large_cap | -0.31 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.4100 | -0.195 | DGS2: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Carry is almost the whole return (Key consideration 1). The mean of DGS1, DGS2 and DGS3 is 1.42%, which is below the 1.54% T-bill. The front of the curve is flat to inverted out to 3 years, so roll-down is zero to slightly negative (Key consideration 4). The yield_building_block figure of 1.43% includes no roll and needs no upward adjustment for it. Credit loss is zero for Treasuries and the variance add-back is negligible at this volatility. The yield_level signal (-0.20) puts the 2-year yield low against its own history, and a low starting yield predicts low bond returns over a horizon near duration. The historical_erp candidate (2.83%) embeds a +1.29% term premium earned while yields fell for three decades. That is not repeatable from a 1.4% starting point, so I give it zero weight. I drop regime_adjusted for the same reason.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0318 | +0.118 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0091 | -0.064 | price against its 10-month moving average |
| mean_reversion | +0.0506 | +0.267 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0318 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.18 and points the same way as the low-yield candidates. Macro alignments are all near zero, which fits the asset's small factor exposures. Regime_fit is -0.38: short Treasuries have historically lagged their unconditional mean in expansions. Relative momentum is weak (-0.78) because risk assets have outrun this sleeve. Mean reversion (+0.27) and 12-1 momentum (+0.12) reflect the 3.4% 1-year return from 2019's rally. That rally is a one-off repricing and has already pulled yields down to the levels that now cap forward returns. The signals therefore support the bottom of the candidate range and give no reason to move toward the historical figures.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0009 | -0.381 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1378 | -0.034 | correlation with the growth score (-0.14) times its level today (+0.25) |
| inflation_alignment | -0.0085 | -0.004 | correlation with the inflation score (-0.01) times its level today (+0.52) |
| monetary_policy_alignment | -0.0512 | -0.005 | correlation with the monetary_policy score (-0.05) times its level today (+0.11) |
| financial_conditions_alignment | -0.1862 | -0.044 | correlation with the financial_conditions score (-0.19) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (1.63%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 2.83% | 0.30 | — | +1.29% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 2.48% | 0.25 | — | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.86% a year (all months +1.12%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.49% | 0.40 | 15% | Equilibrium excess return -0.05% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 1.43% | 0.80 | 85% | 1.42% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 1.84% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 1.44%, inside the hard [1.43, 2.83] range Exhibit 4 requires.

> I anchor on yield_building_block at 85% weight, following the fixed-income guidance that the starting yield is the strongest single predictor at a horizon near duration. I add Black-Litterman at 15% (1.49%) as an independent cross-check, which lands almost on the same number. The result is 1.44%. I set historical_erp and regime_adjusted to zero because both are inflated by the 1990-2020 secular decline in yields. I leave out the auto-blend for the same reason, since it gives those two methods 31% of its weight on their own confidence scores and reaches 1.84%. That figure would overstate expected carry by about 40bp. Dispersion is tight (1.40pp), and for a near-mechanical asset the remaining gap reflects stale historical inputs rather than genuine disagreement.

Key consideration 2 needs restating for this date. At 1.44% against a 1.54% T-bill and 1.63% volatility, the implied ex-ante Sharpe is about -0.06, not the 0.52 seen in other runs. Downstream return-optimised PC methods should therefore not crowd into this sleeve. They should find it weakly dominated by cash, which has a higher yield, lower volatility and very high correlation with it.

Key consideration 3 still holds: this sleeve and cash are effectively one position and should not be read as diversification. Its role is liquidity and modest recession protection, not return.

Confidence is medium_high rather than high. The main uncertainty is the path of short rates for reinvestment, given a 20-30% recession probability.

The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.43% | the most pessimistic available candidate is `yield_building_block` at 1.43%, -0.01pp against the judged estimate. 1.42% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| **base** | 1.44% | The judge's estimate, 1.44%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 2.83% | the most optimistic available candidate is `historical_erp` at 2.83%, +1.39pp against the judged estimate. +1.29% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `SHY` (etf): 2002-08-31 to 2019-12-31, 209 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
