# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.70%** over 3 years, nominal, against expected volatility of 5.49%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `historical_erp` 25%, `regime_adjusted` 15%). The 4 available candidates span 4.42%–7.92% (3.50pp), described as **moderate** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 puts a 55-75% probability on recession, with growth at -0.59 and financial conditions at -0.56. HY is the fixed-income sleeve most exposed to the credit cycle (Growth ++, roughly 0.72 correlation with US large cap). Duration of 3-4 years means the horizon is about one credit cycle. The return question is therefore realised defaults over 2008-2011, not the Fed's path. Exhibit 4 tilts recession judgments toward regime-adjusted methods. Here the regime candidate rests on only 14 recession months with credibility 0.19, so it gets a modest 15%. Its low headline (4.42%) comes mostly from the emergency-low 1.64% T-bill rather than a weak premium; the conditional excess return of +4.88% is above the unconditional +2.29%. The more substantive regime adjustment is to the loss assumption inside the yield building block. The block nets out a long-run loss of 2.5pp, which is roughly 4% defaults at 40% recovery. In a recession, default rates historically run well above that average and recoveries fall below 40%. The 3-year average loss is therefore likely to exceed 2.5pp.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.09% | 9.43% | -0.29 | -0.42 | -6.9% | -3.9% | 42% |
| 3y (36m) | 5.14% | 5.68% | 0.21 | 0.31 | -6.9% | -3.9% | 67% |
| 5y (60m) | 6.33% | 5.19% | 0.63 | 0.96 | -6.9% | -3.9% | 70% |
| 10y (120m) | 4.62% | 5.98% | 0.22 | 0.31 | -6.9% | -4.8% | 67% |
| since_1990 (221m) | 7.64% | 5.89% | 0.59 | 0.83 | -12.5% | -6.1% | 75% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_small_cap | +0.56 | short_treasuries | -0.17 |
| us_large_cap | +0.53 | cash | -0.13 |
| emerging_markets | +0.52 | intermediate_treasuries | -0.04 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> A starting yield of about 10.3% implies a spread over Treasuries in the 6-8pp range. That is wide against the post-1990 median and prices a substantial part of a default wave. So valuation is cheap, not stretched, and on its own would argue for leaning on the yield candidate (Exhibit 4: cheap valuations favour equilibrium/carry). Key consideration 1 is respected: the candidate already subtracts 2.5pp of expected credit loss. I do not subtract a second generic haircut. Instead, blending 40% toward the historical methods implies an all-in loss of roughly 3.7pp a year (10.27 + 0.15 - 6.70). That is consistent with recession-level defaults at sub-40% recoveries, not a double count. Key consideration 2 adds to this: yield-to-worst overstates the realisable carry. If spreads tighten, issuers call and refinance, while widening is fully borne. Key consideration 5 adds that liquid-index default history understates the asset class. Both argue against taking 7.92% at face value. The yield input is also a WRDS proxy rather than the ICE index yield, which is a further reason to trim its weight below a pure single-method choice.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0100 | -0.436 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0090 | -0.292 | price against its 10-month moving average |
| mean_reversion | +0.1553 | +0.321 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0100 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.14. Technicals are clearly negative: 12-1 momentum -0.44, trend -0.29, relative momentum -0.22. The 1-year return is flat, with volatility already running at 9.4% against a 5.5% matrix figure. Only mean reversion (+0.32) leans positive. The macro alignment scores are near zero because HY's measured correlation with the dimension scores is weak over the sample, so they add little. The signals point the same way as the regime: near-term spread widening and further mark-to-market losses are likely before carry dominates. I hedge against this by pulling the estimate about 1.2pp below the yield building block rather than accepting it outright. I do not go to the bottom of the range, because a 3-year horizon at a ~10% entry yield historically leaves room for carry to recover early drawdowns.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.0224 | -0.013 | correlation with the growth score (+0.02) times its level today (-0.59) |
| inflation_alignment | +0.0662 | -0.006 | correlation with the inflation score (+0.07) times its level today (-0.10) |
| monetary_policy_alignment | +0.0354 | +0.010 | correlation with the monetary_policy score (+0.04) times its level today (+0.27) |
| financial_conditions_alignment | +0.1114 | -0.062 | correlation with the financial_conditions score (+0.11) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (5.49%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.12% | 0.18 | 25% | +3.48% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.42% | 0.25 | 15% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +4.88% a year (all months +2.29%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 7.92% | 0.56 | 60% | 10.27% starting yield - 2.50% expected credit loss + 0.15% variance add-back (mean of wrds:high_yield; proxy yield). |
| `auto_blend` | 6.52% | 0.41 | — | Confidence-weighted average of 3 methods: historical_erp 19%, regime_adjusted 25%, yield_building_block 56%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `historical_erp` 25%, `regime_adjusted` 15%. Final estimate 6.70%, inside the hard [4.42, 7.92] range Exhibit 4 requires.

> For a bond at a horizon near its duration, the yield building block is the strongest single candidate. It carries the majority weight (60%), and its 2.5pp loss netting addresses key consideration 1. I depart from it for one specific reason: a 55-75% recession probability makes the long-run loss rate too optimistic for 2008-2011. Higher defaults with lower recoveries, call asymmetry (consideration 2) and index survivorship (consideration 5) all argue that the realised return will fall short of yield-minus-average-loss. The historical premium (25%) and the regime-adjusted candidate (15%) supply that downward pull. Both are anchored on a 1.64% T-bill that is cyclically depressed, so I do not weight them more heavily. The regime candidate is also statistically thin (14 months, credibility 0.19). The result is 0.60x7.92 + 0.25x5.12 + 0.15x4.42 = 6.70%, inside [4.42, 7.92] and slightly above the 6.52% auto-blend. It implies about a 3.7pp annual credit loss, which is a defensible recession assumption. Confidence is medium: dispersion is moderate, the yield is a proxy, and the left-skew noted in consideration 2 means a 5.5% volatility understates downside in a growth shock, when this sleeve behaves like equity (consideration 3). The governing IPS (config/ips.yaml) is ratified, and this estimate is issued under it.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.42% | the most pessimistic available candidate is `regime_adjusted` at 4.42%, -2.28pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +4.88% a year (all months +2.29%); credibility weight 0.19, plus 1.64% T-bill. |
| **base** | 6.70% | The judge's estimate, 6.70%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.92% | the most optimistic available candidate is `yield_building_block` at 7.92%, +1.22pp against the judged estimate. 10.27% starting yield - 2.50% expected credit loss + 0.15% variance add-back (mean of wrds:high_yield; proxy yield). |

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
- `HYG` (etf): 2007-05-31 to 2008-05-31, 13 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
