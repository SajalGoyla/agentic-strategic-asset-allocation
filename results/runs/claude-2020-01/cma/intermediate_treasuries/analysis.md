# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.89%** over 3 years, nominal, against expected volatility of 6.20%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 80%, `survey_consensus` 10%, `bl_equilibrium` 10%). The 6 available candidates span 1.41%–5.18% (3.78pp), described as **moderate** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The regime is a mature expansion, extended by the 2019 Fed cuts, with a flat curve and a goods-sector soft patch. That leaves late-cycle risk live, at a 20-30% recession probability and only medium confidence. For a 7-10 year Treasury the regime matters mainly through the yield path. A late-cycle turn would pull yields down and add price return. A re-acceleration, and the inflation score of +0.52 is the highest dimension, would push yields up and cost about 7% of price per 100bp at ~7.5 duration. The two tails roughly offset, so the regime gives no reason to move far from the carry anchor. The regime_adjusted candidate (4.44%) is not a regime view in any useful sense here. Its expansion-conditioned forward excess returns are drawn from 1990-2016 expansions that began at much higher yields and rode a secular yield decline. That is the same structural bias as historical_erp, so I give it zero weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 8.03% | 5.91% | 0.99 | 2.69 | -2.6% | -1.2% | 58% |
| 3y (36m) | 3.81% | 4.64% | 0.49 | 0.90 | -4.9% | -2.2% | 58% |
| 5y (60m) | 2.78% | 5.36% | 0.35 | 0.58 | -7.2% | -4.2% | 52% |
| 10y (120m) | 4.41% | 5.60% | 0.70 | 1.26 | -7.6% | -4.2% | 52% |
| since_1990 (360m) | 6.35% | 6.15% | 0.59 | 0.98 | -7.9% | -5.0% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| long_treasuries | +0.91 | us_value | -0.50 |
| short_treasuries | +0.78 | us_small_cap | -0.48 |
| ig_corporates | +0.64 | us_large_cap | -0.45 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.5700 | -0.629 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the decisive input, and it is stretched against the asset. The starting 7/10-year yield is 1.53%, near the bottom of its post-1980 history, which is why the yield_level signal reads -0.63. Key consideration 1 applies directly: over a 3-year horizon against ~7.5-year duration, the entry yield explains most of the realised return. The yield_building_block figure (1.72% with the variance add-back, no credit loss for Treasuries) is therefore the anchor at 80% weight. I exclude historical_erp (5.18%) and regime_adjusted (4.44%) because their 3.6% and 2.6% excess premia came from a 30-year fall in yields. That premium cannot recur from a 1.5% starting point without yields going sharply negative. The survey (SPF BOND10, 3.69%) is a 10-year average return that assumes yields normalise upward. That makes it partly stale and mismatched to a 3-year horizon, though it records a credible view that some term premium returns, so it gets 10%. Black-Litterman (1.41%) reflects the near-zero CAPM premium of an asset that has hedged equities. It sits close to the carry figure and supplies modest downside discipline at 10%.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0884 | +0.349 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0095 | -0.206 | price against its 10-month moving average |
| mean_reversion | +0.1156 | +0.278 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0884 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.26, and its bearish weight comes almost entirely from the yield_level signal: low starting yield means low forward return. That confirms anchoring on carry rather than on history. The technical signals conflict and are weak predictors for a bond over three years. Momentum (+0.35) and mean reversion (+0.28) reflect the 2019 rally, which compressed future return rather than signalling more. Trend (-0.21) and relative momentum (-0.33) lean against it. The macro alignment scores are near zero, consistent with the asset's unstable link to the stock-bond and inflation dimensions. The signals support a CMA at or slightly above starting yield, not one drifting toward the historical 5-6%.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0012 | -0.128 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0190 | -0.005 | correlation with the growth score (-0.02) times its level today (+0.25) |
| inflation_alignment | +0.0166 | +0.009 | correlation with the inflation score (+0.02) times its level today (+0.52) |
| monetary_policy_alignment | +0.0614 | +0.006 | correlation with the monetary_policy score (+0.06) times its level today (+0.11) |
| financial_conditions_alignment | -0.3347 | -0.080 | correlation with the financial_conditions score (-0.33) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.20%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.18% | 0.30 | — | +3.64% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 4.44% | 0.25 | — | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +3.58%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.41% | 0.40 | 10% | Equilibrium excess return -0.13% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 3.69% | 0.50 | 10% | SPF median BOND10 3.50% a year over 10 years + 0.19% variance add-back. |
| `yield_building_block` | 1.72% | 0.80 | 80% | 1.53% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 2.87% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 80%, `survey_consensus` 10%, `bl_equilibrium` 10%. Final estimate 1.89%, inside the hard [1.41, 5.18] range Exhibit 4 requires.

> I set a custom blend of 80% yield_building_block, 10% survey_consensus and 10% bl_equilibrium, giving 1.89%. That is about 0.36pp over the 1.53% starting yield and 0.17pp over the building block. The small uplift allows for modest roll-down and the survey's view of some term-premium recovery, offset by the equilibrium estimate. Starting yield is the most defensible building block in the fixed-income sleeve. Departing from it would need a specific reason, and the only candidates far from it (historical, regime-adjusted) are inflated by the 1990-2020 secular yield decline, so I zero-weighted them. I deliberately sit well below the auto-blend's 2.87%, which gives 24% combined weight to those two backward-looking methods. Three considerations reinforce the caution. First, this asset is 30% of the IPS benchmark, so an inflated return here would distort the tracking-error budget across every candidate portfolio. Second, inflation is the asymmetric risk for a nominal bond, and the 6.2% volatility should be read as a floor in an inflationary state. Third, the equity-hedge property is regime-dependent. Downstream optimisers should value this sleeve for diversification, not for return, and should not assume the negative stock-bond correlation holds. The estimate sits inside the [1.41, 5.18] candidate range. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.41% | the most pessimistic available candidate is `bl_equilibrium` at 1.41%, -0.48pp against the judged estimate. Equilibrium excess return -0.13% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 1.89% | The judge's estimate, 1.89%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.18% | the most optimistic available candidate is `historical_erp` at 5.18%, +3.29pp against the judged estimate. +3.64% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Starting yield predicts the return.** Over a horizon close to the duration, the entry yield explains most of the realised return. This is the single most defensible building block in the fixed-income sleeve, and a CMA far from the starting yield needs a reason.
2. **The equity hedge is regime-dependent and it has failed.** The negative stock-bond correlation that makes this the classic diversifier held through the 1998-2020 period and broke in 2022, when both legs fell together. Our own CRO flags this: the 1993-onward panel is almost entirely a falling-yield bull market, so backtested drawdown understates a rate-and-inflation shock.
3. **It is 30% of the IPS benchmark.** An error here moves the tracking-error budget for every candidate portfolio, not just this sleeve's own weight.
4. **Duration around seven and a half years.** Enough price sensitivity that a 100bp yield move is worth roughly 7% of price, so the CMA is sensitive to the path assumed for yields and not only to their level.
5. **Inflation is the asymmetric risk.** A nominal bond has no protection against an inflation surprise, and the sample here contains only one real episode of that. Treat the historical volatility as a floor rather than a central estimate for an inflationary state.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2019-12-31, 209 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
