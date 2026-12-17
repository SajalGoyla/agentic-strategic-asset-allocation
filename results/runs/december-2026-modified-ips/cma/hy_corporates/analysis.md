# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.37%** over 3 years, nominal, against expected volatility of 8.42%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `bl_equilibrium` 20%). The 5 available candidates span 6.03%–7.98% (1.95pp), described as **tight** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at low confidence (0.40), with restrictive real rates (monetary policy -0.32), widening HY spreads and a 25-40% recession probability. For high yield this is a credit-cycle question, not a Fed question: duration is about 3-4 years, so spread and default risk dominate. Late-cycle logic tilts toward valuation and regime-aware methods. Here the valuation method is the yield building block. The regime_adjusted candidate cannot do this job, because its conditioning set is the 155 months labelled 'expansion', not late-cycle. Its input is mismatched to the stage-1 regime, so it gets no weight. The regime_fit signal shares the same expansion label and is discounted for the same reason. Recession risk of 25-40% also means realised defaults over the next three years could run above the long-run 4% average. That is a reason to lean slightly below the yield-based figure, not above it.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.35% | 3.78% | -0.87 | -0.95 | -2.7% | -2.7% | 58% |
| 3y (36m) | 6.50% | 4.02% | 0.53 | 0.79 | -2.7% | -2.7% | 72% |
| 5y (60m) | 3.52% | 7.73% | -0.01 | -0.02 | -15.2% | -7.0% | 63% |
| 10y (120m) | 4.29% | 7.35% | 0.27 | 0.38 | -15.2% | -10.0% | 65% |
| since_1990 (443m) | 6.27% | 8.35% | 0.44 | 0.66 | -30.2% | -11.5% | 70% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.85 | cash | +0.03 |
| us_value | +0.81 | gold | +0.24 |
| us_large_cap | +0.81 | long_treasuries | +0.30 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +8.6000 | +0.845 | BAMLH0A0HYM2EY: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +3.8900 | +0.836 | BAMLH0A0HYM2: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> Starting yield-to-worst is 8.60%, high against its own history (yield_level +0.85, credit_spread +0.84). At a 3-year horizon close to the index's 3-4 year duration, starting yield is the dominant predictor of return. The yield building block already nets a 2.50pp expected credit loss, consistent with Key consideration 1 (roughly 4% defaults at 40% recovery is about 2.4pp). I did not subtract it a second time. Key consideration 2 still bites: yield-to-worst understates the call asymmetry. If spreads tighten, issuers refinance and investors keep little of the upside, while the downside stays. The return distribution is therefore left-skewed beyond what the 8.42% volatility shows. Wide spreads compensate for that, but they do not justify reaching above the yield-implied figure.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0094 | -0.229 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0096 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.1921 | -0.124 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0094 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Valuation signals are strongly positive (+0.84/+0.85) and drive the +0.29 composite. Technicals are negative: trend -0.32, 12-1 momentum -0.23, mean reversion -0.12. The 1-year return of 0.35% is consistent with spreads having widened from tight levels. The macro alignment signals are near zero, adding no directional information. The conflict is the usual late-cycle pattern: carry looks attractive while price action reflects spread widening. I hedge it by not adding the historical premium's upside and by giving 20% to the lower equilibrium estimate. Wide spreads support the yield-based level, and weak trend and recession risk argue against anything above it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0014 | +0.113 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0134 | -0.001 | correlation with the growth score (-0.01) times its level today (+0.07) |
| inflation_alignment | +0.1342 | -0.023 | correlation with the inflation score (+0.13) times its level today (-0.17) |
| monetary_policy_alignment | -0.0109 | +0.003 | correlation with the monetary_policy score (-0.01) times its level today (-0.32) |
| financial_conditions_alignment | +0.2945 | -0.006 | correlation with the financial_conditions score (+0.29) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.42%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.98% | 0.30 | — | +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.92% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.35% a year (all months +3.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.03% | 0.40 | 20% | Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.45% | 0.80 | 80% | 8.60% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY). |
| `auto_blend` | 6.69% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `bl_equilibrium` 20%. Final estimate 6.37%, inside the hard [6.03, 7.98] range Exhibit 4 requires.

> Governing IPS is ratified. Dispersion is tight (1.95pp). The yield building block (6.45%, confidence 0.80) is the anchor, as the framework prescribes for fixed income at a horizon near duration. It is also the only candidate that explicitly handles Key consideration 1, the credit-loss haircut. I excluded historical_erp (7.98%) for three reasons. First, its 1990-2026 sample rode a secular fall in yields. Second, it reflects the liquid index's cleaner default history, which flatters the asset class (Key consideration 5). Third, it ignores the call-capped upside (Key consideration 2). I excluded regime_adjusted (6.92%) because it conditions on expansion months while the current regime is late-cycle. Black-Litterman (6.03%) gets 20%. Its ETF-AUM weight is only a proxy for market size. Its CAPM logic still captures Key consideration 3: HY correlates 0.72 with US large cap and behaves like equity in a growth shock, so it earns a premium tied to equity-like risk. That tempers the yield figure for late-cycle default and call asymmetry. The blend is 0.8 x 6.45 + 0.2 x 6.03 = 6.37%, inside [6.03, 7.98] and slightly below the 6.69% auto-blend. The auto-blend's 31% combined weight on the two excluded methods is the gap. The 6.37% figure implies about 2.1pp over the 4.28% T-bill, or a Sharpe of about 0.25 at 8.42% volatility, which is plausible for the asset. Confidence is medium: the yield anchor is strong, but the macro regime call is low-confidence and default outcomes over the next three years are path-dependent.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.03% | the most pessimistic available candidate is `bl_equilibrium` at 6.03%, -0.34pp against the judged estimate. Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 6.37% | The judge's estimate, 6.37%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.98% | the most optimistic available candidate is `historical_erp` at 7.98%, +1.61pp against the judged estimate. +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- `HYG` (etf): 2007-05-31 to 2026-11-30, 235 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
