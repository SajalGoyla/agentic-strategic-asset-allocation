# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.11%** over 3 years, nominal, against expected volatility of 7.13%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 20%). The 5 available candidates span 5.19%–6.94% (1.75pp), described as **tight** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Late cycle with stagflationary risk matters for IG in two ways that pull against each other. The rates leg, about eight years of duration, is hurt if above-trend inflation keeps real rates restrictive and pushes Treasury yields up. A 20-30% recession probability would rally Treasuries but widen spreads, and correlation with equities rises in stress, so the credit leg gives back part of the duration gain. The regime_adjusted candidate captures this: excess returns in the three years after past late-cycle months were +1.33% versus +2.73% unconditionally, a reasonable estimate of spread-widening and downgrade drag at this stage of the cycle. It gets a 20% weight as a late-cycle haircut. That is more than its confidence-weighted share, because Exhibit 4 tilts late-cycle judgments toward regime methods. It is not more than that, because its credibility weight is 0.69 and its label history overlaps the 1990-2020 secular rally in rates.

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
| credit_spread | +0.9400 | +0.333 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> Through the asset's own lens, valuations are supportive. The BAA yield scores +0.48 and the BAMLC0A0CM spread +0.33 against their histories, so both the level and the spread sit on the attractive side, and because spreads mean-revert, the payoff from here is not the capped-upside case of tight spreads. Most of the 5.99% starting yield is the Treasury leg, and only a minority is spread. My view is mainly about that Treasury leg: over three years, against an eight-year duration, the starting yield is a good but imperfect anchor, with roll-down and reinvestment offsetting moderate yield rises. The spread leg mostly pays for illiquidity and mark-to-market risk, not default. The 0.10% expected loss is consistent with IG, and I do not deduct losses a second time. The index is now about half BBB, which adds downgrade and fallen-angel risk the 0.10% loss figure may understate; the regime haircut partly allows for it. I gave historical_erp no weight for two reasons. Its 6.94% was earned during a secular fall in yields that repriced duration upward. It was also earned by a higher-quality index than today's, so the historical average flatters it, as Key consideration 3 warns. I gave bl_equilibrium no weight because it is a CAPM-on-ETF-AUM artifact: it reflects LQD's fund size, not credit fundamentals.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0258 | -0.435 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0103 | -0.343 | price against its 10-month moving average |
| mean_reversion | +0.1195 | +0.042 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0258 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals point in opposite directions and roughly cancel (composite +0.02). Valuation is bullish: yield level +0.48 and credit spread +0.33. Technicals are clearly bearish: momentum -0.44, trend -0.34 and relative momentum -0.56, following a -2.61% trailing year as yields rose. Macro alignment is near zero, apart from a mildly negative inflation alignment and regime fit (-0.11). For bonds, the starting yield predicts multi-year returns far better than price momentum does. Momentum mainly says the recent rate shock has already happened, and that shock is what lifted the yield anchor. So the signals support the yield-based estimate. The negative regime fit and inflation readings justify a modest trim below the pure yield figure, and I do not see grounds for a larger cut.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0011 | -0.108 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0469 | -0.003 | correlation with the growth score (-0.05) times its level today (+0.07) |
| inflation_alignment | +0.1915 | -0.064 | correlation with the inflation score (+0.19) times its level today (-0.33) |
| monetary_policy_alignment | -0.0032 | +0.001 | correlation with the monetary_policy score (-0.00) times its level today (-0.29) |
| financial_conditions_alignment | +0.1614 | +0.012 | correlation with the financial_conditions score (+0.16) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (7.13%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.94% | 0.30 | — | +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 5.99% | 0.25 | 20% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +1.33% a year (all months +2.73%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.19% | 0.40 | — | Equilibrium excess return +0.97% at a 2.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.14% | 0.80 | 80% | 5.99% starting yield - 0.10% expected credit loss + 0.25% variance add-back (mean of BAMLC0A0CMEY). |
| `auto_blend` | 6.04% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 20%. Final estimate 6.11%, inside the hard [5.19, 6.94] range Exhibit 4 requires.

> For a fixed-income asset at a horizon reasonably near its duration, the cma-judge guidance names yield_building_block as the strongest single candidate. Here it also has the highest confidence (0.80) and uses current market yields, net of a small and appropriate IG credit loss. I weight it 80%. I weight regime_adjusted 20%, as a specific and stated reason to depart from the yield anchor: the late-cycle, stagflation-risk regime. In this regime, spread widening, the larger BBB share of the index, and stress correlation with equities have historically produced below-average excess returns. I exclude historical_erp because the secular yield decline and the index's downward quality drift make it overstate forward returns. I exclude bl_equilibrium because its equilibrium premium depends on ETF size, not on this market's yield. The result is 0.8 × 6.14 + 0.2 × 5.99 = 6.11%. That is inside the 5.19-6.94% range and slightly above the 6.04% auto-blend, which the excluded BL estimate pulls down. The estimate is consistent with a 7.13% volatility and an implied Sharpe of about 0.27 over the 4.22% T-bill. Dispersion is tight, so no candidate is far from this figure. My confidence is medium-high and not high because the three-year horizon is shorter than the eight-year duration, and inflation could push rates higher. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.19% | the most pessimistic available candidate is `bl_equilibrium` at 5.19%, -0.92pp against the judged estimate. Equilibrium excess return +0.97% at a 2.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 6.11% | The judge's estimate, 6.11%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.94% | the most optimistic available candidate is `historical_erp` at 6.94%, +0.83pp against the judged estimate. +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
