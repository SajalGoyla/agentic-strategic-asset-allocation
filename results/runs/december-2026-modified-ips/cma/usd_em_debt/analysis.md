# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.30%** over 3 years, nominal, against expected volatility of 13.96%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 70%, `bl_equilibrium` 15%, `historical_erp` 15%). The 5 available candidates span 6.71%–10.56% (3.84pp), described as **moderate** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle, at low confidence (0.40), with restrictive real rates (monetary_policy -0.32) and widening high-yield spreads. For EM sovereign credit this is the setting where the dollar-funding channel matters most. Tighter US policy and a firm dollar raise issuer refinancing stress, and that shows up in spreads rather than FX (consideration 1). Exhibit 4's late-cycle tilt favours regime-adjusted and valuation methods. Here, though, the regime_adjusted candidate conditions on 155 past months labelled 'expansion', not late-cycle, so it does not describe today's regime. It also rests on the shortest history in the universe (from June 1993, no pre-Brady data; consideration 4). I therefore give it zero weight. The late-cycle tilt is expressed instead through the valuation anchor, the starting yield. The 25-40% recession probability argues against leaning toward the backward-looking historical figure.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -1.11% | 6.84% | -0.67 | -0.78 | -4.6% | -3.7% | 67% |
| 3y (36m) | 7.39% | 6.60% | 0.46 | 0.66 | -4.6% | -3.7% | 69% |
| 5y (60m) | 1.72% | 10.36% | -0.16 | -0.22 | -25.1% | -6.7% | 58% |
| 10y (120m) | 2.99% | 10.04% | 0.10 | 0.13 | -26.7% | -15.0% | 61% |
| since_1990 (402m) | 8.00% | 13.98% | 0.45 | 0.60 | -39.6% | -35.9% | 67% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| ig_corporates | +0.86 | cash | +0.08 |
| hy_corporates | +0.85 | commodities | +0.24 |
| intl_corporates | +0.84 | gold | +0.36 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.9000 | +0.719 | DGS10: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +1.0300 | +0.672 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> Two legs, kept separate (consideration 3). The rate leg: US 10-year yields sit high against their own history (yield_level +0.72). At roughly 7-year duration over a 3-year horizon, the starting yield is the dominant predictor, though some duration-driven deviation from carry is possible. The spread leg: the yield_building_block uses the ICE EM corporate yield (BAMLEMCBPIEY, a proxy yield) of 6.74%, less a 1.00% expected credit loss, plus a 0.97% variance add-back. I relied on this EM series for the CMA. The signal layer's +0.67 credit_spread reading is the US IG proxy (BAMLC0A0CM), which says little directly about EM sovereign spreads (consideration 5). Two caveats apply. First, EMB holds sovereigns, so the corporate yield proxy may misstate sovereign carry modestly. Second, a corporate-style default-times-recovery loss transfers poorly to negotiated sovereign restructurings (consideration 2). I see no evidence that the 1% loss is clearly too high or too low, so I leave it in and do not adjust it further. The historical_erp figure of 10.56% is inflated by the post-1993 Brady-era spread compression and the secular fall in yields, which is not repeatable from here.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0000 | -0.271 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0169 | -0.370 | price against its 10-month moving average |
| mean_reversion | +0.2210 | -0.181 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0000 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.19, but its parts conflict. Valuation signals are positive (yield level +0.72, US IG spread proxy +0.67). All four technicals are negative (trend -0.37, momentum -0.27, relative momentum -0.22, mean reversion -0.18), consistent with the -1.11% one-year return and a spread-widening, late-cycle tape. The macro alignment signals are near zero. Valuation supports building the estimate around carry. The weak technicals and dollar-funding risk argue against moving up toward the historical and regime figures. So the signals confirm a yield-anchored estimate close to the bottom of the range rather than the auto-blend's 8.04%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0009 | +0.047 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0021 | -0.000 | correlation with the growth score (-0.00) times its level today (+0.07) |
| inflation_alignment | +0.1591 | -0.028 | correlation with the inflation score (+0.16) times its level today (-0.17) |
| monetary_policy_alignment | -0.0380 | +0.012 | correlation with the monetary_policy score (-0.04) times its level today (-0.32) |
| financial_conditions_alignment | +0.3074 | -0.006 | correlation with the financial_conditions score (+0.31) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.96%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 10.56% | 0.30 | 15% | +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 9.99% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +5.46% a year (all months +6.35%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 6.77% | 0.40 | 15% | Equilibrium excess return +2.49% at a 0.8% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.71% | 0.56 | 70% | 6.74% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| `auto_blend` | 8.04% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `bl_equilibrium` 15%, `historical_erp` 15%. Final estimate 7.30%, inside the hard [6.71, 10.56] range Exhibit 4 requires.

> Custom blend: 70% yield_building_block, 15% bl_equilibrium, 15% historical_erp, 0% regime_adjusted, giving 7.30%, inside the 6.71-10.56% range. Per the fixed-income guidance, the starting-yield candidate is the strongest anchor at a horizon near duration, and it gets the majority weight. bl_equilibrium (6.77%) independently corroborates the low end, though it depends on an ETF-size proxy weight of only 0.8%, so it gets limited weight. historical_erp keeps a 15% weight for two reasons: the proxy yield may understate sovereign carry, and high starting US yields offer some rate-leg upside. Its 1993-onward sample is flattered by Brady-era spread compression, so it is not trusted further. regime_adjusted is excluded because it conditions on expansion months while the current regime is late-cycle, and because it draws on the universe's thinnest history. The auto-blend (8.04%) is rejected because it gives 37% to backward-looking methods whose assumptions do not hold now. The result sits about 0.6pp above the YBB. That is a deliberate, small allowance for proxy and rate-leg uncertainty, not a view on spreads. Confidence is medium: the dominant input is a corporate-yield proxy for a sovereign index, and the regime call is low-confidence. Governing policy is config/ips.yaml, status ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.71% | the most pessimistic available candidate is `yield_building_block` at 6.71%, -0.59pp against the judged estimate. 6.74% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| **base** | 7.30% | The judge's estimate, 7.30%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.56% | the most optimistic available candidate is `historical_erp` at 10.56%, +3.26pp against the judged estimate. +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Dollar-denominated, so no direct currency translation - but strong indirect dollar sensitivity.** A strong dollar tightens the funding conditions of the issuers themselves, so the credit risk rises exactly when the currency would have hurt a local-currency index. The exposure is real; it just arrives through spreads rather than through FX.
2. **Sovereign credit is a political event, not a statistical one.** Defaults are negotiated restructurings with recoveries set by bargaining, so a default-rate-times-recovery calculation borrowed from corporate credit transfers poorly.
3. **It carries both US rate risk and spread risk.** Duration near seven years, so a Treasury selloff hits it alongside any spread widening. Separate the two legs in your rationale.
4. **The shortest history in the universe.** June 1993, which is 1993 onward only - no pre-Brady-era data, and the regime-conditional and backtest evidence for this asset is correspondingly thinner than for the Treasury sleeves. Weight the regime-adjusted method accordingly.
5. **Our spread signal is proxied.** FRED's EM corporate OAS has only a few years of history, so `config/signals.yaml` substitutes the US IG spread for the signal layer. The CMA methods use the EM series where it reaches; say which you relied on.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `FNMIX` (active_fund): 1993-06-30 to 2007-12-31, 175 months
- `EMB` (etf): 2008-01-31 to 2026-11-30, 227 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
