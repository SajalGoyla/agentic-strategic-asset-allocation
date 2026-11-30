# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.25%** over 3 years, nominal, against expected volatility of 9.51%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 4 available candidates span 5.01%–6.22% (1.21pp), described as **tight** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession at medium confidence (0.50), with recession probability of 55-75%, but flags energy-driven stagflationary pressure. For the longest-duration nominal sleeve, this is a bet on which surprise dominates. A deflationary growth shock would pull long yields down: at about 16-17 years of duration, a 50bp fall is roughly +8% of price, and convexity adds to the gain. A headline-inflation surprise that forces the Fed to stop easing would hit this sleeve hardest. Exhibit 4 tilts recession judgements toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable here because the full ETF set had not yet listed in 2008. I therefore give the regime-adjusted candidate (6.22%) a 20% weight to reflect the recession tilt. I keep it modest because it rests on only 14 recession months with a credibility weight of 0.19, and the regime label carries an inflation caveat that cuts against the classic flight-to-quality rally.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 9.55% | 8.27% | 0.78 | 1.49 | -5.1% | -2.7% | 58% |
| 3y (36m) | 2.98% | 8.46% | -0.08 | -0.11 | -9.7% | -4.6% | 56% |
| 5y (60m) | 3.86% | 9.90% | 0.13 | 0.17 | -11.6% | -10.0% | 60% |
| 10y (120m) | 6.49% | 9.72% | 0.35 | 0.51 | -12.9% | -10.0% | 60% |
| since_1990 (221m) | 7.98% | 9.31% | 0.44 | 0.65 | -14.2% | -10.0% | 63% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.92 | us_large_cap | -0.27 |
| ig_corporates | +0.77 | emerging_markets | -0.26 |
| short_treasuries | +0.67 | us_value | -0.26 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.5300 | -0.574 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The primary lens is the yield level. DGS20/DGS30 average about 4.55%, which is low against the asset's own post-1980 history (yield_level signal -0.57). At a duration near 16-17 years, the starting yield is a weaker anchor over a 3-year horizon than it would be at a horizon near duration, because a yield move dominates the carry. It is still the only forward-looking and unbiased input available. Term premium assumption: with T-bills at 1.64% after rapid Fed cuts, the 4.55% long yield implies a modestly positive term premium, roughly 1pp above a plausible average short-rate path of about 3-3.5% over 20-30 years. I assume that premium persists and do not bank on further compression. Historical_erp (5.70%) gets zero weight. Its +4.06% excess return was earned during the 1990-2008 secular decline in yields, a repricing tailwind that cannot repeat from a 4.5% start. Adding it to today's abnormally low bill rate only partly offsets that bias. There is no credit loss for Treasuries, so no deduction applies.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1216 | +0.249 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0040 | -0.409 | price against its 10-month moving average |
| mean_reversion | +0.0985 | +0.720 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1216 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are mixed and net mildly bearish (composite -0.16), with no strong directional call. The valuation signal (low yield versus history) and the negative trend (price below its 10-month average after the spring 2008 back-up in yields) argue against reaching for the upper end of the range. Positive 12-1 momentum, relative momentum and the 36-month mean-reversion score reflect the flight-to-quality rally since mid-2007 and a weak 3-year trailing return. They lean the other way. The macro alignment signals are near zero, so measured history does not confirm a reliable recession-rally relationship for this sleeve. I take this as a reason to stay close to the yield anchor rather than lean into the regime candidate. The estimate sits 0.24pp above the yield building block and below the 5.36% auto-blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.0264 | +0.016 | correlation with the growth score (-0.03) times its level today (-0.59) |
| inflation_alignment | +0.0228 | -0.002 | correlation with the inflation score (+0.02) times its level today (-0.10) |
| monetary_policy_alignment | +0.0115 | +0.003 | correlation with the monetary_policy score (+0.01) times its level today (+0.27) |
| financial_conditions_alignment | -0.0998 | +0.055 | correlation with the financial_conditions score (-0.10) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (9.51%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.70% | 0.18 | — | +4.06% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.22% | 0.25 | 20% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.89% a year (all months +4.27%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.01% | 0.80 | 80% | 4.55% starting yield - 0.00% expected credit loss + 0.45% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 5.36% | 0.60 | — | Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 5.25%, inside the hard [5.01, 6.22] range Exhibit 4 requires.

> I set a custom blend of 80% yield_building_block (5.01%) and 20% regime_adjusted (6.22%), for 5.25%, inside the 5.01-6.22% range. Dispersion is tight at 1.21pp, so the choice mostly concerns which inputs are structurally trustworthy. The starting yield is the strongest single predictor for a Treasury with no credit loss, and it carries the bulk of the weight. The regime candidate adds a small recession and deflation-hedge tilt, consistent with Exhibit 4 and with the sleeve's convex, asymmetric payoff in a growth shock. A covariance matrix does not see that convexity, but it does not justify a large adjustment given the stagflation risk. I dropped historical_erp, and implicitly most of the auto-blend's historical component, because its premium comes from a secular yield decline that cannot recur from these levels. Risks: this sleeve is not a safe asset in drawdown terms. The 9.5% volatility understates the tail; a sustained rise in yields of 100bp would cost about 16% of price. Its later 2020-2023 decline exceeded 45%, so portfolios holding it remain subject to the IPS -25% drawdown limit. Confidence is medium. The 3-year horizon is well short of duration, so realised returns will be driven by the direction of the inflation-versus-growth surprise more than by carry. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.01% | the most pessimistic available candidate is `yield_building_block` at 5.01%, -0.24pp against the judged estimate. 4.55% starting yield - 0.00% expected credit loss + 0.45% variance add-back (mean of DGS20, DGS30). |
| **base** | 5.25% | The judge's estimate, 5.25%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.22% | the most optimistic available candidate is `regime_adjusted` at 6.22%, +0.97pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.89% a year (all months +4.27%); credibility weight 0.19, plus 1.64% T-bill. |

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
- `TLT` (etf): 2002-08-31 to 2008-05-31, 70 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
