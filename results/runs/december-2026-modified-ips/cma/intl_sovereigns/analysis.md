# International Sovereign Bonds — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.50%** over 3 years, nominal, against expected volatility of 8.44%. Judge confidence **low**, selection by **custom blend** (`yield_building_block` 65%, `bl_equilibrium` 20%, `regime_adjusted` 15%). The 5 available candidates span 3.80%–5.55% (1.76pp), described as **tight** dispersion.

## 2. The asset class

**International Sovereign Bonds** (fixed income), tracked by `BWX` against Bloomberg Global Treasury ex-US Capped.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, Japanese, UK, French, Canadian)
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late-cycle, at low confidence (0.40), with restrictive policy (monetary_policy -0.32) and inflation running above trend. Exhibit 4 says late-cycle should tilt toward valuation and regime-adjusted methods. For a sovereign bond book the valuation method is the starting yield, so yield_building_block carries the anchor weight. The regime_adjusted candidate needs a caveat. Its components condition on 155 past 'expansion' months, but stage 1 labels today late-cycle. The macro skill's monthly label and the stage-1 narrative label do not match, so this is not a clean late-cycle conditional. Its -0.84% forward excess return is consistent with the 10-year record of -0.72% a year, and with a late-cycle environment in which the dollar has historically tended to firm as US real rates stay restrictive. Given the label mismatch and its 0.25 confidence, I give it 15% as a modest downside hedge rather than more. If the 25-40% recession probability materialises, global yields would fall and the local bonds would rally. But the dollar's safe-haven bid in a US-led downturn could offset much of that in USD terms, so the regime case for this asset is two-sided. That supports staying near the yield anchor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.08% | 6.62% | -1.16 | -1.21 | -6.7% | -4.5% | 58% |
| 3y (36m) | 0.55% | 8.67% | -0.39 | -0.51 | -7.9% | -4.8% | 58% |
| 5y (60m) | -3.98% | 10.86% | -0.68 | -0.85 | -25.9% | -7.0% | 50% |
| 10y (120m) | -0.72% | 8.71% | -0.32 | -0.42 | -32.2% | -7.0% | 54% |
| since_1990 (443m) | 3.71% | 8.58% | 0.15 | 0.22 | -32.2% | -7.0% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_corporates | +0.92 | commodities | +0.02 |
| ig_corporates | +0.81 | cash | +0.07 |
| usd_em_debt | +0.75 | us_small_cap | +0.43 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.4159 | +0.541 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Consideration 1 frames this choice. BWX is unhedged, so it is a currency position wearing a bond label. Local-bond volatility is low and the ~8.4% USD volatility is mostly FX. I assume the dollar is flat against the basket over 3 years (no forecast of trend appreciation or depreciation). On that assumption the USD return is roughly the local carry, which is why yield_building_block (4.06% yield + 0.36% variance add-back = 4.41%) is the anchor. Yields are now well off the zero/negative floor of the past decade; the German yield-level signal is +0.54, which is cheap against its own history. That is real valuation support. However, the 4.06% is an equal-weighted mean of DE, JP, UK, FR and CA long yields. That overweights the high-yielding UK and underweights Japan, which carries a much larger, lower-yield weight in the capped index. The index-weighted carry is therefore probably somewhat below 4.06%, so the method's headline likely overstates the return. This argues against sitting above the YBB figure. Consideration 4 applies: the yield is local and the holding is unhedged, and I use no hedged-index evidence. The confidence reflects that this method does not forecast the currency leg. Consideration 2 applies: historical_erp (5.55%) is built on 1990-2026 excess returns earned during a secular fall in global yields and a period of near-zero or negative carry in Japan and Europe that cannot repeat from here. It sits above every other candidate for that reason, and I give it zero weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0281 | -0.254 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0228 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.0273 | +0.058 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0281 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.09, but its parts disagree. Valuation (yield_level +0.54) is the strongest positive and backs the carry anchor. Technicals are uniformly weak: trend -0.32, 12-1 momentum -0.25, and relative momentum -0.67, which ranks it near the bottom of the 18. This matches the 1-year (-4.08%) and 5-year (-3.98%) realised losses, which were driven largely by dollar strength and the global rate shock. Macro alignment signals are all close to zero, so the dimension scores give no directional push. I hedge against the negative momentum by placing the estimate below the yield anchor's implied neighbourhood via the regime_adjusted weight, and by excluding historical_erp. I do not chase momentum below carry, because momentum in an FX-dominated asset over a 3-year horizon is a weak guide compared with starting yield.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0006 | -0.053 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0813 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.2315 | -0.040 | correlation with the inflation score (+0.23) times its level today (-0.17) |
| monetary_policy_alignment | +0.0087 | -0.003 | correlation with the monetary_policy score (+0.01) times its level today (-0.32) |
| financial_conditions_alignment | +0.1465 | -0.003 | correlation with the financial_conditions score (+0.15) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.55% | 0.30 | — | +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 3.80% | 0.25 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.44%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.34% | 0.40 | 20% | Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.41% | 0.48 | 65% | 4.06% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.80% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 65%, `bl_equilibrium` 20%, `regime_adjusted` 15%. Final estimate 4.50%, inside the hard [3.80, 5.55] range Exhibit 4 requires.

