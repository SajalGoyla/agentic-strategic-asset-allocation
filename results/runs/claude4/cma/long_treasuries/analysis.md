# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.15%** over 3 years, nominal, against expected volatility of 12.43%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 75%, `bl_equilibrium` 15%, `historical_erp` 10%). The 5 available candidates span 4.19%–8.23% (4.05pp), described as **moderate** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 reads a marginal expansion at the late-cycle boundary with sticky, above-trend inflation, and holds that view at low confidence (0.35, recession probability 20-30%). For the longest nominal duration in the universe, that mix cuts both ways. Sticky inflation is the main threat to a 16-17 year duration sleeve: upside inflation surprises are where this asset loses most, as 2020-2023 showed. A late-cycle turn into a growth shock is where it gains most, helped by convexity. Given the low regime confidence, I give the regime_adjusted candidate (8.23%) zero weight. It conditions on 155 expansion months drawn almost entirely from a 1990-2020 secular decline in yields, so its +4.58% forward excess return reflects that structural tailwind, not something an expansion label predicts today. The recession tilt Exhibit 4 suggests is better captured by convexity in the scenarios than by raising the point estimate.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -8.98% | 10.11% | -1.24 | -1.35 | -12.1% | -5.4% | 50% |
| 3y (36m) | -0.14% | 13.50% | -0.27 | -0.38 | -13.4% | -6.5% | 56% |
| 5y (60m) | -8.46% | 14.61% | -0.79 | -0.97 | -42.0% | -9.4% | 47% |
| 10y (120m) | -2.81% | 13.63% | -0.32 | -0.43 | -47.6% | -9.4% | 50% |
| since_1990 (441m) | 5.08% | 12.12% | 0.24 | 0.37 | -47.6% | -13.1% | 57% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.93 | commodities | -0.31 |
| ig_corporates | +0.77 | cash | +0.08 |
| short_treasuries | +0.69 | us_value | +0.09 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +5.6400 | +0.794 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the decisive input and it is supportive. The 20-30 year yield averages 5.66%, high against its own post-2008 history (the yield_level signal is +0.79). That is about 1.6pp above the 4.03% T-bill. Key consideration 4 asks for an explicit term-premium view. If the average expected short rate over the bond's life is roughly 3.75-4%, the implied term premium is about +1.5pp. That is a clear reversal from the near-zero or negative estimates of the past decade, and I assume it persists rather than compresses fully. However, the 3-year horizon is much shorter than the roughly 16-17 year duration, so the starting yield is a weaker anchor here than for intermediate bonds. A 50bp rise in yields over the horizon would cost about 8% of price, or roughly 2.7pp a year. That is why I trim the yield candidate modestly rather than take it whole.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0352 | -0.277 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0711 | -0.562 | price against its 10-month moving average |
| mean_reversion | +0.0219 | +0.231 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0352 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals split sharply by category. Valuation (+0.79 yield level) and mean reversion (+0.23, after a 47.6% drawdown and a -8.5% 5-year return) point up. Price-based signals point clearly down: trend -0.56, 12-1 momentum -0.28, and relative momentum -0.89, near the bottom of the 18 asset classes. The macro alignment signals are essentially zero, so they add little information. The composite of +0.18 confirms the direction of the yield-based estimate but not its full size. Negative momentum at the 1-3 year horizon argues against adding anything above the starting yield, and in favour of a small hedge toward the equilibrium figure.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0019 | +0.106 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0160 | -0.001 | correlation with the growth score (-0.02) times its level today (+0.05) |
| inflation_alignment | +0.1346 | -0.036 | correlation with the inflation score (+0.13) times its level today (-0.27) |
| monetary_policy_alignment | +0.0179 | -0.004 | correlation with the monetary_policy score (+0.02) times its level today (-0.22) |
| financial_conditions_alignment | +0.0334 | +0.012 | correlation with the financial_conditions score (+0.03) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (12.43%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.98% | 0.30 | 10% | +2.95% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 8.23% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.23%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 4.19% | 0.40 | 15% | Equilibrium excess return +0.16% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.43% | 0.80 | 75% | 5.66% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 6.27% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 75%, `bl_equilibrium` 15%, `historical_erp` 10%. Final estimate 6.15%, inside the hard [4.19, 8.23] range Exhibit 4 requires.

> Governing policy is config/ips.yaml, now ratified. I anchor on yield_building_block (75%), the strongest single candidate for a Treasury: there is no credit loss, the input is fresh FRED DGS20/DGS30 data, and the 0.77pp variance add-back converts the compound yield to the arithmetic convention. I depart from it modestly for two specific reasons. First, the horizon is far shorter than duration, so yield changes rather than the starting yield will dominate realised return. Second, sticky inflation and negative momentum make a further rise in yields plausible. For those reasons I give 15% to bl_equilibrium (4.19%). Its CAPM logic gives an equity-hedging asset almost no premium, and it understates a safe asset's return if taken alone, but it is a reasonable counterweight. I give 10% to historical_erp (6.98%), which is inflated by the 1990-2020 secular fall in yields and so gets a small weight. regime_adjusted gets zero for the same backward-looking bias plus a low-confidence regime call. The result is 6.15%, close to the 6.27% auto-blend. It is about 2.1pp over T-bills, which implies a Sharpe ratio of roughly 0.17 at 12.43% volatility, consistent with a positive but modest term premium. Two caveats from the key considerations do not show in the point estimate or the covariance. Convexity makes the payoff asymmetric in a deflationary shock, which is a real tail-hedge benefit. The sleeve is also not defensive in an inflationary regime: its drawdown exceeded 45% in 2020-2023, so the IPS -25% drawdown limit must be checked at portfolio level.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.19% | the most pessimistic available candidate is `bl_equilibrium` at 4.19%, -1.96pp against the judged estimate. Equilibrium excess return +0.16% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| **base** | 6.15% | The judge's estimate, 6.15%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.23% | the most optimistic available candidate is `regime_adjusted` at 8.23%, +2.08pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.23%); credibility weight 0.72, plus 4.03% T-bill. |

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
- `TLT` (etf): 2002-08-31 to 2026-09-30, 290 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
