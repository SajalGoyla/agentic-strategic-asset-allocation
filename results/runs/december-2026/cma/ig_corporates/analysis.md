# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.94%** over 3 years, nominal, against expected volatility of 7.13%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 5 available candidates span 5.25%–7.00% (1.75pp), described as **tight** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> The stage-1 regime is late-cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40), and a 25-35% recession probability. Two points follow for IG. First, the regime_adjusted candidate conditions on past 'expansion' months, not late-cycle ones. It answers a different question from today's environment, so I give it no weight. Second, late-cycle risk for IG is mostly about the spread leg rather than default. Downgrades of the large BBB cohort into high yield, and spread widening in a slowdown, hurt mark-to-market returns over a 3-year horizon that is shorter than the roughly 8-year duration. Restrictive policy (monetary_policy -0.32) cuts the other way for the Treasury leg. If the cycle turns, rate cuts would support the duration position that dominates this asset's return. These forces roughly offset. That argues for staying close to the starting yield, with a small haircut for spread and downgrade risk rather than a directional call.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -2.61% | 5.73% | -1.08 | -1.19 | -6.0% | -3.4% | 67% |
| 3y (36m) | 3.84% | 6.50% | -0.05 | -0.07 | -6.0% | -3.4% | 67% |
| 5y (60m) | -0.84% | 9.85% | -0.44 | -0.57 | -21.9% | -6.7% | 55% |
| 10y (120m) | 2.44% | 8.27% | 0.03 | 0.05 | -23.3% | -6.7% | 59% |
| since_1990 (443m) | 5.35% | 6.91% | 0.39 | 0.60 | -23.3% | -10.7% | 64% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.86 | commodities | +0.04 |
| intl_corporates | +0.83 | cash | +0.06 |
| intl_sovereigns | +0.81 | gold | +0.35 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +6.5100 | +0.476 | BAA: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +1.0300 | +0.672 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> The starting yield is 5.91% on the ICE IG effective yield, and both valuation signals are favourable. The yield level ranks high against its own history, and the credit spread scores as wide (+0.67), which per consideration 4 is where forward return lives and limits asymmetric downside from tight spreads. Decomposition (consideration 1): the large majority of the 5.91% is the Treasury leg, so this estimate is mainly a view that rates are fairly priced at the 3-year horizon. The spread leg is the smaller kicker, and expected credit loss nets only 0.10% off it (consideration 2: IG losses are small, and the spread mainly pays for illiquidity and mark-to-market risk). That 0.10% loss is already inside the yield candidate; I do not subtract it again. The historical_erp candidate (7.00%) is excluded for two reasons. It was earned during the 1990-2026 secular fall in yields, which delivered capital gains that cannot repeat from here. It was also earned on a higher-quality index than today's roughly half-BBB composition (consideration 3), so the long-run average flatters the current asset.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0258 | -0.435 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0103 | -0.343 | price against its 10-month moving average |
| mean_reversion | +0.1195 | +0.042 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0258 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Valuation and technicals point in opposite directions. Valuation is constructive: yield level +0.48 and credit spread +0.67. Technicals are weak: 12-1 momentum -0.44, relative momentum -0.56 and trend -0.34, after a 1-year return of -2.61%. The macro alignment signals are near zero, because IG's measured sensitivity to the dimension scores is small. For a bond at a horizon near duration, the starting yield is the dominant predictor, and momentum over a 3-year horizon carries little information. I therefore anchor on the yield-based candidate. I take the negative trend as a modest reason to shade below it rather than above it. The composite of +0.10 is consistent with an estimate near the yield, not with the 6.9-7.0% backward-looking candidates.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0006 | +0.058 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0522 | -0.004 | correlation with the growth score (-0.05) times its level today (+0.07) |
| inflation_alignment | +0.2027 | -0.035 | correlation with the inflation score (+0.20) times its level today (-0.17) |
| monetary_policy_alignment | +0.0003 | -0.000 | correlation with the monetary_policy score (+0.00) times its level today (-0.32) |
| financial_conditions_alignment | +0.1608 | -0.003 | correlation with the financial_conditions score (+0.16) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.13%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.00% | 0.30 | — | +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 6.90% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.73%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.25% | 0.40 | 15% | Equilibrium excess return +0.97% at a 2.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.06% | 0.80 | 85% | 5.91% starting yield - 0.10% expected credit loss + 0.25% variance add-back (mean of BAMLC0A0CMEY). |
| `auto_blend` | 6.16% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 5.94%, inside the hard [5.25, 7.00] range Exhibit 4 requires.

> Under the ratified IPS (config/ips.yaml), I set 5.94% by weighting yield_building_block 85% and bl_equilibrium 15%. The yield building block (6.06%, confidence 0.80) is the strongest candidate for an IG bond near its duration horizon, so it carries the estimate. I depart from it by about 0.1pp for one specific reason. A late-cycle regime with meaningful recession probability and a lower-quality, BBB-heavy index raises downgrade and spread-widening risk that a 0.10% expected-loss deduction does not fully capture over 3 years. The BL equilibrium (5.25%) supplies that modest haircut. Its CAPM logic also reflects that IG does not hedge equity drawdowns: correlation with US large cap is 0.58 and rises in stress (consideration 5), so it earns little diversification credit. Excluded candidates: historical_erp, because the yield tailwind of 1990-2026 does not repeat and index quality has drifted down; regime_adjusted, because it is conditioned on expansion, not the current late-cycle regime; and the auto-blend, which gives about 31% to those two backward-looking methods by their stated confidence alone. Dispersion is tight (1.75pp), so the choice matters at the margin, and I hold medium-high confidence. The final 5.94% is within [5.25, 7.00] and implies roughly a 1.7pp premium over the 4.28% T-bill at 7.13% volatility.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.25% | the most pessimistic available candidate is `bl_equilibrium` at 5.25%, -0.69pp against the judged estimate. Equilibrium excess return +0.97% at a 2.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| **base** | 5.94% | The judge's estimate, 5.94%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.00% | the most optimistic available candidate is `historical_erp` at 7.00%, +1.06pp against the judged estimate. +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Mostly a duration position with a credit kicker.** Duration around eight years, so Treasury yield moves drive more of the return than spread moves do. Decompose the estimate into the Treasury leg and the spread leg, and say which one your view is actually about.
2. **Expected return is the yield minus expected losses, and for IG those losses are small.** Investment-grade default rates are low enough that the spread is mostly compensation for illiquidity and mark-to-market risk rather than for credit loss. That makes the yield a better starting point here than it is for high yield.
3. **The index's credit quality has drifted down.** BBB-rated issuance has grown to roughly half of the investment-grade market, so today's index is lower quality than the one the long history was earned on. A historical-spread average therefore flatters it.
4. **Spreads are mean-reverting, which makes the starting point asymmetric.** Tight spreads cap the upside and leave the downside intact; wide spreads are where the forward return is. The credit-spread signal in `config/signals.yaml` scores wide as bullish for this reason.
5. **The diversification fails when it is needed.** Correlation with equities rises in stress - 0.58 with US large cap on our matrix, and higher in the worst months - so this is not a Treasury substitute for the purpose of hedging an equity drawdown.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2026-11-30, 292 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
