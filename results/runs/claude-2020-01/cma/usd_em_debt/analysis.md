# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.29%** over 3 years, nominal, against expected volatility of 14.51%. Judge confidence **low**, selection by **custom blend** (`bl_equilibrium` 75%, `regime_adjusted` 10%, `historical_erp` 15%). The 4 available candidates span 3.98%–9.67% (5.68pp), described as **moderate** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion, extended by 2019 Fed easing, with late-cycle risk still live at medium confidence (0.50) and a 20-30% recession probability. For EM sovereign credit, a late-cycle expansion is when spreads are already compressed and the downside skews toward risk-off widening and dollar strength. Exhibit 4 would tilt toward regime-adjusted and valuation methods here, but there is no valuation candidate for this asset. The regime-adjusted figure (8.53%) is also weak evidence, for three reasons. It rests on 132 expansion months from a history that starts only in 1993 (Key consideration 4). Much of its forward window covers the high-spread 1990s and post-2003 compression. It is shrunk with a 0.69 credibility weight toward an unconditional premium that is itself inflated. I keep it at 10% only to acknowledge that expansions have historically been supportive for EM credit, and the regime_fit signal (-0.04) shows no special edge for this asset in expansion.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 15.48% | 6.11% | 2.06 | 7.58 | -1.5% | -1.1% | 83% |
| 3y (36m) | 6.38% | 5.80% | 0.82 | 1.46 | -7.2% | -2.5% | 64% |
| 5y (60m) | 5.85% | 5.97% | 0.81 | 1.37 | -7.2% | -4.3% | 65% |
| 10y (120m) | 6.09% | 7.00% | 0.80 | 1.27 | -11.3% | -4.9% | 66% |
| since_1990 (319m) | 9.79% | 14.54% | 0.56 | 0.74 | -39.6% | -35.9% | 70% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| ig_corporates | +0.72 | cash | -0.00 |
| intl_sovereigns | +0.70 | long_treasuries | +0.17 |
| intl_corporates | +0.69 | us_small_cap | +0.25 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.5700 | -0.629 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The candidate built for this asset class, yield_building_block, is unavailable because the ICE EM corporate yield (BAMLEMCBPIEY) has no observation by 2020-01-31. No method therefore anchors on today's EM spread, and the EM series I would have relied on is missing. The signal layer substitutes the US IG spread for it (Key consideration 5). The valuation context has two legs (Key consideration 3). Rate leg: the 10y Treasury is near 1.5%, deep in the bottom of its history (yield_level -0.63). With duration around seven years, carry from the Treasury component is thin and a selloff would cost capital. Spread leg: after a 15.5% 2019 return, EM sovereign spreads were tight relative to their 1990s-2000s history. The all-in starting yield therefore sits well below the 8% excess return in historical_erp. That historical figure embeds Brady-era spreads and a 27-year secular fall in yields, a repricing that cannot recur from these levels. Valuations are stretched, which argues for discounting the backward-looking methods heavily. I did not borrow a corporate default-rate-times-recovery haircut to substitute for the missing yield method. Sovereign losses come from negotiated restructurings (Key consideration 2), and the equilibrium anchor avoids double-counting a loss estimate I cannot source.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1170 | +0.143 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0388 | +0.030 | price against its 10-month moving average |
| mean_reversion | +0.1910 | +0.332 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1170 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.22, driven almost entirely by the valuation signal: the low starting Treasury yield. That points the same way as my decision to lean on the low end of the range. The technicals are mildly positive: momentum +0.14, trend +0.03, and mean reversion +0.33 on an inverted 36-month return. Strong 2019 momentum has not yet broken, but none of these is strong enough to justify the historical premium. The macro alignment signals are all near zero, so measured correlations do not confirm the textbook growth(+)/dollar(-) sensitivities. The dollar exposure still arrives indirectly, through issuer funding stress and wider spreads when the dollar strengthens (Key consideration 1). That is a tail risk in a late-cycle setting that the signals do not capture. No flow or positioning view is claimed, because none can be sourced.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0009 | -0.042 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1252 | -0.031 | correlation with the growth score (-0.13) times its level today (+0.25) |
| inflation_alignment | -0.0090 | -0.005 | correlation with the inflation score (-0.01) times its level today (+0.52) |
| monetary_policy_alignment | +0.0192 | +0.002 | correlation with the monetary_policy score (+0.02) times its level today (+0.11) |
| financial_conditions_alignment | +0.0087 | +0.002 | correlation with the financial_conditions score (+0.01) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.51%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.67% | 0.27 | 15% | +8.13% mean excess return over T-bills across 319 months since 1993-06, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 8.53% | 0.25 | 10% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +6.40% a year (all months +8.29%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 3.98% | 0.40 | 75% | Equilibrium excess return +2.44% at a 2.1% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: BAMLEMCBPIEY has no observation by 2020-01-31 |
| `auto_blend` | 6.87% | 0.32 | — | Confidence-weighted average of 3 methods: historical_erp 29%, regime_adjusted 27%, bl_equilibrium 44%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 75%, `regime_adjusted` 10%, `historical_erp` 15%. Final estimate 5.29%, inside the hard [3.98, 9.67] range Exhibit 4 requires.

> Only three candidates exist, plus the blend. The fixed-income anchor, yield_building_block, is missing because the EM yield series starts too late, so the judgment has to stand in for it. The auto-blend (6.87%) gives 56% combined weight to two backward-looking methods. Both are inflated by the 1993-2020 sample's high starting spreads and secular rate decline, and the regime method also rests on the universe's shortest history. I therefore set a custom blend: 75% bl_equilibrium (3.98%), 10% regime_adjusted (8.53%) and 15% historical_erp (9.67%), giving 5.29%. Equilibrium is the only forward-consistent anchor available. It is a CAPM figure on ETF weights, so it may understate a credit asset that does not hedge equities, which is why I keep some weight on the historical methods. The 5.29% result is consistent with a starting EM sovereign USD yield of roughly mid-single digits, plus a variance add-back, less modest restructuring losses. That add-back comes from a 14.5% covariance volatility dominated by the 1990s crises; the trailing 10-year volatility is about 7%. The estimate lies within [3.98, 9.67]. Confidence is low because the yield anchor is missing, the spread signal is proxied, and both rate and spread legs carry downside in a late-cycle, low-yield environment. Governing policy is config/ips.yaml, whose status is ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.98% | the most pessimistic available candidate is `bl_equilibrium` at 3.98%, -1.31pp against the judged estimate. Equilibrium excess return +2.44% at a 2.1% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 5.29% | The judge's estimate, 5.29%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.67% | the most optimistic available candidate is `historical_erp` at 9.67%, +4.38pp against the judged estimate. +8.13% mean excess return over T-bills across 319 months since 1993-06, plus the 1.54% T-bill yield. |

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
- `EMB` (etf): 2008-01-31 to 2019-12-31, 144 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
