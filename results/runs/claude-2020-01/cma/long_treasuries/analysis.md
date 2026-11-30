# Long-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.69%** over 3 years, nominal, against expected volatility of 11.78%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 10%, `regime_adjusted` 5%). The 5 available candidates span 1.23%–6.74% (5.50pp), described as **moderate** dispersion.

## 2. The asset class

**Long-Term Treasuries** (fixed income), tracked by `TLT` against ICE US Treasury 20+ Year.

- **Macro sensitivity:** Growth (-), Rates (---), Inflation (---), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS20`, `DGS30`) and the term premium
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 call is a mature expansion prolonged by the 2019 Fed cuts, with a flat curve and a 20-30% recession probability, at only medium confidence (0.50). For the longest-duration sleeve this is a two-sided setup. If the expansion holds and inflation (score +0.52) firms, a rise in long yields costs roughly 16% of price per 100bp. If the goods-sector soft patch turns into a downturn, the deflation-hedge role and positive convexity pay off disproportionately. Regime logic does not justify the backward-looking methods: regime_adjusted (6.32%) inherits the same 1990-2019 secular yield decline as historical_erp, because every expansion in that sample also had falling yields. I give it only a token 5% weight, standing in for the late-cycle recession tail and convexity optionality that a symmetric covariance matrix misses. I keep historical_erp at zero.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 14.12% | 15.09% | 0.81 | 2.29 | -7.2% | -3.2% | 50% |
| 3y (36m) | 7.02% | 10.77% | 0.53 | 1.09 | -8.7% | -3.3% | 56% |
| 5y (60m) | 4.02% | 12.12% | 0.30 | 0.51 | -15.1% | -8.2% | 48% |
| 10y (120m) | 7.23% | 12.75% | 0.57 | 1.07 | -18.2% | -8.2% | 51% |
| since_1990 (360m) | 7.51% | 11.45% | 0.45 | 0.75 | -21.8% | -13.1% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.91 | us_value | -0.54 |
| short_treasuries | +0.60 | us_small_cap | -0.52 |
| ig_corporates | +0.59 | us_large_cap | -0.49 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +2.0400 | -0.726 | DGS30: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the decisive input and it is stretched. DGS20/DGS30 average about 1.96%, near the bottom of their history, and the yield_level signal sits at -0.73. Over a long horizon the starting yield is the dominant predictor of bond return. The 3-year horizon is much shorter than the roughly 17-year duration, though, so yield changes over the window can swamp carry in either direction, which is why confidence is only medium. On the term premium (Key consideration 4): the T-bill is 1.54%, so a 1.96% long yield implies a term premium of only about +0.3-0.4%. Model estimates of the term premium have been near zero or negative for much of the past decade. I assume a small, roughly zero to slightly positive term premium. That is consistent with the yield anchor and with Black-Litterman's slightly negative equilibrium excess return (-0.31%), which reflects long Treasuries' hedging value against an equity-heavy market. The +5.2% historical excess return would require yields to fall a further several hundred basis points from under 2%. That is not repeatable, so historical_erp is excluded rather than averaged in.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1748 | +0.508 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0148 | -0.133 | price against its 10-month moving average |
| mean_reversion | +0.2207 | -0.015 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1748 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish at -0.21, and its parts conflict. Strong 12-1 momentum (+0.51) and relative momentum (+0.33) reflect the 2019 rally (1y return +14%), which simply moved the starting yield lower and the forward return with it. Trend (-0.13) is already fading, and the macro alignment signals are essentially zero. The valuation signal (-0.73) is the one with a structural link to forward bond returns. It argues against tilting above the yield anchor, and it is why the blend sits near 2.65% rather than drifting toward the auto-blend's 3.55%. The small Black-Litterman weight hedges toward the low end. The 5% regime weight keeps a modest nod to the recession and deflation upside. These two roughly offset, leaving the estimate a few basis points above the pure yield candidate.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0003 | +0.017 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.0523 | +0.013 | correlation with the growth score (+0.05) times its level today (+0.25) |
| inflation_alignment | +0.0206 | +0.011 | correlation with the inflation score (+0.02) times its level today (+0.52) |
| monetary_policy_alignment | +0.0245 | +0.003 | correlation with the monetary_policy score (+0.02) times its level today (+0.11) |
| financial_conditions_alignment | -0.3084 | -0.074 | correlation with the financial_conditions score (-0.31) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (11.78%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 6.74% | 0.30 | — | +5.20% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 6.32% | 0.25 | 5% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +4.52% a year (all months +5.35%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.23% | 0.40 | 10% | Equilibrium excess return -0.31% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.65% | 0.80 | 85% | 1.96% starting yield - 0.00% expected credit loss + 0.69% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 3.55% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 10%, `regime_adjusted` 5%. Final estimate 2.69%, inside the hard [1.23, 6.74] range Exhibit 4 requires.

> I anchor on yield_building_block (85%, 2.65%: 1.96% starting yield, zero credit loss, 0.69pp variance add-back), the strongest candidate for a default-free Treasury per the fixed-income guidance. Black-Litterman gets 10% (1.23%), reflecting a near-zero or negative term premium and the CAPM hedge discount. Regime_adjusted gets 5% (6.32%), a small allowance for convexity and late-cycle deflation-shock optionality. The result is 0.85×2.65 + 0.10×1.23 + 0.05×6.32 = 2.69%, within [1.23, 6.74].

I depart from the 3.55% auto-blend deliberately. Its 31% combined weight on historical_erp and regime_adjusted imports the 1990-2019 bull market in duration, which cannot recur from a sub-2% starting yield. Historical_erp therefore gets zero weight. The implied Sharpe is low, about 0.10 (2.69% less a 1.54% T-bill, over 11.78% vol). That fits a sleeve whose value lies mainly in diversification and tail-hedging, not standalone return.

This is not a riskless or defensive return. At roughly 17 years of duration, a 100bp yield rise from these levels would erase about five years of carry and produce equity-like drawdowns. Portfolios holding this sleeve should be sized against the IPS -25% drawdown limit. The governing IPS (config/ips.yaml) is recorded as ratified for this run. Confidence is medium: the yield anchor is reliable, but the 3-year horizon is short relative to duration.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.23% | the most pessimistic available candidate is `bl_equilibrium` at 1.23%, -1.46pp against the judged estimate. Equilibrium excess return -0.31% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 2.69% | The judge's estimate, 2.69%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 6.74% | the most optimistic available candidate is `historical_erp` at 6.74%, +4.05pp against the judged estimate. +5.20% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most rate-sensitive asset in the universe.** Duration around sixteen to seventeen years, so a 100bp move in yields is worth roughly 16% of price. Nothing else here responds to rates on that scale.
2. **A 'safe' asset with equity-like drawdown.** The 2020-2023 decline exceeded 45% peak to trough, deeper than most equity sleeves suffered in the same window. Any narrative calling this a defensive holding has to address that, and the -25% IPS drawdown limit applies to portfolios holding it.
3. **Convexity makes the response asymmetric.** For large yield moves the price gain from falling yields exceeds the loss from an equal rise. That is a genuine positive for a tail hedge and it is invisible to a covariance matrix, which sees only symmetric variance.
4. **The term premium is the judgement call.** Expected return decomposes into the expected average short rate plus a term premium, and estimates of that premium have been near zero or negative for much of the past decade. Say what you assume for it; it is the difference between this sleeve and intermediate Treasuries.
5. **A poor inflation hedge and a good deflation hedge.** The longest nominal duration means the largest loss if inflation surprises upward, and the largest gain in a deflationary growth shock. It is a bet on the direction of that surprise.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2019-12-31, 209 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
