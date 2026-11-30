# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.08%** over 3 years, nominal, against expected volatility of 8.44%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 15%). The 5 available candidates span 5.79%–7.76% (1.97pp), described as **tight** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 reads a marginal expansion at the late-cycle boundary, at low confidence (0.35), with a 20-30% recession probability. For high yield the relevant cycle is the credit cycle, not the Fed. Duration of about three to four years leaves little rate sensitivity, while the Growth exposure is the strongest in the fixed-income group. Late-cycle logic tilts away from the backward-looking historical premium and toward the starting-yield builder and the regime-conditioned estimate. The regime_adjusted candidate is useful because it is forward-looking by construction: excess returns over the 3 years after past expansion months were only +2.35% a year, against +3.39% unconditionally. Expansion has historically been followed by below-average HY excess returns as spreads tighten and then reprice. It gets a modest 15% weight because a low-confidence regime call does not justify more. At a 20-30% recession probability, defaults could run above the through-cycle loss assumption. That is a left-tail risk that argues for landing below, not above, the yield-based anchor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.89% | 3.74% | -0.73 | -0.81 | -2.7% | -2.7% | 58% |
| 3y (36m) | 7.76% | 4.80% | 0.68 | 1.19 | -2.7% | -2.7% | 72% |
| 5y (60m) | 3.17% | 7.76% | -0.04 | -0.05 | -15.2% | -7.0% | 62% |
| 10y (120m) | 4.16% | 7.36% | 0.27 | 0.37 | -15.2% | -10.0% | 65% |
| since_1990 (441m) | 6.30% | 8.36% | 0.45 | 0.67 | -30.2% | -11.5% | 70% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.84 | cash | +0.04 |
| us_large_cap | +0.81 | gold | +0.24 |
| us_value | +0.81 | long_treasuries | +0.30 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The primary lens is the yield level (BAMLH0A0HYM2EY). The starting yield of 8.16% is the best single predictor over a 3-year horizon close to this asset's duration. Key consideration 1 is honoured: the yield_building_block candidate already nets a 2.50pp expected credit loss, consistent with roughly 4% defaults at 40% recovery, so I did not subtract it again. Key consideration 2 cuts the other way. Yield-to-worst understates the call problem, because issuers refinance when spreads tighten, upside is capped, and realised returns are left-skewed beyond what the 8.44% volatility implies. That argues for a small haircut below the builder's 6.02%, which I take by blending in the lower BL equilibrium (5.79%) rather than inventing an adjustment. Key consideration 5 partly offsets it. The liquid iBoxx index excludes the weakest issuers, so index losses may come in a little under the broad-market 2.5pp. Net, I land slightly above the BL figure and close to the builder. The historical_erp candidate (7.76%) gets zero weight. Its 1990-2026 sample rides a secular decline in yields and repeated spread compression, which cannot repeat from today's starting point. The historical bond methods carry low confidence for that reason.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0368 | -0.080 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0119 | -0.341 | price against its 10-month moving average |
| mean_reversion | +0.2286 | -0.276 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0368 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish at -0.08. The technical signals are negative: trend -0.34 (price below its 10-month average), mean reversion -0.28 (the 3-year run of 7.76% a year is stretched), and weak absolute and relative momentum. The macro alignments are near zero, apart from small positives from easy financial conditions and regime fit. This supports hedging below the 6.36% auto-blend, which still carries 17% weight on the stale historical premium. Notably, the trailing 3-year return equals the historical_erp candidate, which is further reason not to extrapolate it. The signals do not argue for going below the yield anchor by much, since easy financial conditions still support refinancing and limit near-term defaults. The final 6.08% sits a few basis points above the builder, close to the low end of a tight range.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0014 | +0.109 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0093 | -0.000 | correlation with the growth score (-0.01) times its level today (+0.05) |
| inflation_alignment | +0.1272 | -0.034 | correlation with the inflation score (+0.13) times its level today (-0.27) |
| monetary_policy_alignment | -0.0165 | +0.004 | correlation with the monetary_policy score (-0.02) times its level today (-0.22) |
| financial_conditions_alignment | +0.3011 | +0.106 | correlation with the financial_conditions score (+0.30) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.76% | 0.30 | — | +3.73% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 6.67% | 0.25 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.35% a year (all months +3.39%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 5.79% | 0.40 | 15% | Equilibrium excess return +1.76% at a 1.0% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.02% | 0.80 | 70% | 8.16% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of BAMLH0A0HYM2EY). |
| `auto_blend` | 6.36% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 15%. Final estimate 6.08%, inside the hard [5.79, 7.76] range Exhibit 4 requires.

> Dispersion is tight (1.97pp), so the choice is about which methods suit the environment rather than resolving a large disagreement. For a short-duration bond over a 3-year horizon, yield_building_block is the strongest candidate (confidence 0.80) and carries 70% of the weight. It correctly starts from the 8.16% yield and nets a 2.50pp credit loss, which addresses the most common error on this asset, and that loss is not deducted twice. BL equilibrium gets 15%: a CAPM view that captures HY's equity-like beta (0.72 correlation with US large cap) and acts as a proxy haircut for call asymmetry and left skew. Regime_adjusted gets 15% for its forward-looking evidence that post-expansion HY excess returns run below average. Historical_erp gets zero weight because its sample is dominated by a secular fall in yields and spreads, and late-cycle conditions make it the least applicable. Result: 0.70×6.02 + 0.15×5.79 + 0.15×6.67 = 6.08%, inside [5.79, 7.76]. That is a 2.05pp premium over the 4.03% T-bill, about a 0.24 Sharpe at 8.44% volatility, which is reasonable for a credit sleeve that behaves like equity in growth shocks. Confidence is medium: the yield anchor is strong, but default outcomes in a possible downturn dominate the uncertainty. The governing IPS (config/ips.yaml) is reported as ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.79% | the most pessimistic available candidate is `bl_equilibrium` at 5.79%, -0.29pp against the judged estimate. Equilibrium excess return +1.76% at a 1.0% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| **base** | 6.08% | The judge's estimate, 6.08%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.76% | the most optimistic available candidate is `historical_erp` at 7.76%, +1.68pp against the judged estimate. +3.73% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The yield is not the expected return.** Subtract expected credit losses: the long-run default rate has averaged roughly 4% a year with recoveries near 40%, which is a haircut of around 2.4pp on the headline yield. A CMA that uses yield-to-worst untouched is systematically too high, and this is the single most common error on this asset.
2. **Yield-to-worst already understates the call problem.** High-yield bonds are callable, so issuers refinance when spreads tighten and investors keep the downside. The realised return distribution is left-skewed beyond what volatility shows.
3. **It behaves like equity when it matters.** Correlation of 0.72 with US large cap on our matrix. In a growth shock this sleeve is an equity position with a coupon, which is why the Growth sensitivity is the strongest in the fixed-income group.
4. **Short duration, so spread risk not rate risk.** Duration around three to four years means much less Treasury sensitivity than IG. A view on this asset should be a view on the credit cycle, not on the Fed.
5. **The index excludes the weakest part of the market.** Liquid high-yield indices skip the smallest and least traded issues, so index default experience understates the asset class's and the available history is cleaner than the opportunity set.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `VWEHX` (active_fund): 1980-02-29 to 2007-04-30, 327 months
- `HYG` (etf): 2007-05-31 to 2026-09-30, 233 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
