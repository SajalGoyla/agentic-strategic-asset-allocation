# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.84%** over 3 years, nominal, against expected volatility of 12.43%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 5 available candidates span 4.44%–8.47% (4.04pp), described as **moderate** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late-cycle, but only at low confidence (0.40), with restrictive policy (-0.32), above-trend inflation and a 25-40% recession probability. For the most rate-sensitive sleeve in the universe (duration about 16-17 years), these forces pull in opposite directions. Sticky inflation and a term premium that could rebuild threaten the price: a 50bp rise in the long yield costs roughly 8%. A growth shock or recession would push yields down, and convexity would make the gain larger than an equal-sized loss. That asymmetry is a real tail-hedge property that the covariance matrix cannot see. Exhibit 4 tilts late-cycle judgment toward regime-adjusted methods, but here the regime_adjusted candidate is built on the 155 months labelled 'expansion', not on today's late-cycle label. It also inherits the 1990-2026 secular fall in yields, so its 8.47% does not describe the current environment. I give it zero weight. The low regime confidence argues for anchoring on the most mechanical candidate rather than on any regime-conditioned history.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -5.40% | 11.82% | -0.73 | -0.93 | -12.1% | -5.4% | 50% |
| 3y (36m) | 0.41% | 12.21% | -0.26 | -0.35 | -13.4% | -6.5% | 58% |
| 5y (60m) | -8.39% | 14.74% | -0.79 | -0.97 | -42.0% | -9.4% | 47% |
| 10y (120m) | -0.99% | 13.44% | -0.19 | -0.27 | -47.6% | -9.4% | 52% |
| since_1990 (443m) | 5.21% | 12.12% | 0.25 | 0.39 | -47.6% | -13.1% | 57% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.93 | commodities | -0.30 |
| ig_corporates | +0.76 | cash | +0.06 |
| short_treasuries | +0.69 | us_value | +0.11 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +5.3000 | +0.715 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens is the yield level. The mean of DGS20 and DGS30 is 5.31%, high against post-2008 history, which is why the yield_level signal reads +0.72. Over long horizons the starting yield is the dominant predictor of a Treasury's return. There is no credit loss, and the 0.77pp add-back converts the yield to an arithmetic mean at roughly 12.4% volatility. One caveat matters here: the 3-year horizon is far shorter than the bond's duration, so realised return will depend heavily on yield changes, not just carry. On the term premium (Key consideration 4), the long yield sits about 100bp above the 4.28% T-bill. If short rates drift modestly lower from restrictive levels, that spread implies a term premium of roughly +0.5 to +1.0pp. This is positive but modest, and it is the difference between this sleeve and intermediate Treasuries. The BL equilibrium excess of only +0.16% reflects the CAPM view that long Treasuries hedge an equity-heavy market and so earn little premium. I give it a small weight as a haircut against assuming the full yield is earned if the term premium compresses or inflation surprises upward. historical_erp (7.35%) is excluded: its +3.07% excess over T-bills was earned during a four-decade bull market in bonds driven by falling yields, which cannot repeat from today's starting point.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0492 | -0.322 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0100 | -0.177 | price against its 10-month moving average |
| mean_reversion | +0.0339 | +0.203 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0492 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals disagree. Valuation is clearly bullish (yield_level +0.72), and mean_reversion (+0.20) reflects the weak 3- and 5-year returns: a 5-year return of -8.39% and a 47.6% maximum drawdown in the 2020-2023 sell-off. The technical signals are negative: momentum -0.32, trend -0.18, and relative momentum -0.78, ranking near the bottom of the 18 assets. The macro alignment signals are close to zero, so the dimension scores carry little measured information for this asset. The composite is +0.19. I read it as supporting a return near the yield anchor rather than above it. The weak technicals argue against leaning on the higher historical candidates, and the strong yield signal argues against falling to the equilibrium floor. The chosen 5.84% sits just below the yield building block, which hedges against the negative trend without overriding the valuation signal.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0018 | +0.098 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0262 | -0.002 | correlation with the growth score (-0.03) times its level today (+0.07) |
| inflation_alignment | +0.1602 | -0.028 | correlation with the inflation score (+0.16) times its level today (-0.17) |
| monetary_policy_alignment | +0.0245 | -0.008 | correlation with the monetary_policy score (+0.02) times its level today (-0.32) |
| financial_conditions_alignment | +0.0124 | -0.000 | correlation with the financial_conditions score (+0.01) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (12.43%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.35% | 0.30 | — | +3.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 8.47% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.20%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.44% | 0.40 | 15% | Equilibrium excess return +0.16% at a 3.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.09% | 0.80 | 85% | 5.31% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 6.27% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 5.84%, inside the hard [4.44, 8.47] range Exhibit 4 requires.

> I weight yield_building_block 85% and bl_equilibrium 15%, giving 0.85×6.09 + 0.15×4.44 = 5.84%, inside the [4.44, 8.47] range. The yield building block is the strongest candidate for a Treasury sleeve. It is mechanical, has no credit-loss term to double count, and rests on a high starting yield. I depart from it slightly for a specific reason: the 3-year horizon is much shorter than the 16-17 year duration. Combined with above-trend inflation, that exposes the sleeve to further losses if yields rise (Key consideration 5), and the BL weight trims about 0.25pp for that risk. The two history-based candidates, historical_erp and regime_adjusted, get zero weight. Both are inflated by the secular decline in yields since 1990, and regime_adjusted is conditioned on an 'expansion' label that does not match today's late-cycle call. I also did not use the auto-blend, because it hands 31% to those two methods purely on their stated confidence. The implied excess over T-bills is about 1.6pp arithmetic, of which about 0.8pp is variance add-back, so the term premium assumed is modest and positive. On Key consideration 2, this is not a low-risk defensive asset. At 12.4% volatility and with a history of drawdowns above 45%, any allocation must be sized against the -25% IPS drawdown limit, while convexity gives it genuine value as a deflation and recession hedge. Governing policy is config/ips.yaml, whose status is ratified. Confidence is medium: the anchor is strong, but the horizon-duration mismatch leaves wide uncertainty around the point estimate.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.44% | the most pessimistic available candidate is `bl_equilibrium` at 4.44%, -1.40pp against the judged estimate. Equilibrium excess return +0.16% at a 3.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 5.84% | The judge's estimate, 5.84%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.47% | the most optimistic available candidate is `regime_adjusted` at 8.47%, +2.63pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.20%); credibility weight 0.72, plus 4.28% T-bill. |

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
- `TLT` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
