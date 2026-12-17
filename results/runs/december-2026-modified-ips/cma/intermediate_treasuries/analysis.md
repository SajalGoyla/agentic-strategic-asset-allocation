# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.06%** over 3 years, nominal, against expected volatility of 6.46%. Judge confidence **medium_high**, selection by **single method** (`yield_building_block` 100%). The 6 available candidates span 4.21%–6.79% (2.58pp), described as **tight** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late-cycle, but only at low confidence (0.40), with a 25-40% recession probability. For a 7-10 year Treasury the two plausible exits pull in opposite directions. A slide into recession would bring policy easing and lower yields, which means a price gain on a duration near 7.5 years. Persistent above-trend inflation with restrictive policy would keep yields high or push them higher, which means a price loss. With the regime call this uncertain, I do not take a directional view on the yield path. The carry-only building block is the neutral choice. The regime_adjusted candidate (6.79%) conditions on months labelled 'expansion', not the late-cycle state stage 1 reports. It also draws its forward 3-year windows from a 1990-2026 sample dominated by falling yields. I give it zero weight. Its regime premium (+2.58%) is barely different from the unconditional one (+2.34%), so it adds no regime information anyway.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -2.24% | 6.15% | -0.94 | -1.16 | -6.7% | -3.4% | 42% |
| 3y (36m) | 3.15% | 6.26% | -0.16 | -0.21 | -6.7% | -3.4% | 64% |
| 5y (60m) | -1.55% | 7.77% | -0.67 | -0.81 | -19.4% | -4.7% | 50% |
| 10y (120m) | 1.00% | 6.54% | -0.19 | -0.26 | -23.2% | -4.7% | 54% |
| since_1990 (443m) | 5.10% | 6.40% | 0.38 | 0.59 | -23.2% | -5.0% | 60% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| long_treasuries | +0.93 | commodities | -0.29 |
| short_treasuries | +0.85 | cash | +0.10 |
| ig_corporates | +0.78 | us_value | +0.13 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.9000 | +0.719 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the yield level. The mean of DGS7 and DGS10 is 4.85%, about 57bp above the 4.28% T-bill, and the yield_level signal (+0.72) places it in the upper part of its own history. Key consideration 1 governs: over a horizon near duration, the entry yield explains most of the realised return. The 3-year horizon is shorter than the roughly 7.5-year duration, so the path of yields matters (consideration 4). A 100bp move is about 7% of price, roughly 2.3pp a year spread over three years. That is a symmetric uncertainty and I have no well-supported view on its sign, so I leave it out of the point estimate. The historical_erp (6.72%) is a valuation trap for this asset. Its +2.44% excess return was earned while yields fell secularly from about 8% to about 2%. The capital gains from that decline cannot repeat from a 4.85% starting point, so it gets zero weight. Black-Litterman (4.37%) is close to the T-bill because Treasuries hedged the equity-heavy ETF market portfolio in the sample. That is a CAPM artefact, and consideration 2 notes the hedge broke in 2022. The SPF BOND10 survey (4.21%) is a 10-year view. It sits below the current yield and implicitly assumes yields drift lower, so I treat it as a cross-check rather than a building block.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0229 | -0.406 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0048 | -0.260 | price against its 10-month moving average |
| mean_reversion | +0.0988 | +0.016 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0229 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals split cleanly by category. Valuation is clearly bullish (yield_level +0.72). The technicals are bearish: 12-1 momentum -0.41, relative momentum -0.44, trend -0.26, consistent with the -2.24% 1-year return. The macro alignment signals are all near zero, because measured correlations with the dimension scores are weak. The composite of +0.17 is a mild positive. Momentum in intermediate Treasuries is a short-horizon effect and says little about a 3-year carry-dominated return, while the high starting yield is exactly what the building block captures. The signals therefore confirm the building block's direction relative to the low-yield past decade (10y realised 1.00%). They do not justify moving above the starting yield.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0001 | -0.012 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0933 | -0.007 | correlation with the growth score (-0.09) times its level today (+0.07) |
| inflation_alignment | +0.1677 | -0.029 | correlation with the inflation score (+0.17) times its level today (-0.17) |
| monetary_policy_alignment | +0.0119 | -0.004 | correlation with the monetary_policy score (+0.01) times its level today (-0.32) |
| financial_conditions_alignment | -0.0370 | +0.001 | correlation with the financial_conditions score (-0.04) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.46%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.72% | 0.30 | — | +2.44% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.79% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.34%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.37% | 0.40 | — | Equilibrium excess return +0.09% at a 2.9% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 4.21% | 0.50 | — | SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| `yield_building_block` | 5.06% | 0.80 | 100% | 4.85% starting yield - 0.00% expected credit loss + 0.21% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 5.16% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **single method** — `yield_building_block` 100%. Final estimate 5.06%, inside the hard [4.21, 6.79] range Exhibit 4 requires.

> I select yield_building_block alone at 5.06%: the 4.85% starting yield, with no credit loss for Treasuries, plus a 0.21% variance add-back. It is the highest-confidence candidate (0.80) and the most defensible input in the fixed-income sleeve (consideration 1). It sits close to the 5.16% auto-blend, but I depart from the blend for two reasons. First, the blend assigns 24% combined weight to historical_erp and regime_adjusted, which embed a non-repeatable secular decline in yields; regime_adjusted also conditions on 'expansion' rather than the late-cycle regime. Second, it gives 18% to a Black-Litterman figure that is a CAPM hedge artefact. The survey's 4.21% would pull the estimate below carry on an implied rate-decline path that I do not adopt at this horizon, given the offsetting inflation risk. Because this sleeve is 30% of the IPS benchmark (consideration 3), I prefer the mechanical, auditable anchor over a blend whose extra weight rests on stale sample-period effects. The implied excess return over T-bills is about 0.8pp, a Sharpe of roughly 0.12 at 6.46% volatility. That modest term premium is consistent with consideration 2's warning that the equity hedge is not guaranteed. Per consideration 5, the 6.46% volatility should be read as a floor for an inflationary state, since the post-1993 sample contains only one real inflation shock (2022). Downstream risk work should stress it rather than take it as central. The estimate lies within the required range [4.21, 6.79]. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.21% | the most pessimistic available candidate is `survey_consensus` at 4.21%, -0.85pp against the judged estimate. SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| **base** | 5.06% | The judge's estimate, 5.06%, by single method across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.79% | the most optimistic available candidate is `regime_adjusted` at 6.79%, +1.73pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.34%); credibility weight 0.72, plus 4.28% T-bill. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Starting yield predicts the return.** Over a horizon close to the duration, the entry yield explains most of the realised return. This is the single most defensible building block in the fixed-income sleeve, and a CMA far from the starting yield needs a reason.
2. **The equity hedge is regime-dependent and it has failed.** The negative stock-bond correlation that makes this the classic diversifier held through the 1998-2020 period and broke in 2022, when both legs fell together. Our own CRO flags this: the 1993-onward panel is almost entirely a falling-yield bull market, so backtested drawdown understates a rate-and-inflation shock.
3. **It is 30% of the IPS benchmark.** An error here moves the tracking-error budget for every candidate portfolio, not just this sleeve's own weight.
4. **Duration around seven and a half years.** Enough price sensitivity that a 100bp yield move is worth roughly 7% of price, so the CMA is sensitive to the path assumed for yields and not only to their level.
5. **Inflation is the asymmetric risk.** A nominal bond has no protection against an inflation surprise, and the sample here contains only one real episode of that. Treat the historical volatility as a floor rather than a central estimate for an inflationary state.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
