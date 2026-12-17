# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.94%** over 3 years, nominal, against expected volatility of 6.46%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 85%, `survey_consensus` 8%, `bl_equilibrium` 8%). The 6 available candidates span 4.21%–6.79% (2.58pp), described as **tight** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy and stagflationary risk at only medium confidence (0.40), with a 25-35% recession probability. For a 7-10 year Treasury the two plausible exits from this state pull in opposite directions. A slide into recession would bring yields down and price gains, worth roughly 7% per 100bp at about 7.5 years of duration. A stagflationary turn would push yields up with no inflation protection; this is the 2022 pattern in which the equity hedge failed (Key considerations 2 and 5). With the outcomes this balanced and the regime call this uncertain, I do not make a directional yield-path bet. That points to the starting yield as the anchor. The regime_adjusted candidate (6.79%) conditions on months labelled 'expansion', which is not the late-cycle regime stage 1 identified. Its sample is also drawn from the 1990-2026 secular decline in yields. I gave it zero weight rather than letting it carry its 0.25 confidence into the blend.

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

> The valuation lens for this asset is the yield level, and at 4.85% (mean of DGS7/DGS10) it sits high against its own post-1990 history (yield_level signal +0.72). That makes yield_building_block (5.06%) the most defensible candidate: over a horizon near duration, entry yield explains most of the realised return (Key consideration 1). Three reasons justify shading slightly below it. First, the 3-year horizon is well short of the ~7.5-year duration, so yield changes are not fully washed out. Second, inflation is the asymmetric risk for a nominal bond, and the historical volatility of 6.46% should be read as a floor in an inflationary state. Third, SPF BOND10 (4.21%) and the CAPM equilibrium (4.37%) both sit below the starting yield. Each gets a small weight. Neither gets more, because SPF is a 10-year view and the equilibrium excess return of +0.09% largely reflects Treasuries' hedge role in an ETF-weighted market. historical_erp (6.72%) is excluded: its +2.44% excess return was earned during a falling-yield bull market that cannot repeat from here.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0229 | -0.406 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0048 | -0.260 | price against its 10-month moving average |
| mean_reversion | +0.0988 | +0.016 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0229 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Composite +0.17, but the components disagree. Valuation (yield level +0.72) is clearly bullish and backs a CMA close to the starting yield. The technicals are negative: momentum -0.41, relative momentum -0.44, trend -0.26. They reflect the -2.24% trailing year and a rising-yield path. Those are short-horizon price signals with little predictive power for a 3-year bond return once the entry yield is known, so I do not chase them. They do argue against assuming yields fall from here, which supports not adding any expected capital gain above the starting yield. The macro alignment signals are essentially zero, consistent with the balanced recession-versus-stagflation risk. The net reading is to anchor on yield and hedge modestly downward.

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
| `bl_equilibrium` | 4.37% | 0.40 | 8% | Equilibrium excess return +0.09% at a 2.9% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 4.21% | 0.50 | 8% | SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| `yield_building_block` | 5.06% | 0.80 | 85% | 4.85% starting yield - 0.00% expected credit loss + 0.21% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 5.16% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `survey_consensus` 8%, `bl_equilibrium` 8%. Final estimate 4.94%, inside the hard [4.21, 6.79] range Exhibit 4 requires.

> Intermediate Treasuries are 30% of the IPS benchmark, which is ratified (Key consideration 3). An error here moves tracking error for every candidate portfolio, so I favour the most defensible building block over a confidence-weighted average. The blend puts 85% on yield_building_block (5.06%), 7.5% on survey_consensus (4.21%) and 7.5% on bl_equilibrium (4.37%), giving 4.94%. That is about 10bp below the 4.85% starting yield plus variance add-back, and within the [4.21, 6.79] range. I gave zero weight to historical_erp and regime_adjusted. Both are backward-looking and drawn from a secular decline in yields, and regime_adjusted conditions on an 'expansion' label that does not match today's late-cycle call. The auto-blend (5.16%) gives those two methods 24% combined weight and so overstates the return through structurally inapplicable inputs. The small downward shade from the pure starting yield reflects three things: a 3-year horizon shorter than duration, the asymmetric inflation risk to a nominal bond, and an external consensus below current yields. Credit loss is correctly zero for Treasuries. Volatility of 6.46% should be treated as a lower bound in an inflation shock, and the PC stage should not rely on a stable negative stock-bond correlation.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.21% | the most pessimistic available candidate is `survey_consensus` at 4.21%, -0.73pp against the judged estimate. SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| **base** | 4.94% | The judge's estimate, 4.94%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.79% | the most optimistic available candidate is `regime_adjusted` at 6.79%, +1.85pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.34%); credibility weight 0.72, plus 4.28% T-bill. |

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
- **The governing IPS (v0.2) is ratified.**
