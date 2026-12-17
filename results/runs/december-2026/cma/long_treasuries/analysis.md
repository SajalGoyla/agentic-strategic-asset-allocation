# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.76%** over 3 years, nominal, against expected volatility of 12.43%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `bl_equilibrium` 20%). The 5 available candidates span 4.44%–8.47% (4.04pp), described as **moderate** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40), with recession odds of 25-35%. For the longest-duration asset in the universe, that is a two-sided bet. A deflationary growth shock would produce large convex gains. An upward inflation surprise would produce the largest nominal-duration loss in the universe. Exhibit 4 tilts late-cycle judgments toward valuation and regime methods. Here the valuation method is the starting yield. The regime_adjusted candidate cannot serve as the regime method: it conditions on past 'expansion' months, which does not match today's late-cycle label. Its 8.47% also rests on forward windows drawn mostly from the 1990-2020 secular fall in yields. I give it zero weight. Restrictive policy (monetary score -0.32) argues against assuming large near-term yield declines, so I do not lean toward the upper end of the range.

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

> The yield level is the primary lens, and it is attractive against history: the DGS30 yield_level signal is +0.72, and the DGS20/DGS30 starting yield is 5.31%. The building block converts that into 6.09% arithmetic, which includes a 0.77pp variance add-back. With T-bills at 4.28%, the curve offers about 1pp of term spread. My term-premium assumption is modest and positive, roughly 0.5-1.0pp over the expected average short rate. That is higher than the near-zero or negative estimates of the past decade, but not enough to justify the historical 3pp excess. This term premium is what separates this sleeve from intermediate Treasuries. One caveat weakens the yield anchor: the 3-year horizon is far shorter than the roughly 16-17 year duration. Realised return over the horizon will therefore be dominated by yield changes rather than carry, since a 100bp move is worth about 16% of price. Convexity adds a positive skew that the symmetric covariance volatility of 12.43% does not capture. I treat that as a hedge property, not as an addition to the mean.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0492 | -0.322 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0100 | -0.177 | price against its 10-month moving average |
| mean_reversion | +0.0339 | +0.203 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0492 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals conflict along their usual axis. Valuation is clearly bullish (yield_level +0.72), and mean reversion is mildly positive (+0.20) after a 5-year return of -8.4%. The technicals are bearish: relative momentum -0.78, momentum -0.32, trend -0.18. The macro alignment signals are all close to zero, which confirms that the measured factor exposures carry little information today. The composite is +0.19. Starting yield is the dominant predictor of bond returns at multi-year horizons, and momentum has a weak record at that horizon. So I confirm the direction of the yield anchor rather than overriding it. I use the negative momentum and the restrictive-policy backdrop as the reason to hedge modestly below it, not above.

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
| `bl_equilibrium` | 4.44% | 0.40 | 20% | Equilibrium excess return +0.16% at a 3.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.09% | 0.80 | 80% | 5.31% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 6.27% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `bl_equilibrium` 20%. Final estimate 5.76%, inside the hard [4.44, 8.47] range Exhibit 4 requires.

> I anchor on yield_building_block (80%), as the shared guidance prescribes for fixed income. Its inputs (DGS20/DGS30) are current and asset-specific, with no credit loss to double count. I blend in 20% bl_equilibrium as a deliberate haircut, for three reasons. First, the 3-year horizon is much shorter than duration, so carry is a noisier predictor of return here than for intermediate bonds. Second, policy remains restrictive while stagflation risk is non-trivial, and this sleeve is the worst inflation hedge in the universe. Third, BL's near-zero equilibrium premium reflects the asset's role as an equity hedge; I treat it as a floor on the term premium, not a forecast. I exclude historical_erp (7.35%) and regime_adjusted (8.47%). Both are inflated by the 1990-2026 secular decline in yields, which cannot repeat from today's level. regime_adjusted also conditions on the wrong regime label. The result, 0.8 x 6.09 + 0.2 x 4.44 = 5.76%, sits inside [4.44, 8.47] and slightly below the 6.27% auto-blend. It implies about 1.5pp of arithmetic excess over T-bills, or a Sharpe ratio near 0.12 at 12.43% volatility. Long Treasuries are not a low-risk holding: their 10-year maximum drawdown was -47.6%, and the IPS -25% portfolio drawdown limit binds on any portfolio holding them. Their value lies in convex deflation-shock protection, not in a high expected return. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.44% | the most pessimistic available candidate is `bl_equilibrium` at 4.44%, -1.32pp against the judged estimate. Equilibrium excess return +0.16% at a 3.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 5.76% | The judge's estimate, 5.76%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.47% | the most optimistic available candidate is `regime_adjusted` at 8.47%, +2.71pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.20%); credibility weight 0.72, plus 4.28% T-bill. |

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
- **The governing IPS (v0.2) is ratified.**
