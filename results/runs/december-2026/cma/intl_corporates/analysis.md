# International Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.59%** over 3 years, nominal, against expected volatility of 9.16%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `bl_equilibrium` 20%, `regime_adjusted` 15%, `historical_erp` 5%). The 5 available candidates span 4.69%–6.34% (1.65pp), described as **tight** dispersion.

## 2. The asset class

**International Corporates** (fixed income), tracked by `PICB` against S&P International Corporate Bond.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** local long yields (German, UK) plus a credit spread proxied from US IG
- **Return history from** 1986-10-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40), with a 25-35% recession probability. Late cycle argues for tilting toward the starting-yield anchor and the regime-conditioned method rather than the long-run historical premium. For an unhedged EUR-heavy corporate index, the late-cycle risks are a dollar that stays firm while US policy is restrictive, and European credit widening if the cycle turns. Neither is captured by a local yield. The regime_adjusted candidate is conditioned on 'expansion' months, not late cycle. That label mismatch means I cannot treat it as a true late-cycle estimate. I still give it 15% because its near-zero forward excess return after expansion months is a sober counterweight to the yield's carry, and fits the tail of a maturing cycle. Historical_erp is held to 5%: 1990-2026 was a secular fall in yields, which flatters the bond excess return, and late cycle is the wrong moment to lean on that premium.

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

> Starting yields are high against their own history (yield_level +0.54) and the spread is wide-ish (credit_spread +0.67), so valuation favours the yield building block as the dominant anchor at a 3-year horizon near duration. I shade below its 5.73%, for two asset-specific reasons. First, the yield averages German and UK long yields equally, but issuance is mostly EUR-denominated (consideration 3). The higher UK gilt yield therefore probably overstates the index's local yield, and a EUR-weighted figure would sit lower. Second, the 1.03% spread is the US IG OAS (BAMLC0A0CM), a proxy (consideration 2). European credit cycles correlate with US ones but are not identical, so the spread input carries approximation error in both directions. The candidate already nets a 0.10% expected credit loss, and I do not subtract credit losses again. Finally, the candidate is a local-currency yield on an unhedged USD holding. Currency is the first driver of this asset's return (consideration 1), and it is not forecast here, so the estimate is a carry estimate with a wide FX error band.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0226 | -0.267 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0354 | -0.450 | price against its 10-month moving average |
| mean_reversion | +0.1072 | -0.093 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0226 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals split cleanly by type. The valuation signals (yield level, credit spread) are clearly positive and support the yield anchor. The technical signals are all negative: trend -0.45, relative momentum -0.33, 12-1 momentum -0.27. This is consistent with a -4.1% 1-year return, which was most plausibly driven by the dollar rather than by local rates or credit. The macro alignments are close to zero. The composite of +0.13 is mildly positive. I hedge the poor technicals by not taking the top of the range (historical_erp) and by keeping some weight on the low regime_adjusted figure, landing slightly below both the yield anchor and the auto-blend. I do not hedge harder, because momentum in an unhedged bond mostly reflects past currency moves, which have little predictive power over 3 years compared with the starting yield.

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
| `historical_erp` | 6.34% | 0.30 | 5% | +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.69% | 0.25 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.68% | 0.40 | 20% | Equilibrium excess return +1.40% at a 0.0% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.73% | 0.48 | 60% | 4.38% starting yield + 1.03% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 5.66% | 0.38 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `bl_equilibrium` 20%, `regime_adjusted` 15%, `historical_erp` 5%. Final estimate 5.59%, inside the hard [4.69, 6.34] range Exhibit 4 requires.

> The final estimate is 5.59%, a custom blend: yield_building_block 60%, bl_equilibrium 20%, regime_adjusted 15%, historical_erp 5%. It sits inside the tight 4.69-6.34% range, just below the 5.66% auto-blend. The yield building block is the strongest single candidate for a bond at a horizon near duration, so it carries the majority of the weight. I shade below its 5.73% for three reasons: the UK leg likely overstates the yield of a mostly-EUR index, the spread is a US IG proxy, and late-cycle FX and credit risk are not in a local yield. BL equilibrium (5.68%) is a covariance-based cross-check but rests on a negligible ETF market weight, so it gets 20%. Regime_adjusted is kept at 15% despite its expansion-label mismatch, as the late-cycle counterweight. Historical_erp is minimised because of the yield-decline sample bias. On consideration 5, the estimate deliberately does not make this asset look clearly preferable to holding intl_sovereigns and ig_corporates separately. Its currency leg duplicates the former and its credit leg the latter. The index is also the thinnest and least liquid in the fixed-income sleeve, so its history is noisier, which supports keeping confidence at medium. No flow or positioning view is claimed, because none is sourced. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.69% | the most pessimistic available candidate is `regime_adjusted` at 4.69%, -0.90pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 5.59% | The judge's estimate, 5.59%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.34% | the most optimistic available candidate is `historical_erp` at 6.34%, +0.75pp against the judged estimate. +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- **The governing IPS (v0.2) is ratified.**
