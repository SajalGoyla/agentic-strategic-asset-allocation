# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.56%** over 3 years, nominal, against expected volatility of 14.47%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 65%, `historical_erp` 35%). The 4 available candidates span 2.76%–8.14% (5.38pp), described as **moderate** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The macro view is late-cycle, with an inflation squeeze and imminent Fed tightening, at only medium confidence (0.50). Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods. Here the regime-adjusted candidate (8.14%) is not a credible tilt. Its 88 late_cycle months all sit in the post-1993 sample, which is the shortest history in the universe (Key consideration 4). They are dominated by forward windows that captured post-Brady spread compression and a secular fall in Treasury yields. Its excess return (+7.98%) is barely different from the unconditional +7.90%, so it adds almost no regime information. I set its weight to zero. The rate leg (Key consideration 3) is the main late-cycle concern. With duration near seven years, a tightening cycle starting from a 10y Treasury yield near its historic lows is a direct headwind. The spread leg is the second channel: Fed hikes and a firmer dollar tighten EM issuers' dollar funding, so spreads tend to widen with the rate move rather than offset it (Key consideration 1). Both legs argue for the lower part of the range.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -2.23% | 6.30% | -0.34 | -0.44 | -5.5% | -3.0% | 58% |
| 3y (36m) | 5.98% | 11.93% | 0.48 | 0.61 | -16.0% | -15.0% | 69% |
| 5y (60m) | 4.41% | 9.80% | 0.38 | 0.49 | -16.0% | -15.0% | 63% |
| 10y (120m) | 4.55% | 8.62% | 0.49 | 0.67 | -16.0% | -15.0% | 64% |
| since_1990 (343m) | 9.19% | 14.49% | 0.53 | 0.70 | -39.6% | -35.9% | 69% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| hy_corporates | +0.79 | cash | -0.12 |
| ig_corporates | +0.79 | short_treasuries | -0.04 |
| intl_corporates | +0.72 | long_treasuries | +0.16 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.7800 | -0.462 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The asset's natural anchor, yield_building_block, is unavailable at this date because BAMLEMCBPIEY has no observation before 2022-01-31. The CMA therefore relied on no EM spread series at all. The signal layer's valuation read is the DGS10 yield level (-0.46), with the US IG spread standing in for EM spread (Key consideration 5). Starting Treasury yields are low against their own history, which is the dominant predictor of bond returns. The 1993-2021 average therefore overstates the forward return: that sample began with Brady-era spreads and Treasury yields far above today's. The trailing 10-year return of 4.55% is a better guide than the 9.19% full-sample figure. Because no default-rate-times-recovery adjustment entered any available candidate, nothing is netted twice. I did not import a corporate-style loss calculation either, since sovereign losses are negotiated restructurings rather than statistical events (Key consideration 2). Black-Litterman (2.76%) is low partly because it is a CAPM equilibrium on ETF weights, where EMB is only a 2% share. It still acts as a forward-looking counterweight to the backward-looking historical premium.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0423 | -0.616 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0033 | -0.303 | price against its 10-month moving average |
| mean_reversion | +0.1965 | +0.245 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0423 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.31 (bearish). Momentum (-0.62), relative momentum (-0.44), trend (-0.30) and the DGS10 yield-level valuation signal (-0.46) all point down, consistent with the -2.2% trailing 1-year return as rates began rising. Mean reversion (+0.24) is the only positive, and it is weak. The macro alignment signals are near zero, because measured correlations to the dimension scores are small. The signals therefore confirm leaning away from the historical and regime-adjusted candidates toward the lower end of the range. They do not justify going all the way to the BL floor, given that EM sovereign yields still carry a meaningful spread over Treasuries. No fund-flow or positioning view is claimed, since none can be sourced in this pipeline.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0006 | +0.028 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0948 | -0.001 | correlation with the growth score (+0.09) times its level today (-0.01) |
| inflation_alignment | +0.0537 | -0.010 | correlation with the inflation score (+0.05) times its level today (-0.19) |
| monetary_policy_alignment | -0.0228 | -0.000 | correlation with the monetary_policy score (-0.02) times its level today (+0.02) |
| financial_conditions_alignment | +0.1608 | +0.012 | correlation with the financial_conditions score (+0.16) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.47%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.91% | 0.29 | 35% | +7.72% mean excess return over T-bills across 343 months since 1993-06, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 8.14% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +7.98% a year (all months +7.90%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 2.76% | 0.40 | 65% | Equilibrium excess return +2.57% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLEMCBPIEY has no observation by 2022-01-31 |
| `auto_blend` | 5.77% | 0.33 | — | Confidence-weighted average of 3 methods: historical_erp 31%, regime_adjusted 27%, bl_equilibrium 43%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 65%, `historical_erp` 35%. Final estimate 4.56%, inside the hard [2.76, 8.14] range Exhibit 4 requires.

> The candidate range is 2.76-8.14% (moderate dispersion, 5.38pp). The split is between two backward-looking estimates near 8% and a forward-ish equilibrium near 2.8%. That disagreement reflects the environment, not noise. The historical premium was earned in a 1993-2021 window of falling Treasury yields and collapsing EM spreads from Brady-era levels, which cannot repeat from today's starting point. I weight bl_equilibrium 0.65 and historical_erp 0.35, giving 4.56%. The regime-adjusted candidate gets zero weight because its thin, era-concentrated sample adds no regime information beyond the unconditional premium. I do not use the auto-blend (5.77%) because it weights methods by self-stated confidence and takes no view on whether the historical premium's assumptions hold now. The result sits near the trailing 10-year return (4.55%). It sits slightly below a plausible carry estimate from a low Treasury base plus an EM sovereign spread, and that discount reflects both the rate and spread legs facing a tightening cycle. Confidence is low: the fixed-income anchor (yield_building_block) is unavailable, the spread signal is proxied by US IG, and no survey consensus exists for this asset. The governing IPS is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.76% | the most pessimistic available candidate is `bl_equilibrium` at 2.76%, -1.80pp against the judged estimate. Equilibrium excess return +2.57% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 4.56% | The judge's estimate, 4.56%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.14% | the most optimistic available candidate is `regime_adjusted` at 8.14%, +3.58pp against the judged estimate. After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +7.98% a year (all months +7.90%); credibility weight 0.59, plus 0.19% T-bill. |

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
- `EMB` (etf): 2008-01-31 to 2021-12-31, 168 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
