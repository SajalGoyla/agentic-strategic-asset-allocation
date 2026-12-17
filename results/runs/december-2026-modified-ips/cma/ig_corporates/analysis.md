# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.94%** over 3 years, nominal, against expected volatility of 7.13%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 5 available candidates span 5.25%–7.00% (1.75pp), described as **tight** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle, at low confidence (0.40), with restrictive real rates, above-trend inflation, widening high-yield spreads and a 25-40% recession probability. For IG this cuts both ways. The Treasury leg, about eight years of duration and most of the return, gains if restrictive policy (monetary score -0.32) gives way to cuts in a slowdown. The spread leg loses if late-cycle widening spreads from high yield into BBB. The two partly offset, which argues for staying near the starting-yield anchor rather than tilting either way. Exhibit 4's late-cycle tilt favours valuation and regime methods. Here the valuation method is the yield building block, and the regime_adjusted candidate is conditioned on 'expansion' months, not today's late-cycle label. That mismatch makes it the wrong conditional, so I give it zero weight rather than its 0.25 stated confidence.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -2.61% | 5.73% | -1.08 | -1.19 | -6.0% | -3.4% | 67% |
| 3y (36m) | 3.84% | 6.50% | -0.05 | -0.07 | -6.0% | -3.4% | 67% |
| 5y (60m) | -0.84% | 9.85% | -0.44 | -0.57 | -21.9% | -6.7% | 55% |
| 10y (120m) | 2.44% | 8.27% | 0.03 | 0.05 | -23.3% | -6.7% | 59% |
| since_1990 (443m) | 5.35% | 6.91% | 0.39 | 0.60 | -23.3% | -10.7% | 64% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.86 | commodities | +0.04 |
| intl_corporates | +0.83 | cash | +0.06 |
| intl_sovereigns | +0.81 | gold | +0.35 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +6.5100 | +0.476 | BAA: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +1.0300 | +0.672 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> The starting yield (5.91%) is the valuation, and at a 3-year horizon it is the dominant predictor of IG return. The yield_level (+0.48) and credit_spread (+0.67) signals both say entry is attractive against history. Decomposed, the larger share of the 5.91% is the Treasury leg; the credit spread is a minority kicker of roughly one percentage point. My view is therefore mainly about the Treasury leg holding near current levels, plus a spread that is wide enough to carry modest late-cycle widening. On credit loss, the candidate nets only 0.10%, which suits IG default rates, and I do not subtract it again. However, roughly half the index is now BBB, so downgrade migration and forced fallen-angel selling are a larger late-cycle risk than the long history shows. Because the horizon (3y) is shorter than duration (~8y), a back-up in yields would not be fully recovered through carry. I reflect both risks with a small weight on the lower Black-Litterman figure rather than by editing the yield. The historical candidate (7.00%) is excluded because it was earned during the 1990-2026 secular fall in yields, on a higher-quality index (consideration 3), so it flatters the forward return.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0258 | -0.435 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0103 | -0.343 | price against its 10-month moving average |
| mean_reversion | +0.1195 | +0.042 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0258 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is mildly positive (+0.10), but the components split cleanly. The valuation signals are clearly bullish: wide spread +0.67, high yield level +0.48. The technical signals are bearish: momentum -0.44, relative momentum -0.56, trend -0.34, after a -2.6% trailing year. For a bond held three years, starting yield and spread matter far more than 12-month price momentum. So the valuation signals confirm that the yield anchor is the right base, and they argue against shading far below it. The weak technicals and the late-cycle backdrop argue against shading above it. The macro alignment signals are near zero and add nothing directional. Net, I land marginally below the yield building block rather than at or above it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0006 | +0.058 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0522 | -0.004 | correlation with the growth score (-0.05) times its level today (+0.07) |
| inflation_alignment | +0.2027 | -0.035 | correlation with the inflation score (+0.20) times its level today (-0.17) |
| monetary_policy_alignment | +0.0003 | -0.000 | correlation with the monetary_policy score (+0.00) times its level today (-0.32) |
| financial_conditions_alignment | +0.1608 | -0.003 | correlation with the financial_conditions score (+0.16) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.13%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.00% | 0.30 | — | +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.90% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.73%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.25% | 0.40 | 15% | Equilibrium excess return +0.97% at a 2.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.06% | 0.80 | 85% | 5.91% starting yield - 0.10% expected credit loss + 0.25% variance add-back (mean of BAMLC0A0CMEY). |
| `auto_blend` | 6.16% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 5.94%, inside the hard [5.25, 7.00] range Exhibit 4 requires.

> For investment-grade corporates at a horizon near duration, the starting yield less expected credit loss is the strongest single candidate (confidence 0.80). It gets 85% weight. Black-Litterman (5.25%) gets 15%. Its equilibrium input is a weak proxy (ETF AUM, a CAPM view), but it captures in a modest way the late-cycle downside that the yield alone omits. That downside has three parts: BBB-heavy downgrade risk, spread widening alongside high yield, and the 3-year horizon being shorter than the 8-year duration if yields rise. Two candidates get zero weight. The historical premium (7.00%) is biased upward by four decades of falling yields and a higher-quality historical index. The regime-adjusted candidate (6.90%) is conditioned on expansion months rather than the late-cycle regime. The result is 0.85 x 6.06 + 0.15 x 5.25 = 5.94%, inside the [5.25, 7.00] range and slightly below the 6.16% auto-blend. The difference from the auto-blend comes entirely from removing the two backward-looking candidates that the blend weights at 31%. At 7.13% volatility this implies an excess return of about 1.7pp over the 4.28% T-bill, consistent with a duration-plus-modest-credit asset. One caveat for the narrative: IG is not an equity-drawdown hedge (0.58 correlation with US large cap, higher in stress), so this return should not be credited with Treasury-like diversification. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.25% | the most pessimistic available candidate is `bl_equilibrium` at 5.25%, -0.69pp against the judged estimate. Equilibrium excess return +0.97% at a 2.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 5.94% | The judge's estimate, 5.94%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.00% | the most optimistic available candidate is `historical_erp` at 7.00%, +1.06pp against the judged estimate. +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Mostly a duration position with a credit kicker.** Duration around eight years, so Treasury yield moves drive more of the return than spread moves do. Decompose the estimate into the Treasury leg and the spread leg, and say which one your view is actually about.
2. **Expected return is the yield minus expected losses, and for IG those losses are small.** Investment-grade default rates are low enough that the spread is mostly compensation for illiquidity and mark-to-market risk rather than for credit loss. That makes the yield a better starting point here than it is for high yield.
3. **The index's credit quality has drifted down.** BBB-rated issuance has grown to roughly half of the investment-grade market, so today's index is lower quality than the one the long history was earned on. A historical-spread average therefore flatters it.
4. **Spreads are mean-reverting, which makes the starting point asymmetric.** Tight spreads cap the upside and leave the downside intact; wide spreads are where the forward return is. The credit-spread signal in `config/signals.yaml` scores wide as bullish for this reason.
5. **The diversification fails when it is needed.** Correlation with equities rises in stress - 0.58 with US large cap on our matrix, and higher in the worst months - so this is not a Treasury substitute for the purpose of hedging an equity drawdown.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
