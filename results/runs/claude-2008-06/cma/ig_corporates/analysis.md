# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.61%** over 3 years, nominal, against expected volatility of 5.21%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 4 available candidates span 4.23%–5.90% (1.66pp), described as **tight** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50). That pulls the two legs of an IG return in opposite directions. Exhibit 4's recession tilt is toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable before 2010, so the regime tilt runs through regime_adjusted. Its +5.03% post-recession excess return is supportive: after past recessions IG gained from falling Treasury yields and re-tightening spreads. But it rests on only 14 months, carries a 0.19 credibility weight, and its headline 4.46% is held down by today's unusually low 1.64% T-bill, so it cannot carry much weight on its own. For the Treasury leg, a recession argues for lower yields and duration gains. Energy-driven inflation limits further Fed easing, though, so I take no strong duration view. For the spread leg, recessions bring downgrades and further mark-to-market widening, and an 8-year-duration asset over a 3-year horizon does not fully earn its starting yield if spreads widen first. The 20% weight on regime_adjusted is in effect a ~0.3pp haircut to the starting yield for that recession credit risk.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 2.89% | 5.04% | -0.05 | -0.07 | -2.3% | -2.2% | 50% |
| 3y (36m) | 2.68% | 4.38% | -0.29 | -0.38 | -3.8% | -2.2% | 53% |
| 5y (60m) | 3.26% | 5.74% | 0.07 | 0.09 | -6.0% | -5.8% | 58% |
| 10y (120m) | 4.88% | 5.25% | 0.29 | 0.43 | -6.0% | -5.8% | 62% |
| since_1990 (221m) | 6.74% | 5.02% | 0.52 | 0.81 | -6.4% | -5.8% | 68% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| long_treasuries | +0.77 | cash | -0.01 |
| intermediate_treasuries | +0.74 | us_growth | +0.00 |
| short_treasuries | +0.51 | commodities | +0.02 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +6.9300 | -0.391 | BAA: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Treasury leg versus spread leg (consideration 1): the ~5.9% starting yield splits into roughly 4% of Treasury yield at the index's ~8-year duration and roughly 2pp of spread. My view is mostly about the spread leg. Credit spreads in mid-2008 are wide by post-1990 standards. Under consideration 4, wide spreads are where the forward return is, which supports anchoring on the yield rather than on backward-looking averages. The yield_level signal (-0.39) reads BAA as low against a history that runs back to 1980's double-digit yields. That is a long-history artifact rather than evidence of rich credit, so I give it little weight. Three things argue for shading below the full 5.90% yield_building_block figure:
- (a) the yield is a proxy (mean of WRDS investment-grade yields), not the iBoxx index yield;
- (b) the 0.10% expected credit loss is a through-the-cycle figure that looks light entering a recession;
- (c) the index's drift toward BBB (consideration 3) raises downgrade and forced-selling losses beyond pure default.
I did not subtract credit loss a second time. The haircut is modest because IG spread is mostly illiquidity and mark-to-market compensation, not default loss (consideration 2).

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0517 | -0.113 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0030 | -0.519 | price against its 10-month moving average |
| mean_reversion | +0.0823 | +0.708 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0517 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite (-0.16) is mildly bearish and internally split. Trend (-0.52) and 12-1 momentum (-0.11) reflect the credit sell-off already under way. That is consistent with near-term spread widening risk and supports the shading below the full starting yield. Mean reversion (+0.71) points the other way: three years of weak returns (2.7% annualised) and wide spreads have historically preceded recovery, which argues against cutting further toward the historical candidates. The macro alignment signals are near zero, because IG's measured link to the regime dimensions is weak. Net, the signals support a modest hedge against the yield-based estimate rather than overturning it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.1066 | +0.063 | correlation with the growth score (-0.11) times its level today (-0.59) |
| inflation_alignment | +0.0897 | -0.009 | correlation with the inflation score (+0.09) times its level today (-0.10) |
| monetary_policy_alignment | +0.0754 | +0.021 | correlation with the monetary_policy score (+0.08) times its level today (+0.27) |
| financial_conditions_alignment | -0.0781 | +0.043 | correlation with the financial_conditions score (-0.08) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (5.21%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.23% | 0.18 | — | +2.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 4.46% | 0.25 | 20% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.03% a year (all months +2.30%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.90% | 0.56 | 80% | 5.86% starting yield - 0.10% expected credit loss + 0.14% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 5.23% | 0.41 | — | Confidence-weighted average of 3 methods: historical_erp 19%, regime_adjusted 25%, yield_building_block 56%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 5.61%, inside the hard [4.23, 5.90] range Exhibit 4 requires.

> For fixed income at a horizon near duration, yield_building_block is the strongest single candidate, and I anchor on it at 80% weight. I deliberately reject the auto-blend's 44% combined weight on the two historical methods:
- historical_erp (4.23%) adds a 1990-2008 excess return, earned during a secular fall in yields and on a higher-quality index (consideration 3), to an abnormally low T-bill. It therefore misreads a steep curve and is given zero weight.
- regime_adjusted keeps 20% as a deliberate haircut. It stands in for recession-era downgrade and mark-to-market risk that the 0.10% expected credit loss and a proxy yield do not capture.
The result is 0.8 x 5.90 + 0.2 x 4.46 = 5.61%. This sits within the [4.23, 5.90] range, about 0.3pp below the starting yield and 0.4pp above the auto-blend. The view is mainly about the spread leg: spreads are wide enough to pay for further widening risk, but not risk-free over a 3-year horizon shorter than the ~8-year duration. With 5.21% volatility the implied premium over bills is healthy. Per consideration 5, this asset's correlation with equities rises in stress (0.58 with US large cap), so portfolio construction should not treat this return as a Treasury-like hedge. Governing policy is config/ips.yaml, which is ratified. Confidence is medium: tight dispersion and a strong yield anchor, offset by a proxy yield and a recession call held at only 0.50 confidence.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.23% | the most pessimistic available candidate is `historical_erp` at 4.23%, -1.38pp against the judged estimate. +2.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 5.61% | The judge's estimate, 5.61%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.90% | the most optimistic available candidate is `yield_building_block` at 5.90%, +0.29pp against the judged estimate. 5.86% starting yield - 0.10% expected credit loss + 0.14% variance add-back (mean of wrds:investment_grade; proxy yield). |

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
- `LQD` (etf): 2002-08-31 to 2008-05-31, 70 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
