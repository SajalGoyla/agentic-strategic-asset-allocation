# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 11.31%** over 3 years, nominal, against expected volatility of 16.42%. Judge confidence **low**, selection by **single method** (`historical_erp` 100%). The 3 available candidates span 11.31%–13.02% (1.70pp), described as **tight** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> The stage-1 call is recession with stagflationary pressure (confidence 0.50, recession probability 55-75%), so the Exhibit 4 default would tilt toward regime-adjusted. Consideration 4 overrides that here. EMBI history starts in 1993, and the regime candidate rests on only 14 recession-labelled months, essentially the 2001 episode, with a credibility weight of 0.19. The 13.31% forward excess return after those months reflects 2002-2005, when EM sovereign spreads compressed from distressed levels toward record tights. That is a one-off repricing, not a recession pattern that can be repeated from mid-2008. The two legs of a recession pull in opposite directions (consideration 3). On the rate leg, a duration near seven years gains if Treasury yields fall as the Fed eases, though energy-driven inflation limits how far easing can go. On the spread leg, a growth shock and tighter dollar funding for EM issuers widen spreads (consideration 1). Sovereign stress is also political, not statistical, so restructuring risk does not fall neatly out of a default-times-recovery calculation (consideration 2). The spread leg dominates the downside, which argues against the higher regime-conditioned figure.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 4.50% | 5.43% | 0.24 | 0.38 | -3.4% | -2.0% | 67% |
| 3y (36m) | 9.22% | 5.03% | 0.99 | 1.68 | -3.5% | -2.0% | 72% |
| 5y (60m) | 10.69% | 6.53% | 1.13 | 1.80 | -7.3% | -5.4% | 77% |
| 10y (120m) | 11.33% | 15.91% | 0.56 | 0.69 | -37.0% | -35.9% | 72% |
| since_1990 (180m) | 12.67% | 16.47% | 0.59 | 0.75 | -39.6% | -35.9% | 72% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| emerging_markets | +0.69 | short_treasuries | -0.13 |
| us_value | +0.58 | cash | -0.07 |
| us_small_cap | +0.56 | intermediate_treasuries | -0.03 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +3.9900 | -0.565 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> No forward-looking valuation candidate exists. yield_building_block is unavailable because the EM corporate yield (BAMLEMCBPIEY) has no observations by 2008-06-30, and the equity-valuation methods do not apply. The only valuation evidence is the signal layer, and its yield_level score (-0.57) uses DGS10, the US Treasury leg, not an EM spread. Its spread inputs are also proxied by US IG (consideration 5), so I relied on neither an EM spread nor the EM yield method. Roughly, a ~4% 10-year Treasury plus a mid-2008 EMBI spread of a few hundred bp implies a starting yield well below both candidates. Both backward-looking figures embed 1993-2008 spread compression and a secular fall in Treasury yields, so the headline numbers overstate the return a starting yield would support. I cannot go below the 11.31% floor, so I take the floor.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0444 | -0.262 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0211 | -0.170 | price against its 10-month moving average |
| mean_reversion | +0.2696 | +0.577 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0444 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.24, bearish, which supports the low end of the range. Momentum (-0.26) and trend (-0.17) are negative as spreads started to widen into the 2008 credit stress. Low Treasury yields against their history (-0.57) leave limited rate-leg cushion. The positive mean-reversion score (+0.58) mainly reflects the strong 36-month run (9.2% a year at about 5% volatility), not cheapness. The macro alignment signals are near zero because measured correlations with the dimension scores are weak. The signals do not support the regime-adjusted upside, so I hedge toward the historical floor rather than the 12.38% blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.0246 | +0.014 | correlation with the growth score (-0.02) times its level today (-0.59) |
| inflation_alignment | +0.0293 | -0.003 | correlation with the inflation score (+0.03) times its level today (-0.10) |
| monetary_policy_alignment | +0.0473 | +0.013 | correlation with the monetary_policy score (+0.05) times its level today (+0.27) |
| financial_conditions_alignment | +0.0392 | -0.022 | correlation with the financial_conditions score (+0.04) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.42%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.31% | 0.15 | 100% | +9.67% mean excess return over T-bills across 180 months since 1993-06, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 13.02% | 0.25 | — | After the 14 past months labelled recession, excess returns over the next 3 years averaged +13.31% a year (all months +10.92%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLEMCBPIEY has no observation by 2008-06-30 |
| `auto_blend` | 12.38% | 0.21 | — | Confidence-weighted average of 2 methods: historical_erp 37%, regime_adjusted 62%. |

## 10. The judgment

Selection: **single method** — `historical_erp` 100%. Final estimate 11.31%, inside the hard [11.31, 13.02] range Exhibit 4 requires.

> Dispersion is tight (1.70pp), but both available candidates look backward and share the same bias. The 1993-2008 sample captured the post-Brady repricing and falling US yields, neither of which can repeat from mid-2008 starting levels. The regime-adjusted candidate is thin, with 14 recession months, credibility 0.19 and the shortest history in the universe, and its figure is driven by the 2002-05 spread rally. Under consideration 4 I give it zero weight rather than the 62% the auto-blend assigns. With the yield building block unavailable (no EM spread observation yet), the floor of the permissible range, historical_erp at 11.31%, is the closest available approximation to a yield-anchored estimate. Even so, it likely overstates a carry-based return, so confidence is low. Volatility stays at the covariance figure of 16.42%, which includes the 1998 Russia episode. That is far above the trailing 5-year 6.5% and appropriate for a recession with dollar-funding stress. Governing IPS status: ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 11.31% | the most pessimistic available candidate is `historical_erp` at 11.31%, +0.00pp against the judged estimate. +9.67% mean excess return over T-bills across 180 months since 1993-06, plus the 1.64% T-bill yield. |
| **base** | 11.31% | The judge's estimate, 11.31%, by single method across 3 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.02% | the most optimistic available candidate is `regime_adjusted` at 13.02%, +1.71pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +13.31% a year (all months +10.92%); credibility weight 0.19, plus 1.64% T-bill. |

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
- `EMB` (etf): 2008-01-31 to 2008-05-31, 5 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