> Custom blend: 65% yield_building_block (4.41), 20% bl_equilibrium (5.34), 15% regime_adjusted (3.80), 0% historical_erp. This gives 4.50%, inside [3.80, 5.55] and about 30bp below the auto-blend's 4.80%. The auto-blend overstates the return because it gives 21% to historical_erp, which Key consideration 2 says is structurally misplaced: its history was earned in a carry and yield-decline regime that cannot repeat. I removed it entirely. Black-Litterman is kept at a minority weight as an equilibrium cross-check. Its implied excess return depends on a 0.1% ETF-AUM market weight and on the asset's covariance with an equity-heavy portfolio, so it is a thin input. Regime_adjusted gets a small weight despite the expansion/late-cycle label mismatch, because it captures the weak forward record. The key assumption is a flat dollar: a 1% a year move in the USD basket shifts the USD return by roughly 1pp, which swamps the spread between candidates. Key consideration 3 shows clearly here: at 4.50% against a 4.28% T-bill and 8.44% volatility, the ex-ante Sharpe is about 0.03, the weakest of the 18 assets. That is low carry paired with meaningful currency risk. Any case for holding this asset rests on diversification and dollar-hedging properties, not expected excess return. Key consideration 5: it shares the currency leg with intl_corporates, so the two together diversify less than two line items imply, and portfolio construction should treat them that way. Confidence is low because FX dominates the variance and no candidate forecasts it. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.80% | the most pessimistic available candidate is `regime_adjusted` at 3.80%, -0.70pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.44%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 4.50% | The judge's estimate, 4.50%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.55% | the most optimistic available candidate is `historical_erp` at 5.55%, +1.05pp against the judged estimate. +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **This is a currency position wearing a bond label.** Unhedged and USD-denominated, with low local-bond volatility, so exchange rates supply most of the variance. Judging it as a duration asset will produce the wrong answer; say explicitly what you assume the dollar does.
2. **The carry starting point is structurally lower than the US.** Japan and much of Europe spent a decade at or below zero yields, so the long history of this index was earned in conditions that cannot repeat from here. A historical-average method is badly placed on this asset.
3. **The weakest risk-adjusted profile in the universe.** On our inputs it has the lowest ex-ante Sharpe of all eighteen (about 0.05): low yield, meaningful currency volatility. Say so rather than let the number pass unremarked.
4. **Hedged versus unhedged is the biggest definitional choice on this asset,** and we hold the unhedged version. A hedged index would have a quite different return and far lower volatility; do not mix evidence from the two.
5. **It overlaps `intl_corporates` on the currency leg,** so holding both adds less diversification than two line items suggest.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `RPIBX` (active_fund): 1986-10-31 to 2007-10-31, 253 months
- `BWX` (etf): 2007-11-30 to 2026-11-30, 229 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
