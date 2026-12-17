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

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 reads late-cycle with restrictive policy (monetary_policy -0.32) and a 25-35% recession probability. For a 1-3 year Treasury sleeve, the risk in that regime is reinvestment, not price (Key consideration 5). If the Fed cuts within the 3-year horizon, maturing paper rolls into lower yields. The short-duration price gain only partly offsets this, because duration (~1.9y) is shorter than the horizon. That argues for shading slightly below the starting yield, not above it. The regime_adjusted candidate (5.04) conditions on past 'expansion' months, while stage 1 calls today late-cycle. Its label does not match the macro view, so I gave it zero weight. Its 0.79% regime excess also comes mostly from 1990-2021 easing cycles. Exhibit 4's late-cycle tilt toward valuation methods maps, for a bond, onto the yield building block.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 1.70% | 1.34% | -1.52 | -1.62 | -0.5% | -0.5% | 83% |
| 3y (36m) | 3.79% | 1.60% | -0.37 | -0.46 | -0.6% | -0.6% | 81% |
| 5y (60m) | 2.01% | 2.09% | -0.95 | -1.08 | -4.9% | -1.4% | 67% |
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

> The valuation lens for this asset is the yield level, and carry is almost the whole return (Key consideration 1). The 4.70% mean of DGS1/DGS2/DGS3 sits well above the 4.28% T-bill, so the front of the curve slopes upward from bills. Roll-down is therefore modestly positive rather than negative (Key consideration 4). That roll is not large enough to justify going above the yield given the reinvestment risk. historical_erp (5.13) carries a 0.85% excess return earned during the 1990-2026 secular fall in yields. That capital gain cannot repeat from a starting point where yields are in the upper part of their recent range, so I gave it zero weight. bl_equilibrium (4.28) shows ~0 implied excess. That is a CAPM artifact: the asset hedges an equity-heavy ETF market portfolio. It is not a valuation view, but as a floor it captures the reinvestment and cash-substitute argument, so it gets a small weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0160 | -0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0066 | -0.026 | price against its 10-month moving average |
| mean_reversion | +0.1122 | -0.487 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0160 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals broadly confirm a carry-dominated estimate near the starting yield. yield_level (+0.71) is the strongest signal and the one that matters most for bonds: starting yields are high against their own history. mean_reversion (-0.49) reflects the strong 3-year run (3.79% a year against 1.77% over 10 years) as yields stabilised. It warns against extrapolating price gains, which supports excluding historical_erp rather than lowering the estimate below the yield. Momentum and trend are near zero, and the macro alignment signals are all within ±0.03, consistent with a low-beta asset. regime_fit (-0.22) uses the expansion label, so I discount it for the same reason as regime_adjusted. The composite of +0.22 is consistent with a return close to, and slightly below, the 4.71% yield-based figure.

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

> For a fixed-income asset at a horizon near its duration, yield_building_block is the strongest single candidate (confidence 0.80), and I anchor on it at 85% weight. The remaining 15% goes to bl_equilibrium (4.28%, the T-bill rate). That is a deliberate, small hedge for the reinvestment risk created by a restrictive, late-cycle Fed that may cut within the horizon. The weighted result is 4.65% (0.85 x 4.71 + 0.15 x 4.28 = 4.6455), inside [4.28, 5.13] and 8bp below the auto-blend. I excluded historical_erp and regime_adjusted. The first embeds a non-repeatable 1990-2026 yield decline; the second conditions on an 'expansion' label that conflicts with stage 1's late-cycle call. No credit loss applies to Treasuries, so the zero credit-loss component is correct. Flags for downstream agents follow. (1) Sharpe: at 4.65% against a 4.28% bill and 1.69% volatility, the ex-ante Sharpe is about 0.22. The asset file cites about 0.52 on its own inputs, the highest in the universe. Either way, a tiny premium divided by very low volatility ranks high, and return-optimised PC methods will crowd into this sleeve. That is arithmetic, not a high-conviction view. (2) This is a near-substitute for cash, with high correlation and little independent diversification. Large weights in both are effectively one position. The governing IPS (config/ips.yaml) is ratified. Confidence is medium-high: carry makes this one of the most reliable CMAs in the universe, and the main uncertainty is the path of short rates.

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
- **The governing IPS (v0.2) is ratified.**
