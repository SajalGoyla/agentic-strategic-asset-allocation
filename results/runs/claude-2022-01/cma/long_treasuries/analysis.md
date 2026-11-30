# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.20%** over 3 years, nominal, against expected volatility of 11.88%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `bl_equilibrium` 20%). The 5 available candidates span -0.23%–5.48% (5.70pp), described as **moderate** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late-cycle with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). For the most rate-sensitive sleeve in the universe (duration about 16-17 years, so roughly 16% of price per 100bp), that is the worst setup for a long-duration nominal bond. The risk to the starting yield is skewed toward a rise as the policy path reprices and inflation stays high. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods. Here the regime_adjusted candidate (5.37%) is really the same 1990-2021 sample as the historical one, conditioned on late-cycle months. It shrinks heavily toward the unconditional premium, and its 'next 3 years' outcomes were earned while yields fell secularly from about 8% to 2%. It does not describe a late-cycle episode that starts at a 2% yield with inflation above 5%, so I gave it zero weight. The valuation-based candidate for a bond is the starting yield, so the regime tilt goes there. I also put a modest weight on the equilibrium view, which reflects the sleeve's role as an equity hedge.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.60% | 12.28% | -0.33 | -0.44 | -13.9% | -5.7% | 50% |
| 3y (36m) | 8.76% | 13.77% | 0.62 | 1.17 | -20.1% | -5.7% | 56% |
| 5y (60m) | 6.68% | 11.76% | 0.52 | 0.94 | -20.1% | -5.7% | 57% |
| 10y (120m) | 4.48% | 12.05% | 0.38 | 0.63 | -20.1% | -8.2% | 51% |
| since_1990 (384m) | 7.43% | 11.56% | 0.46 | 0.75 | -21.8% | -13.1% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.93 | commodities | -0.42 |
| short_treasuries | +0.66 | us_value | -0.40 |
| ig_corporates | +0.58 | us_small_cap | -0.40 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +2.0700 | -0.603 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The primary lens is the yield level and the term premium. The 20/30-year yield averages about 2.10%, near the bottom of its post-1980 history, and the yield_level signal is -0.60. The T-bill yield is 0.19%, but markets already price several hikes, so the expected average short rate over the bond's life absorbs most of the roughly 190bp curve slope. My assumption is a term premium near zero to slightly negative, in line with model estimates for much of the past decade. That leaves little compensation for duration risk beyond the starting yield. The yield_building_block candidate, 2.81%, is the 2.10% starting yield plus a 0.71pp arithmetic variance add-back, with no credit loss on Treasuries. Over a 3-year horizon, which is well short of a 17-year duration, a rise in yields is not offset by reinvestment. A 50bp rise over the horizon costs roughly 8% of price, about 2.7pp a year. That is why I shade below the yield block rather than above it. Convexity gives a genuine positive asymmetry for large yield falls, a real tail-hedge value that the symmetric covariance does not capture. It does not justify the 5%+ historical figures.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0200 | -0.390 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0328 | +0.046 | price against its 10-month moving average |
| mean_reversion | +0.2799 | -0.231 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0200 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals are clearly bearish (composite -0.33). The yield level is low (-0.60), 12-1 momentum is negative (-0.39), relative momentum is weak (-0.22), and the 36-month mean-reversion score is negative (-0.23) after the strong 2019-2020 run. Regime fit is also negative (-0.11). Trend is only marginally positive (+0.05). The macro alignment signals are essentially zero, because the measured correlations with the dimension scores are tiny. The signals therefore confirm the direction of the yield and equilibrium candidates and contradict the backward-looking historical methods. I hedged by setting the estimate below the yield block (2.20% versus 2.81%). I did not go to the equilibrium floor, because signals are short-horizon and the starting yield still dominates 3-year bond returns.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0019 | -0.108 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0023 | -0.000 | correlation with the growth score (+0.00) times its level today (-0.01) |
| inflation_alignment | -0.0090 | +0.002 | correlation with the inflation score (-0.01) times its level today (-0.19) |
| monetary_policy_alignment | -0.0805 | -0.002 | correlation with the monetary_policy score (-0.08) times its level today (+0.02) |
| financial_conditions_alignment | -0.1769 | -0.013 | correlation with the financial_conditions score (-0.18) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (11.88%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.48% | 0.30 | — | +5.29% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 5.37% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +4.85% a year (all months +5.68%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | -0.23% | 0.40 | 20% | Equilibrium excess return -0.42% at a 1.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.81% | 0.80 | 80% | 2.10% starting yield - 0.00% expected credit loss + 0.71% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 2.94% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `bl_equilibrium` 20%. Final estimate 2.20%, inside the hard [-0.23, 5.48] range Exhibit 4 requires.

> Final estimate: 2.20%, weighted 80% yield_building_block (2.81) and 20% bl_equilibrium (-0.23); 0.8*2.81 + 0.2*(-0.23) = 2.20. The governing IPS (config/ips.yaml) is ratified.

**Why the yield block anchors.** For a Treasury at a horizon related to duration, the starting yield is the strongest single predictor. It carries the highest confidence (0.80) and there is no credit loss to net out.

**Why the historical methods get zero weight.** I excluded historical_erp (5.48) and regime_adjusted (5.37) as structurally inapplicable in this environment. Their roughly 5% excess returns were earned during a four-decade secular fall in yields from about 8% to 2%, and that cannot repeat from a 2.1% starting point. Including them would add more than 2pp of hindsight return.

**Why the equilibrium view gets 20%.** The bl_equilibrium estimate (-0.23) is near zero because long Treasuries hedge the equity-heavy market portfolio. The ETF-size weight is only a proxy, which is why it gets a minority weight. It does capture two things: investors pay for that hedge through a low or negative term premium, and late-cycle tightening raises the risk of a rise in yields over a 3-year horizon much shorter than the 16-17 year duration.

**Term premium assumption.** I assume a roughly zero term premium, against an expected short-rate path that is rising. Relative to intermediate Treasuries, that means this sleeve earns little extra expected return for much more rate and inflation risk.

**Risk characterisation.** This sleeve is a deflation and growth-shock hedge with convex upside in a sharp rally. It is a poor inflation hedge, with the largest loss in the universe if inflation surprises upward. Despite its 'safe' label it has equity-like drawdown potential: the 2020-2023 decline of over 45% is the scale of risk, against the IPS limit of -25%. The 11.9% volatility understates that tail. The 2.20% estimate implies a Sharpe ratio near 0.17, which is appropriately poor for the risk.

**Confidence.** Medium: the yield anchor is firm, but the size of the rate-path adjustment is a judgment call.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | -0.23% | the most pessimistic available candidate is `bl_equilibrium` at -0.23%, -2.43pp against the judged estimate. Equilibrium excess return -0.42% at a 1.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 2.20% | The judge's estimate, 2.20%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.48% | the most optimistic available candidate is `historical_erp` at 5.48%, +3.28pp against the judged estimate. +5.29% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most rate-sensitive asset in the universe.** Duration around sixteen to seventeen years, so a 100bp move in yields is worth roughly 16% of price. Nothing else here responds to rates on that scale.
2. **A 'safe' asset with equity-like drawdown.** The 2020-2023 decline exceeded 45% peak to trough, deeper than most equity sleeves suffered in the same window. Any narrative calling this a defensive holding has to address that, and the -25% IPS drawdown limit applies to portfolios holding it.
3. **Convexity makes the response asymmetric.** For large yield moves the price gain from falling yields exceeds the loss from an equal rise. That is a genuine positive for a tail hedge and it is invisible to a covariance matrix, which sees only symmetric variance.
4. **The term premium is the judgement call.** Expected return decomposes into the expected average short rate plus a term premium, and estimates of that premium have been near zero or negative for much of the past decade. Say what you assume for it; it is the difference between this sleeve and intermediate Treasuries.
5. **A poor inflation hedge and a good deflation hedge.** The longest nominal duration means the largest loss if inflation surprises upward, and the largest gain in a deflationary growth shock. It is a bet on the direction of that surprise.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2021-12-31, 233 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
