# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.21%** over 3 years, nominal, against expected volatility of 6.10%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 5 available candidates span 3.99%–5.19% (1.20pp), described as **tight** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50), with a 55-75% recession probability. For a 7-10 year Treasury with about 7.5 years of duration, these two halves pull in opposite directions. Recession and weak financial conditions (-0.56) favour falling yields and capital gains: a 50bp decline spread over three years adds roughly 1.2pp a year. Energy-driven headline inflation caps how far the Fed can ease, and a nominal bond has no protection against an inflation surprise. The regime_adjusted candidate captures the recession tilt, since after past recession months Treasuries earned +5.13% excess. That evidence rests on 14 months and carries only a 0.19 credibility weight. Because the 3-year horizon is shorter than the duration, the yield path matters as well as the level. I give the regime view a modest 20% weight rather than letting it dominate.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 11.40% | 6.72% | 1.20 | 2.39 | -4.2% | -2.4% | 75% |
| 3y (36m) | 4.50% | 5.33% | 0.11 | 0.16 | -4.2% | -2.4% | 58% |
| 5y (60m) | 4.27% | 6.22% | 0.23 | 0.33 | -5.7% | -5.0% | 62% |
| 10y (120m) | 6.28% | 6.35% | 0.46 | 0.72 | -7.6% | -5.0% | 64% |
| since_1990 (221m) | 7.51% | 6.01% | 0.56 | 0.88 | -7.9% | -5.0% | 67% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| long_treasuries | +0.92 | us_large_cap | -0.32 |
| short_treasuries | +0.84 | us_small_cap | -0.32 |
| ig_corporates | +0.74 | emerging_markets | -0.31 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.9900 | -0.565 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Starting yield is the dominant predictor here. The mean of DGS7 and DGS10 is 3.81%, which gives a 3.99% building-block estimate with no credit loss. The yield_level signal (-0.57) shows yields are low against their own history, so there is little income cushion and the valuation lens argues against leaning toward the higher candidates. I excluded historical_erp (5.01%): the 1990-2008 sample is one long secular fall in yields, and its 3.37% excess return mostly reflects capital gains that cannot repeat from a 3.8% starting yield. I excluded survey_consensus (5.19%) for three reasons. It is a 10-year horizon figure rather than a 3-year one. The SPF reading is roughly a quarter old. Its 5% sits about 120bp above today's entry yield with no stated mechanism for that gap.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1284 | +0.465 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0128 | -0.278 | price against its 10-month moving average |
| mean_reversion | +0.1363 | +0.531 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1284 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish (-0.12). The positive technicals (momentum +0.47, relative momentum +0.44) reflect the flight-to-quality rally of the past year, when the 1-year return was 11.4%. That run has pulled yields down and is partly reversing: trend is -0.28 as yields rose in Q2 2008, and mean reversion's +0.53 says the 3-year run is not stretched. The macro alignment scores are close to zero (+0.06 to +0.11), so they add little directional conviction. Overall the signals do not support departing materially above the starting yield. They are consistent with an estimate anchored on the yield plus a small allowance for recession-driven yield declines.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.1026 | +0.060 | correlation with the growth score (-0.10) times its level today (-0.59) |
| inflation_alignment | +0.0475 | -0.005 | correlation with the inflation score (+0.05) times its level today (-0.10) |
| monetary_policy_alignment | +0.0231 | +0.006 | correlation with the monetary_policy score (+0.02) times its level today (+0.27) |
| financial_conditions_alignment | -0.1985 | +0.110 | correlation with the financial_conditions score (-0.20) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.10%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.01% | 0.18 | — | +3.37% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 5.07% | 0.25 | 20% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.13% a year (all months +3.03%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 5.19% | 0.50 | — | SPF median BOND10 5.00% a year over 10 years + 0.19% variance add-back. |
| `yield_building_block` | 3.99% | 0.80 | 80% | 3.81% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 4.60% | 0.57 | — | Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 4.21%, inside the hard [3.99, 5.19] range Exhibit 4 requires.

> The final CMA is 4.21%, a custom blend of 80% yield_building_block (3.99%) and 20% regime_adjusted (5.07%). Dispersion is tight at 1.2pp, so the choice is about anchoring rather than resolving disagreement. Consideration 1 says starting yield predicts the return over a horizon near duration, and nothing here justifies moving far from 3.8-4.0%. The 3-year horizon is shorter than the roughly 7.5-year duration, and recession odds are high, so a small tilt toward the regime evidence is warranted: falling yields would add price return. That evidence is thin (14 months, 0.19 credibility), which is why the tilt is capped at 20%. Historical_erp and survey_consensus get zero weight. The historical figure embeds the 1990-2008 secular yield decline. The survey is a stale, 10-year, above-yield view. On inflation (consideration 5), the asymmetric risk from energy prices argues against the higher candidates. The 6.1% volatility should be treated as a floor in an inflationary state, and the stock-bond hedge is not guaranteed (consideration 2). This sleeve is 30% of the IPS benchmark (consideration 3), so I deliberately kept the estimate conservative and close to the yield anchor. The result sits about 40bp below the auto-blend of 4.60%, which overweights the backward-looking and survey methods. The governing IPS is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.99% | the most pessimistic available candidate is `yield_building_block` at 3.99%, -0.22pp against the judged estimate. 3.81% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| **base** | 4.21% | The judge's estimate, 4.21%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.19% | the most optimistic available candidate is `survey_consensus` at 5.19%, +0.98pp against the judged estimate. SPF median BOND10 5.00% a year over 10 years + 0.19% variance add-back. |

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
- `IEF` (etf): 2002-08-31 to 2008-05-31, 70 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
