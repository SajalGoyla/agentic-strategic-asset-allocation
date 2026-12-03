# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.11%** over 3 years, nominal, against expected volatility of 6.46%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 75%, `survey_consensus` 15%, `regime_adjusted` 10%). The 6 available candidates span 4.21%–6.66% (2.45pp), described as **tight** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> The stage-1 view is late cycle with stagflationary risk at only medium confidence (0.50). The risks cut both ways for a 7.5-year-duration nominal Treasury. Above-trend inflation and restrictive policy argue for yields staying high or rising, which would cost price over a 3-year horizon that is shorter than duration. A 20-30% recession probability argues for rate cuts and capital gains, the classic flight-to-quality outcome. Because the regime call is low-conviction and the two tails roughly offset, I let the starting yield dominate rather than tilting hard toward either. The regime_adjusted candidate gets a modest 10% weight. Its conditional premium (+0.91%) is useful evidence that late-cycle entry points have historically delivered below-average excess returns. But its 133-month sample sits inside the 1990-2026 falling-yield era, and it already shrinks heavily toward the unconditional premium, so I do not lean on it further. The regime_fit signal (-0.10) agrees mildly that this state is below-average for the asset.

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
| yield_level | +5.0700 | +0.753 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the strongest input here. The starting yield of 5.03% (mean of DGS7 and DGS10, matching the ~7.5-year duration) is high against its own history; the yield_level signal is +0.75. That is why yield_building_block carries 75% weight: per Key consideration 1, entry yield explains most of the realised return over a horizon near duration. The 3-year horizon is somewhat shorter than duration (Key consideration 4), so the yield path matters. Roughly 7% of price per 100bp means a modest further rise would erode the carry, and inflation is the asymmetric risk (Key consideration 5). I therefore shade slightly below the yield building block using survey_consensus (15%). The SPF BOND10 median of 4.00% sits well below today's yield, which effectively prices some rate normalisation or capital loss. It may also be partly stale relative to the recent yield level, which is why it gets 15% rather than its confidence-implied share. Two candidates get zero weight. historical_erp (6.66%) is excluded: its +2.44% excess return is the product of a secular fall in yields from ~8% to ~2% that cannot repeat from a 5% start. bl_equilibrium (4.31%) is excluded: its near-zero premium is a CAPM artefact of Treasuries hedging an equity-heavy ETF market portfolio, built on ETF AUM weights, not a valuation statement.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0229 | -0.406 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0048 | -0.260 | price against its 10-month moving average |
| mean_reversion | +0.0988 | +0.016 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0229 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals split cleanly by horizon. Technicals are clearly negative: 12-1 momentum -0.41, relative momentum -0.44 and trend -0.26 all reflect a weak trailing year (-2.24%). The valuation signal is strongly positive (+0.75). Macro alignment signals are essentially zero, showing weak measured sensitivity to today's dimension scores. Momentum in Treasuries is informative over months, not a 3-year horizon, and the high starting yield is precisely the result of the price weakness the technicals record. So I read the technicals as confirming that yields have risen, not as a forecast of further losses of that size. The net composite of +0.17 supports staying close to the starting yield. The modest downward shade from the survey weight is a hedge against the negative momentum persisting while inflation stays above trend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0010 | -0.101 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0836 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.1493 | -0.050 | correlation with the inflation score (+0.15) times its level today (-0.33) |
| monetary_policy_alignment | +0.0065 | -0.002 | correlation with the monetary_policy score (+0.01) times its level today (-0.29) |
| financial_conditions_alignment | -0.0333 | -0.002 | correlation with the financial_conditions score (-0.03) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.46%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.66% | 0.30 | — | +2.44% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 5.57% | 0.25 | 10% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.91% a year (all months +2.34%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.31% | 0.40 | — | Equilibrium excess return +0.09% at a 2.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 4.21% | 0.50 | 15% | SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| `yield_building_block` | 5.23% | 0.80 | 75% | 5.03% starting yield - 0.00% expected credit loss + 0.21% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 5.07% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 75%, `survey_consensus` 15%, `regime_adjusted` 10%. Final estimate 5.11%, inside the hard [4.21, 6.66] range Exhibit 4 requires.

> Final estimate: 5.11% = 0.75 × yield_building_block 5.23 + 0.15 × survey_consensus 4.21 + 0.10 × regime_adjusted 5.57. Dispersion is tight (2.45pp), and per the fixed-income guidance the yield building block is the strongest single candidate. I depart from it by only 0.12pp, for one stated reason: a stagflationary late-cycle state makes the 3-year yield path skewed toward rising rates. With ~7.5 years of duration and no inflation protection, that path would cost price against carry, so I shade modestly toward the survey's lower figure. The plain auto-blend (5.07%) is not used. Its result is close, but it reaches it by giving 13% to historical_erp, which is inflated by the 1990-2026 yield bull market, and 18% to bl_equilibrium, a CAPM hedge artefact. Neither assumption holds today. The estimate sits about 3pp below the historical candidate and close to the 5.03% entry yield, the most defensible anchor. Two concerns bear on how this estimate is used. First, this sleeve is 30% of the IPS benchmark (Key consideration 3), so an aggressive tilt in either direction would move tracking error for every candidate portfolio; that argues for anchoring on yield. Second, the 6.46% covariance volatility should be treated as a floor in an inflationary state, and the stock-bond hedge cannot be assumed after 2022 (Key consideration 2); downstream risk work should stress both. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.21% | the most pessimistic available candidate is `survey_consensus` at 4.21%, -0.90pp against the judged estimate. SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back. |
| **base** | 5.11% | The judge's estimate, 5.11%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.66% | the most optimistic available candidate is `historical_erp` at 6.66%, +1.55pp against the judged estimate. +2.44% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
