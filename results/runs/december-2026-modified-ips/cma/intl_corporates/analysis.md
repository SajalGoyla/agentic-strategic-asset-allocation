# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.56%** over 3 years, nominal, against expected volatility of 9.16%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `bl_equilibrium` 25%, `regime_adjusted` 15%). The 5 available candidates span 4.69%–6.34% (1.65pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at low confidence (0.40), with restrictive policy (monetary_policy -0.32), inflation still above trend and high-yield spreads widening. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. For a bond the valuation method is the starting yield, so yield_building_block is the anchor at 60%. The regime_adjusted candidate (4.69%) is conditioned on 'expansion' months, not today's late-cycle label, so its input does not match the stage-1 call. I still give it 15%: it is the only candidate carrying the late-cycle warning that forward excess returns for this asset have been near zero after benign periods. Low regime confidence argues against leaning on it harder. Late-cycle conditions also argue against historical_erp, which is set to zero (see rationale).

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -4.10% | 7.55% | -1.01 | -1.08 | -7.4% | -4.7% | 58% |
| 3y (36m) | 3.28% | 8.36% | -0.09 | -0.12 | -7.4% | -4.7% | 64% |
| 5y (60m) | -1.85% | 11.67% | -0.44 | -0.55 | -30.1% | -8.2% | 57% |
| 10y (120m) | 1.07% | 10.09% | -0.09 | -0.12 | -34.9% | -8.6% | 57% |
| since_1990 (443m) | 4.47% | 9.23% | 0.22 | 0.33 | -34.9% | -8.6% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_sovereigns | +0.92 | cash | +0.05 |
| usd_em_debt | +0.84 | commodities | +0.19 |
| ig_corporates | +0.83 | long_treasuries | +0.49 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.4159 | +0.541 | IRLTLT01DEM156N: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +1.0300 | +0.672 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> Valuation is supportive. Both the German long yield and the US IG spread sit high against their own histories (yield_level +0.54, credit_spread +0.67). For a bond the starting yield is the best predictor of return over a horizon near duration. Three caveats shade the estimate below the 5.73% yield candidate.

1. The yield is an equal mean of German and UK long yields. The index is mostly EUR-denominated issuance, so giving the UK an equal share likely overstates the true local yield.
2. The 1.03% spread is the US IG spread (BAMLC0A0CM), a proxy. European credit cycles are correlated with US ones but not identical, and the estimate inherits that approximation.
3. The 0.10% credit loss is netted once against that spread and not subtracted again.

Most important, this is a local-currency yield on an unhedged USD holding. The dollar is the first driver of this asset's return, and no candidate forecasts it, so the yield anchor carries currency risk the number does not show.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0226 | -0.267 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0354 | -0.450 | price against its 10-month moving average |
| mean_reversion | +0.1072 | -0.093 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0226 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.13, but it splits.

- Valuation signals are clearly positive: wide spreads and high yields, consistent with a starting-yield anchor in the mid-5s.
- Technical signals are uniformly negative: trend -0.45, relative momentum -0.33, momentum -0.27. These match the -4.1% one-year return and largely reflect currency and rate moves over the past year.
- Macro alignments are all near zero, so they neither confirm nor contradict.

I hedge the positive valuation read against the weak technicals by mixing the lower regime_adjusted candidate in alongside BL, rather than taking the yield candidate outright. Technicals over a 3-year horizon are weak predictors for bonds, so the hedge is modest. There is no sourced fund-flow or positioning view: the pipeline runs no web search, and no survey consensus exists for this asset.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0003 | -0.026 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1292 | -0.009 | correlation with the growth score (-0.13) times its level today (+0.07) |
| inflation_alignment | +0.2440 | -0.042 | correlation with the inflation score (+0.24) times its level today (-0.17) |
| monetary_policy_alignment | +0.0265 | -0.008 | correlation with the monetary_policy score (+0.03) times its level today (-0.32) |
| financial_conditions_alignment | +0.2231 | -0.005 | correlation with the financial_conditions score (+0.22) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (9.16%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.34% | 0.30 | — | +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.69% | 0.25 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.68% | 0.40 | 25% | Equilibrium excess return +1.40% at a 0.0% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.73% | 0.48 | 60% | 4.38% starting yield + 1.03% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 5.66% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `bl_equilibrium` 25%, `regime_adjusted` 15%. Final estimate 5.56%, inside the hard [4.69, 6.34] range Exhibit 4 requires.

> I chose a custom blend: yield_building_block 60%, bl_equilibrium 25%, regime_adjusted 15%, for 5.56% (5.5615%). That is slightly below the 5.66% auto-blend and the 5.73% yield anchor. Dispersion is tight at 1.65pp, so this is a modest adjustment, not a large departure.

The weights reflect the methods' fit to this asset:
- **yield_building_block (60%).** The fixed-income anchor. It is shaded down because the equal UK/German weighting likely overstates yields for a mostly-EUR index, and the spread is a US IG proxy.
- **historical_erp (0%).** Its 6.34% leans on 1990-2026, a secular fall in yields that will not repeat from here. That history is also dominated by currency outcomes, not carry.
- **bl_equilibrium (25%).** It rests on a ~0.0% ETF market weight, a thin proxy for a thin index (PICB is the least liquid of the fixed-income sleeve). It is a reasonable cross-check, so it gets weight below its confidence-based share.
- **regime_adjusted (15%).** Kept small. It is conditioned on expansion months rather than today's late-cycle label, but it captures the late-cycle downside.

Volatility is 9.16%, driven mainly by the unhedged euro exposure and then by European credit. So this is largely a euro position with European corporate credit attached, not a diversified global bond. Its marginal value over holding intl_sovereigns (currency leg) and ig_corporates (credit leg) separately is small. Nothing here should be read as making it clearly preferable to either; the estimate is meant to sit close to their combination, not above it.

The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.69% | the most pessimistic available candidate is `regime_adjusted` at 4.69%, -0.87pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 5.56% | The judge's estimate, 5.56%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.34% | the most optimistic available candidate is `historical_erp` at 6.34%, +0.78pp against the judged estimate. +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Currency dominates, then credit.** Unhedged like `intl_sovereigns`, so the dollar is the first driver and the credit spread is the second. Two sources of risk, neither of them the one a reader expects from the name.
2. **Our credit input is a proxy and you should say so.** `config/signals.yaml` uses the US IG spread (`BAMLC0A0CM`) for this asset because no comparable non-US series has the history. European credit cycles are correlated with but not identical to US ones, and the estimate inherits that approximation.
3. **Mostly EUR-denominated issuance,** so this is largely a euro position with European corporate credit attached, not a globally diversified one.
4. **The thinnest index in the fixed-income sleeve.** Less liquid and more narrowly held than LQD, which makes the index history noisier and the tracking of any real portfolio looser.
5. **Marginal value over holding `intl_sovereigns` and `ig_corporates` separately is small.** Its currency leg duplicates the first and its credit leg duplicates the second. If your estimate implies it is clearly preferable to both, explain what it adds that they do not.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `RPIBX` (active_fund): 1986-10-31 to 2010-06-30, 285 months
- `PICB` (etf): 2010-07-31 to 2026-11-30, 197 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
