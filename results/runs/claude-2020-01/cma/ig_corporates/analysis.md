# Investment-Grade Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.00%** over 3 years, nominal, against expected volatility of 6.39%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 80%, `regime_adjusted` 10%, `bl_equilibrium` 10%). The 5 available candidates span 2.19%–5.30% (3.11pp), described as **moderate** dispersion.

## 2. The asset class

**Investment-Grade Corporates** (fixed income), tracked by `LQD` against iBoxx USD Liquid Investment Grade.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`BAA`) and the credit spread (`BAMLC0A0CM`)
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion extended by the 2019 easing, with a flat curve and a goods soft patch keeping late-cycle risk live (confidence 0.50, recession probability 20-30%). For IG corporates that mix is two-sided. Continued expansion keeps defaults negligible but gives the spread little room to tighten further. A late-cycle turn would widen spreads, while Treasury yields would probably fall, and with about eight years of duration the Treasury rally would largely offset the spread widening. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. For a bond, the valuation method is the starting yield, so yield_building_block anchors the estimate. I gave regime_adjusted a small 10% weight because it is forward-looking: it uses the 3-year returns after past expansion months. Its +2.34% regime excess return still comes from 1990-2019, a period of falling yields, so it overstates what a 2.8% starting yield can deliver. The regime_fit signal (-0.06) agrees that expansion has historically been only modestly below average for this asset.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 17.37% | 5.51% | 2.59 | 14.13 | -0.8% | -0.8% | 83% |
| 3y (36m) | 6.53% | 4.78% | 1.02 | 2.01 | -5.5% | -2.2% | 67% |
| 5y (60m) | 4.86% | 5.24% | 0.74 | 1.35 | -5.5% | -3.2% | 62% |
| 10y (120m) | 5.92% | 5.27% | 1.02 | 1.83 | -6.4% | -3.3% | 63% |
| since_1990 (360m) | 6.47% | 6.17% | 0.61 | 0.98 | -15.1% | -10.7% | 66% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.72 | us_small_cap | +0.03 |
| intermediate_treasuries | +0.64 | cash | +0.05 |
| long_treasuries | +0.59 | commodities | +0.09 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.8800 | -0.688 | BAA: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is stretched on both legs. The BAA yield-level signal is -0.69, so the starting yield is low against its own history. Decomposing the 2.84% proxy yield: roughly 1.9% is the Treasury leg at matching duration, and roughly 0.9-1.0pp is the spread leg. Expected credit loss is only 0.10pp, so the spread is mostly compensation for illiquidity and mark-to-market risk (consideration 2), and the yield is a sound starting point. My view is mainly about the Treasury leg. At sub-2% Treasury yields, the capital gains from falling rates that built the 5-6% trailing returns cannot repeat at scale over three years. On the spread leg, spreads near cycle tights cap the upside and leave the widening risk intact (consideration 4). That argues against any premium over the yield, not for one. The index is also now about half BBB (consideration 3), so the historical excess return was earned by a higher-quality index under falling yields. The building block already nets the 0.10pp loss, so I did not deduct credit loss a second time.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1574 | +0.737 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0410 | +0.308 | price against its 10-month moving average |
| mean_reversion | +0.1937 | -0.177 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1574 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.16, and the signals split by category. The technical signals are positive (momentum +0.74, trend +0.31, relative momentum +0.22). They reflect the 17.4% trailing 1-year return produced by the 2019 rate rally, and mean reversion (-0.18) already flags that run as stretched. The valuation signal, yield level at -0.69, is the dominant predictor of bond returns at a horizon near duration, and it points to returns well below the trailing 5-10y figures of 4.9-5.9%. The macro alignment signals are essentially zero. Momentum is a weak guide to a 3-year bond return, so I side with the valuation signal: the estimate sits near the starting yield and excludes the backward-looking historical premium. I did not shade below the yield, because carry and roll-down plus the modest regime contribution roughly balance the spread-widening risk.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0005 | -0.056 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1270 | -0.032 | correlation with the growth score (-0.13) times its level today (+0.25) |
| inflation_alignment | +0.0136 | +0.007 | correlation with the inflation score (+0.01) times its level today (+0.52) |
| monetary_policy_alignment | +0.0278 | +0.003 | correlation with the monetary_policy score (+0.03) times its level today (+0.11) |
| financial_conditions_alignment | -0.1018 | -0.024 | correlation with the financial_conditions score (-0.10) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.39%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.30% | 0.30 | — | +3.76% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 4.26% | 0.25 | 10% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.34% a year (all months +3.56%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 2.19% | 0.40 | 10% | Equilibrium excess return +0.65% at a 4.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.94% | 0.56 | 80% | 2.84% starting yield - 0.10% expected credit loss + 0.20% variance add-back (mean of wrds:investment_grade; proxy yield). |
| `auto_blend` | 3.43% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `regime_adjusted` 10%, `bl_equilibrium` 10%. Final estimate 3.00%, inside the hard [2.19, 5.30] range Exhibit 4 requires.

> Final 3.00% = 0.80 x yield_building_block (2.94) + 0.10 x regime_adjusted (4.26) + 0.10 x bl_equilibrium (2.19). This is inside the [2.19, 5.30] range and close to the 2.94% building block.

Why the building block anchors it. The shared framework says the starting yield is the strongest candidate at a horizon near duration. The asset's considerations reinforce this for IG, where losses are small and the spread is mostly a liquidity and mark-to-market premium. Its 0.56 confidence understates its suitability here; its main weakness is that the yield is a proxy series.

What I excluded. I gave historical_erp (5.30) zero weight, departing from its 20% share of the auto-blend. Its +3.76% excess return comes from a 1990-2019 secular fall in Treasury yields that cannot recur from a sub-2% base. It was also earned by a higher-quality index than today's half-BBB market, so it overstates the forward return (considerations 1 and 3).

Why the small weights elsewhere.
- regime_adjusted is kept at 10% as the late-cycle regime input, though it shares the falling-yield bias.
- bl_equilibrium is kept at 10% as a low-side check. It is a CAPM artefact of ETF weights and the 0.58 equity correlation, and that correlation rises in stress (consideration 5). This is also why the asset should not be treated as an equity hedge in construction.

Outcome. The auto-blend's 3.43% would add about 0.4pp mainly through the historical premium I am rejecting.
- Bull case near 4%: a recession-driven Treasury rally that outweighs spread widening.
- Bear case near 2%: rising Treasury yields combined with spread widening from tight levels.

The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.19% | the most pessimistic available candidate is `bl_equilibrium` at 2.19%, -0.81pp against the judged estimate. Equilibrium excess return +0.65% at a 4.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 3.00% | The judge's estimate, 3.00%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.30% | the most optimistic available candidate is `historical_erp` at 5.30%, +2.30pp against the judged estimate. +3.76% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `LQD` (etf): 2002-08-31 to 2019-12-31, 209 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
