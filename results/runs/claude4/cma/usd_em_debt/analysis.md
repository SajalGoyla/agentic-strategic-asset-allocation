# USD Emerging Market Debt — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.18%** over 3 years, nominal, against expected volatility of 13.99%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 65%, `bl_equilibrium` 15%, `historical_erp` 10%, `regime_adjusted` 10%). The 5 available candidates span 6.45%–10.33% (3.88pp), described as **moderate** dispersion.

## 2. The asset class

**USD Emerging Market Debt** (fixed income), tracked by `EMB` against J.P. Morgan EMBI Global Core.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (-)
- **Primary valuation lens:** the yield level (`DGS10`) and an EM corporate spread (`BAMLEMCBPIEY`)
- **Return history from** 1993-06-30 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, but only at low confidence (0.35), with sticky above-trend inflation and a 20-30% recession probability. For EM sovereign debt that mix matters on both legs. Restrictive policy (monetary_policy -0.22) and sticky inflation keep US rate risk alive on a roughly seven-year duration. A late-cycle turn would widen sovereign spreads, especially if the dollar strengthened on risk-off. Late-cycle logic favours the valuation anchor (the starting yield) over backward-looking methods. The regime-adjusted candidate (9.74%) rests on 155 expansion months from a history that starts only in 1993. That is the thinnest history in the universe, and it is dominated by the post-Brady spread-compression era. Its credibility weight of 0.72 overstates how much that sample says about today, so I cut it to 10%, below its auto-blend share.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.43% | 6.85% | -0.44 | -0.52 | -4.6% | -3.7% | 75% |
| 3y (36m) | 8.81% | 7.36% | 0.59 | 0.93 | -4.6% | -3.7% | 69% |
| 5y (60m) | 1.19% | 10.36% | -0.20 | -0.27 | -25.1% | -6.7% | 58% |
| 10y (120m) | 2.27% | 10.14% | 0.04 | 0.05 | -26.7% | -15.0% | 60% |
| since_1990 (400m) | 8.01% | 14.01% | 0.45 | 0.60 | -39.6% | -35.9% | 68% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| ig_corporates | +0.87 | cash | +0.10 |
| hy_corporates | +0.84 | commodities | +0.23 |
| intl_corporates | +0.84 | short_treasuries | +0.37 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +5.2900 | +0.797 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The yield-building-block candidate starts from a 6.47% yield, less a 1.00% expected credit loss, plus a 0.98% variance add-back, giving 6.45%. It is the natural anchor here. I separate it into its two legs. The US rate leg is attractive: DGS10 sits high against its own history, and the yield_level signal is +0.80. The spread leg is less clean. The CMA used the EM corporate yield (BAMLEMCBPIEY) because no free EMBI sovereign yield exists, and EMB holds sovereigns, so the anchor is a proxy. The signal layer substitutes the US IG spread. On credit loss, the 1.00% deduction is a corporate-style default-times-recovery figure. Sovereign defaults are negotiated restructurings with bargained recoveries, so that number is uncertain in both directions. I take it as given rather than adjusting it a second time, and I do not net out any further loss. The 3-year horizon is shorter than the roughly 7-year duration, so the realised return will depend partly on where yields go, not only on carry. That is a modest reason to sit somewhat above the pure yield anchor, not a reason to adopt the 10.33% historical figure. The historical figure embeds three decades of falling Treasury yields and compressing EM spreads, which cannot repeat from here.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0437 | -0.039 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0281 | -0.472 | price against its 10-month moving average |
| mean_reversion | +0.2622 | -0.311 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0437 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is mildly positive at +0.26, but its components split. Valuation is clearly supportive: the yield level scores +0.80, consistent with a yield-anchored estimate in the mid-6s to low-7s. Technicals lean negative: trend is -0.47, mean reversion -0.31 after a strong 3-year run of 8.8%, and 12-1 momentum is about -0.04. That argues against tilting toward the high, backward-looking candidates. The macro alignments are near zero, apart from a small positive from easy financial conditions (+0.11). Easy conditions also imply a dollar that is not currently squeezing issuer funding. That is the main indirect dollar channel for this hard-currency asset, and it shows up through spreads rather than FX. Overall the signals confirm the yield anchor and hedge against the historical methods; they do not justify a move far from 6.5-7%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0008 | +0.042 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.0067 | +0.000 | correlation with the growth score (+0.01) times its level today (+0.05) |
| inflation_alignment | +0.1405 | -0.038 | correlation with the inflation score (+0.14) times its level today (-0.27) |
| monetary_policy_alignment | -0.0459 | +0.010 | correlation with the monetary_policy score (-0.05) times its level today (-0.22) |
| financial_conditions_alignment | +0.3164 | +0.112 | correlation with the financial_conditions score (+0.32) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.99%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 10.33% | 0.30 | 10% | +6.30% mean excess return over T-bills across 400 months since 1993-06, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 9.74% | 0.25 | 10% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +5.46% a year (all months +6.37%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 6.55% | 0.40 | 15% | Equilibrium excess return +2.52% at a 0.9% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.45% | 0.56 | 65% | 6.47% starting yield - 1.00% expected credit loss + 0.98% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| `auto_blend` | 7.79% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 65%, `bl_equilibrium` 15%, `historical_erp` 10%, `regime_adjusted` 10%. Final estimate 7.18%, inside the hard [6.45, 10.33] range Exhibit 4 requires.

> I weight yield_building_block at 65%, the strongest single candidate for a bond sleeve, and I lift it above its 37% auto-blend share. I keep bl_equilibrium at 15%; it lands close to the yield figure at 6.55%, though it is an ETF-size CAPM proxy. Historical_erp gets 10% and regime_adjusted 10%. Both are reduced because the 1993-onward sample is short and dominated by secular yield and spread compression, so they overstate forward returns. The small residual weight on them reflects three things: a 3-year horizon shorter than duration, real uncertainty in the proxied EM-corporate yield and the corporate-style credit-loss deduction, and the chance that today's elevated US yields drift lower. The blend is 7.18%, about 0.7pp above the yield anchor and 0.6pp below the auto-blend, within the [6.45, 10.33] range. Confidence is medium: the anchor is a proxy, sovereign credit risk is political rather than statistical, and both the rate leg and the spread leg are exposed in a late-cycle, sticky-inflation setting. The IPS is ratified, and this estimate is set under it.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.45% | the most pessimistic available candidate is `yield_building_block` at 6.45%, -0.73pp against the judged estimate. 6.47% starting yield - 1.00% expected credit loss + 0.98% variance add-back (mean of BAMLEMCBPIEY; proxy yield). |
| **base** | 7.18% | The judge's estimate, 7.18%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.33% | the most optimistic available candidate is `historical_erp` at 10.33%, +3.15pp against the judged estimate. +6.30% mean excess return over T-bills across 400 months since 1993-06, plus the 4.03% T-bill yield. |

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
- `EMB` (etf): 2008-01-31 to 2026-09-30, 225 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
