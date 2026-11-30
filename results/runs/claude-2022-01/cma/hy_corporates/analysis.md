# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.30%** over 3 years, nominal, against expected volatility of 8.54%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `regime_adjusted` 25%, `bl_equilibrium` 15%). The 5 available candidates span 1.82%–4.55% (2.73pp), described as **tight** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Late-cycle with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50) and a 15-25% recession probability. For high yield this is a credit-cycle call, not a rate call (consideration 4). Duration of three to four years limits the Treasury sell-off to a modest mark-to-market loss that the higher reinvestment yield recovers within the 3-year horizon. The real risk is the tail: if tightening tips growth over, HY trades like equity with a coupon (consideration 3, 0.72 correlation with US large cap). Spreads would then widen from tight levels and defaults would rise. Late-cycle logic tilts toward the valuation anchor (the yield building block) and the regime-adjusted method. The regime method's 3.19% forward excess return after past late-cycle months, below the 3.84% unconditional figure, already encodes that late-cycle entry points deliver below-average credit returns. I give it 25% as the forward-looking cross-check. I give no weight to the unconditional historical premium.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.76% | 3.28% | 1.13 | 2.74 | -1.8% | -1.2% | 58% |
| 3y (36m) | 7.34% | 8.70% | 0.76 | 1.08 | -11.6% | -10.0% | 64% |
| 5y (60m) | 5.15% | 7.03% | 0.60 | 0.84 | -11.6% | -10.0% | 67% |
| 10y (120m) | 5.18% | 6.47% | 0.72 | 1.08 | -11.6% | -10.0% | 68% |
| since_1990 (384m) | 6.77% | 8.43% | 0.52 | 0.78 | -30.2% | -11.5% | 71% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.79 | short_treasuries | -0.22 |
| intl_developed | +0.75 | cash | -0.15 |
| us_value | +0.75 | long_treasuries | -0.10 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Valuations are stretched. In January 2022 HY spreads sat near post-GFC tights and all-in yields near record lows. The building block nets the 3.96% starting yield down by a 2.50% expected credit loss, consistent with roughly 4% defaults at 40% recovery (consideration 1). I did not subtract losses a second time. Today's realised default rate is unusually low, and the liquid index excludes the weakest issuers (consideration 5), which argues for a smaller haircut. The call asymmetry (consideration 2) and a late-cycle default normalisation argue for keeping the full long-run haircut, so I left it as computed. One caveat: the yield is a WRDS proxy rather than the ICE series, which may understate the effective yield somewhat. That is a reason to cap the method at 60% rather than use it alone, and a reason for a modest uplift from the other candidates. It is not a reason to discard it. The 4.55% historical_erp reflects 1990-2021, a period of much higher starting yields and secular spread and rate compression. A 4.36% excess return over bills is inconsistent with a starting spread of roughly 3.5-4% less expected losses, so I give it zero weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0146 | -0.236 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0150 | -0.089 | price against its 10-month moving average |
| mean_reversion | +0.2245 | -0.224 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0146 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is slightly bearish at -0.05. Own momentum (-0.24), mean reversion (-0.22, after a strong 3-year run of 7.3% a year) and trend (-0.09) all point to fading returns. Relative momentum (+0.22) only says HY has held up better than rate-sensitive peers. The macro alignment scores are near zero, so the macro signals add no directional information. The signals therefore confirm the valuation methods pointing low and do not support leaning toward the historical premium. I hedge toward the lower end of the range rather than the auto-blend's 2.71%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0003 | -0.024 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0172 | -0.000 | correlation with the growth score (+0.02) times its level today (-0.01) |
| inflation_alignment | +0.0157 | -0.003 | correlation with the inflation score (+0.02) times its level today (-0.19) |
| monetary_policy_alignment | +0.0034 | +0.000 | correlation with the monetary_policy score (+0.00) times its level today (+0.02) |
| financial_conditions_alignment | +0.2398 | +0.018 | correlation with the financial_conditions score (+0.24) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.54%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.55% | 0.30 | — | +4.36% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.64% | 0.25 | 25% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.19% a year (all months +3.84%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 1.97% | 0.40 | 15% | Equilibrium excess return +1.78% at a 2.1% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 1.82% | 0.56 | 60% | 3.96% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield). |
| `auto_blend` | 2.71% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `regime_adjusted` 25%, `bl_equilibrium` 15%. Final estimate 2.30%, inside the hard [1.82, 4.55] range Exhibit 4 requires.

> For a bond sleeve at a horizon near its duration, the yield building block is the strongest single candidate. It is also the only candidate that handles the asset's most common error: yield is not return, so it nets out the ~2.4-2.5pp expected credit loss. I weight it 60%. The other 40% goes to two forward-looking cross-checks: regime_adjusted (25%) and bl_equilibrium (15%). They partly offset the risk that the WRDS proxy yield understates the true starting yield, and they reflect the late-cycle environment. historical_erp gets zero weight because its 4.36% excess return comes from a period of falling yields and spread compression that cannot repeat from today's tight spreads. The weighted result is 0.60×1.82 + 0.25×3.64 + 0.15×1.97 = 2.30%. That is inside [1.82, 4.55] and below the 2.71% auto-blend, which overweights the stale historical premium through its confidence-only weighting. Against 8.54% volatility this implies a thin Sharpe of about 0.25 over T-bills. Note that bills themselves are expected to rise from 0.19%, so the realised excess return may be thinner still. The distribution is left-skewed beyond what volatility shows (callability, equity-like behaviour in a growth shock). The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.82% | the most pessimistic available candidate is `yield_building_block` at 1.82%, -0.48pp against the judged estimate. 3.96% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield). |
| **base** | 2.30% | The judge's estimate, 2.30%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.55% | the most optimistic available candidate is `historical_erp` at 4.55%, +2.25pp against the judged estimate. +4.36% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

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
- `HYG` (etf): 2007-05-31 to 2021-12-31, 176 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
