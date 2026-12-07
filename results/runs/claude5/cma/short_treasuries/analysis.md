# Short-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.80%** over 3 years, nominal, against expected volatility of 1.69%. Judge confidence **high**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 5 available candidates span 4.22%–5.07% (0.86pp), described as **tight** dispersion.

## 2. The asset class

**Short-Term Treasuries** (fixed income), tracked by `SHY` against ICE US Treasury 1-3 Year.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS1`, `DGS2`, `DGS3`); carry is almost the whole return
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Late-cycle with stagflationary risk and restrictive real rates, at medium confidence, with a 20-30% recession probability. For a roughly 1.9-year-duration Treasury ladder the regime matters mainly through the path of short rates over the horizon. If the Fed eases into a slowdown, the sleeve earns a modest price gain early but reinvests the maturing 1-3 year paper at lower yields in the third year. Over a 3-year horizon, somewhat longer than duration, these partly offset, and reinvestment risk is the residual exposure (Key consideration 5). That residual argues for shading slightly below the starting yield. The regime_adjusted candidate quantifies it: excess returns in the 3 years after late-cycle months averaged +0.38% against +0.68% unconditionally. It is a forward-looking, regime-specific cross-check, so it gets the 20% complement to the yield anchor. Stagflation risk works the other way: if inflation keeps policy restrictive, yields stay high and the starting-yield estimate is, if anything, conservative. No credit risk is present, so recession only affects the rate path.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 1.70% | 1.34% | -1.52 | -1.62 | -0.5% | -0.5% | 83% |
| 3y (36m) | 3.79% | 1.60% | -0.37 | -0.46 | -0.6% | -0.6% | 81% |
| 5y (60m) | 2.02% | 2.09% | -0.95 | -1.08 | -4.9% | -1.4% | 67% |
| 10y (120m) | 1.77% | 1.65% | -0.45 | -0.56 | -5.4% | -1.4% | 63% |
| since_1990 (443m) | 3.64% | 1.77% | 0.53 | 0.87 | -5.4% | -1.4% | 73% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.85 | commodities | -0.26 |
| long_treasuries | +0.69 | us_small_cap | +0.05 |
| intl_sovereigns | +0.66 | us_value | +0.07 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.8600 | +0.728 | DGS2: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens is the yield level itself. The mean of DGS1/DGS2/DGS3 is 4.82%, high against its own post-2008 history (yield_level signal +0.73). It sits about 60bp above the 4.22% T-bill, so the front end slopes upward and roll-down adds to return rather than subtracting (Key consideration 4). The yield_building_block captures carry; roll-down is small at this maturity and is not separately added. The variance add-back is negligible at 1.7% volatility and expected credit loss is zero. I down-weighted two candidates on structural grounds rather than by their confidence scores:
- historical_erp (5.07%) sits on a 1990-2026 sample dominated by a secular fall in yields, which inflated bond excess returns with capital gains that cannot repeat from today's starting point. It gets no weight.
- bl_equilibrium (4.22%) assigns a zero premium because short Treasuries hedge the equity-heavy ETF market portfolio and carry a 1.7% weight. That is a CAPM artefact, not a view on carry. It also gets no weight.
The auto-blend would give these two 40% of its weight, which is why I did not accept it.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0160 | -0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0066 | -0.026 | price against its 10-month moving average |
| mean_reversion | +0.1122 | -0.487 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0160 | +0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.26. Its bullish component is the valuation signal: the starting yield is high, and that is the dominant predictor of short-bond returns. This confirms anchoring on the yield building block. The technical signals are weak and mostly noise for an asset whose return is carry. The -0.49 mean-reversion reading reflects the 3-year recovery run after the 2022 drawdown, not a stretched valuation, so I do not hedge against it. The macro alignment scores are all within ±0.06, consistent with the asset's low sensitivity at this duration. Net, the signals support an estimate near the starting yield rather than a large adjustment in either direction.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0001 | -0.025 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.2996 | -0.022 | correlation with the growth score (-0.30) times its level today (+0.07) |
| inflation_alignment | +0.1857 | -0.062 | correlation with the inflation score (+0.19) times its level today (-0.33) |
| monetary_policy_alignment | -0.0707 | +0.020 | correlation with the monetary_policy score (-0.07) times its level today (-0.29) |
| financial_conditions_alignment | -0.0362 | -0.003 | correlation with the financial_conditions score (-0.04) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (1.69%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.07% | 0.30 | — | +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.69% | 0.25 | 20% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.38% a year (all months +0.68%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.22% | 0.40 | — | Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.83% | 0.80 | 80% | 4.82% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 4.71% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 4.80%, inside the hard [4.22, 5.07] range Exhibit 4 requires.

> Final estimate: 4.80%, built as 80% yield_building_block (4.83%) and 20% regime_adjusted (4.69%). It sits within the [4.22, 5.07] range and 2bp below the 4.82% starting yield.

Why this anchor. Carry is essentially the whole return for this asset (Key consideration 1). The starting yield is the strongest predictor at a horizon close to its duration, so it carries most of the weight. The small regime_adjusted share prices in late-cycle reinvestment risk if short rates are cut before the horizon ends.

What I excluded and why. historical_erp is biased upward by the 1990-2026 secular fall in yields. bl_equilibrium assigns a near-zero premium as a CAPM artefact for an asset that hedges equities. Both are excluded rather than averaged in, even though dispersion is tight; that is why I did not accept the 4.71% auto-blend.

Sharpe flag for downstream agents (Key consideration 2). At 4.80% against a 4.22% T-bill and 1.69% volatility, the implied Sharpe is about 0.34. That is lower than the ~0.52 noted in the asset file, but it is still among the highest in the universe, because a small term premium divided by a very small volatility gives a large ratio. Return-optimised portfolio-construction methods will tend to crowd into this sleeve.

Near-substitute for cash (Key consideration 3). This sleeve is highly correlated with cash. Large combined weights in short_treasuries and cash amount to a single front-end rate position, not two diversifiers.

Governance and inputs. The governing IPS (config/ips.yaml) has ratified status. Survey consensus is unavailable for this asset; the stage-1 macro view was used in its place through the regime logic. No flow or positioning view is claimed.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.22% | the most pessimistic available candidate is `bl_equilibrium` at 4.22%, -0.58pp against the judged estimate. Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 4.80% | The judge's estimate, 4.80%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.07% | the most optimistic available candidate is `historical_erp` at 5.07%, +0.27pp against the judged estimate. +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Carry is the return.** With duration near two years, price change is a small share of total return over a three-year horizon. The starting yield plus roll-down is close to the whole estimate, which makes this one of the most reliable CMAs in the universe.
2. **Watch the Sharpe ratio it implies.** On our inputs this asset has the highest ex-ante Sharpe of all eighteen - about 0.52 against 0.39 for the next best - because a small term premium divided by 1.7% volatility is a large ratio. That is arithmetically correct and it makes every return-optimised PC method crowd into it. Flag it in your rationale so the downstream agents are not surprised.
3. **It is a near-substitute for cash.** High correlation with `cash` and little independent diversification value. A portfolio holding large weights in both is holding one position.
4. **Roll-down matters when the curve slopes up.** A 3-year bond held for a year becomes a 2-year bond and is repriced at a lower yield, adding return beyond the coupon. An inverted curve reverses that, so the sign of the roll depends on the curve shape today.
5. **Reinvestment risk, not price risk, is the exposure.** Falling short rates hurt this sleeve over a 3-year horizon even though they raise its price today.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
