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

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle, with restrictive policy, stagflationary risk and a 25-35% recession probability. For high yield the relevant question over three years is the default cycle, not the Fed path: with duration of about 3-4 years this is a spread position (consideration 4). Late cycle is when defaults start to rise and when the equity-like behaviour shows up (0.72 correlation with US large cap, consideration 3). So I shade the yield-based estimate down rather than up. The regime_adjusted candidate (6.92) is conditioned on 155 past months labelled 'expansion', and regime_fit also uses 'expansion' months. Neither matches today's late-cycle label. That is a stale or mismatched input, so I give it zero weight despite its nominal confidence. historical_erp (7.98) averages 1990-2026, a period of secularly falling yields and repeated spread compression. In a late-cycle, restrictive-policy setting it is not a guide, so it also gets zero weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.35% | 3.78% | -0.87 | -0.95 | -2.7% | -2.7% | 58% |
| 3y (36m) | 6.50% | 4.02% | 0.53 | 0.79 | -2.7% | -2.7% | 72% |
| 5y (60m) | 3.52% | 7.73% | -0.01 | -0.02 | -15.2% | -7.0% | 63% |
| 10y (120m) | 4.29% | 7.35% | 0.27 | 0.38 | -15.2% | -10.0% | 65% |
| since_1990 (443m) | 6.27% | 8.35% | 0.44 | 0.66 | -30.2% | -11.4% | 70% |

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

> Valuation is the strongest input here. The starting yield of 8.60% and the spread sit high against their own history (yield_level +0.85, credit_spread +0.84), so the entry point compensates well. Consideration 1 is the main trap: yield is not return. The yield_building_block candidate already nets a 2.50% expected credit loss, slightly above the ~2.4pp long-run haircut (4% defaults, 40% recovery), so I do not subtract it again. Two things argue against reading the 6.45% upward. First, callability caps the upside if spreads tighten while investors keep the downside, which gives a left skew that volatility does not show (consideration 2). Second, the liquid index excludes the weakest issuers, so the history behind the backward-looking candidates looks cleaner than the opportunity set (consideration 5). The horizon (3y) sits close to duration, the case where starting yield best predicts realised return.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0094 | -0.229 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0096 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.1921 | -0.124 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0094 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Valuation signals are strongly positive, technicals negative (trend -0.32, 12-1 momentum -0.23, mean reversion -0.12), and the macro alignment signals sit near zero. The weak price trend alongside a wide spread is consistent with spreads having widened recently. That is what lifted the yield, and it warns that the widening may not be finished in a late-cycle setting. The composite of +0.29 is driven almost entirely by the yield, which the yield_building_block already prices. I do not add a further upward tilt for it, since that would count the same information twice. The negative technicals and recession risk support the modest shading toward the lower, equilibrium candidate. No flow or positioning view is claimed, because none is sourced.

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

> Dispersion is tight at 1.95pp, so the choice is about which methods to trust. I take 80% yield_building_block (6.45), the strongest single candidate for a bond at a horizon near its duration. Its credit-loss deduction is already applied, and I do not apply it twice. I add 20% bl_equilibrium (6.03) as a modest hedge. It reflects the call asymmetry and left skew, a late-cycle recession probability of 25-35% that could push defaults above the long-run rate during the window, and negative technicals. This weighting gives 6.37%, which sits inside [6.03, 7.98] and slightly below the 6.69% auto-blend. I exclude historical_erp, which is inflated by a 1990-2026 sample of falling yields and spread compression on a survivorship-clean liquid index. I also exclude regime_adjusted, because it is conditioned on expansion months rather than the late-cycle regime now identified. Confidence is medium. The yield anchor is solid, but realised credit losses over a late-cycle window are the main uncertainty, and the equity-like drawdown behaviour (-30% max since 1990) means the distribution is skewed below the point estimate. The governing IPS (config/ips.yaml) is ratified.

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
- **The governing IPS (v0.2) is ratified.**
