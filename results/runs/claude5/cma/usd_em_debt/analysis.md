# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.17%** over 3 years, nominal, against expected volatility of 13.96%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 10%, `historical_erp` 5%). The 5 available candidates span 6.67%–10.50% (3.82pp), described as **moderate** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> The regime is late-cycle with stagflationary risk, held at only medium confidence (0.50), with a 20-30% recession probability. For a roughly 7-year-duration USD sovereign index this cuts both ways. On the rate leg, restrictive real rates and a possible growth downturn argue for Treasury yields drifting lower over three years, which would add duration gains. Above-trend inflation (score -0.33) caps how far that can go. On the spread leg, late-cycle tightening and any dollar strength tighten EM issuers' external funding, so spreads tend to widen when recession risk rises. Neither leg clearly dominates, so the regime gives no reason to stray far from carry. The regime-adjusted candidate (9.65%) gets only 10%. It rests on 133 late-cycle months from a history beginning in 1993, which is the thinnest in the universe (Key consideration 4). Its 3-year forward windows are also dominated by the 1990s and 2000s spread compression. Even its own conditional premium (+5.02%) sits below the unconditional one, which signals that late-cycle is a weaker-than-average backdrop.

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
| yield_level | +5.0700 | +0.753 | DGS10: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +0.9400 | +0.333 | BAMLC0A0CM: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> Starting yield is the dominant predictor here. The yield_level signal (+0.75) shows the 10-year Treasury leg is high against its history, and the candidate's 6.70% all-in yield combines that rate leg with an EM spread. The CMA relied on the ICE EM corporate yield (BAMLEMCBPIEY), not the US IG proxy. That series is a corporate stand-in for EMB's sovereign holdings, which is why its confidence is only 0.56 rather than higher. The 1.00% credit-loss deduction is a default-times-recovery convention from corporate credit, and sovereign losses are negotiated political outcomes (Key consideration 2). I did not deduct anything further for default or adjust the spread: the starting spread already prices that risk, and a second haircut would double-count it. The horizon is 3 years against roughly 7 years of duration, so yield is not fully locked in. A move in Treasury yields or spreads of about 50bp changes the annualised return by roughly 1pp either way. That is the main source of uncertainty around carry. Historical ERP (10.50%) embeds post-Brady spread compression from very wide 1990s starting spreads, a valuation starting point that does not exist today, so it gets only 5%.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0000 | -0.271 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0169 | -0.370 | price against its 10-month moving average |
| mean_reversion | +0.2210 | -0.181 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0000 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals are split. Valuation is supportive: the yield level is +0.75 and the credit spread +0.33. However, the spread signal uses the US IG OAS (BAMLC0A0CM) as a proxy because FRED's EM OAS history is short, so it is weaker evidence for EM sovereign spreads specifically. Technicals are uniformly negative: trend -0.37, momentum -0.27, relative momentum -0.22 and mean reversion -0.18, consistent with the -1.1% one-year return. The macro alignment signals are near zero. The composite of +0.13 is mildly positive and supports an estimate near carry rather than below it. The negative price momentum, plus the indirect dollar sensitivity (a strong dollar widens spreads, Key consideration 1), argues against leaning toward the upper, backward-looking candidates. I hedge by keeping 85% of the weight on yield and equilibrium methods clustered at 6.7%, with only a modest tilt above.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0007 | -0.036 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0036 | +0.000 | correlation with the growth score (+0.00) times its level today (+0.07) |
| inflation_alignment | +0.1471 | -0.049 | correlation with the inflation score (+0.15) times its level today (-0.33) |
| monetary_policy_alignment | -0.0429 | +0.012 | correlation with the monetary_policy score (-0.04) times its level today (-0.29) |
| financial_conditions_alignment | +0.3041 | +0.022 | correlation with the financial_conditions score (+0.30) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.96%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 10.50% | 0.30 | 5% | +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 9.65% | 0.25 | 10% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +5.02% a year (all months +6.35%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 6.72% | 0.40 | 15% | Equilibrium excess return +2.50% at a 0.8% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.67% | 0.56 | 70% | 6.70% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| `auto_blend` | 7.94% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `bl_equilibrium` 15%, `regime_adjusted` 10%, `historical_erp` 5%. Final estimate 7.17%, inside the hard [6.67, 10.50] range Exhibit 4 requires.

> For a dollar bond index, the yield building block is the strongest candidate, so it carries 70% of the weight. Its 6.67% reflects a 6.70% proxy yield less a 1.00% expected loss plus the 0.97% variance add-back. I kept that loss estimate as given and did not subtract default risk again from the spread. Black-Litterman (6.72%, 15%) independently confirms a figure near 6.7% from equilibrium. A combined 15% goes to the backward-looking methods: regime-adjusted 10% and historical 5%. That share reflects that the 3-year horizon is shorter than the roughly 7-year duration. Elevated Treasury yields and a 20-30% recession probability leave some room for rate-leg gains above carry, partly offset by spread-widening risk. The historical candidates are down-weighted against the auto-blend's confidence weighting (which gives them 37%). They draw on the shortest history in the universe and on a 1993-2007 sample of structural spread compression that cannot repeat from today's starting point. The result is 7.17%, inside the [6.67, 10.50] range, about 0.5pp above pure carry and below the 7.94% auto-blend. The implied excess return of about 2.95% over the 4.22% T-bill, at 13.96% volatility, gives a Sharpe ratio near 0.21, plausible for EM sovereign credit. Confidence is medium because the yield input is a corporate proxy for a sovereign index, and the sovereign loss assumption is a convention. The governing IPS (config/ips.yaml) is ratified, and this estimate is set under it.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.67% | the most pessimistic available candidate is `yield_building_block` at 6.67%, -0.50pp against the judged estimate. 6.70% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| **base** | 7.17% | The judge's estimate, 7.17%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.50% | the most optimistic available candidate is `historical_erp` at 10.50%, +3.33pp against the judged estimate. +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.22% T-bill yield. |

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
- **The governing IPS (v0.2) is ratified.**
