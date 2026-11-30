# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.02%** over 3 years, nominal, against expected volatility of 16.48%. Judge confidence **medium**, selection by **custom blend** (`implied_erp_cape` 50%, `inverse_gordon` 10%, `bl_equilibrium` 25%, `regime_adjusted` 10%, `historical_erp` 5%). The 6 available candidates span 4.66%–9.68% (5.02pp), described as **moderate** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Late cycle with an inflation squeeze and imminent Fed tightening, at medium confidence (0.50). Exhibit 4 tilts this regime toward valuation and regime-adjusted methods. For US Growth the regime matters more than for any other equity sleeve. It is the longest-duration equity in the universe, so a tightening cycle that starts from a 0.19% T-bill hits it through the discount-rate channel first. That channel is distinct from US Small Cap's coverage-ratio channel and acts before any earnings slowdown. The regime-adjusted candidate (7.28%) already conditions on late-cycle history. It is still a credibility-weighted backward estimate drawn from 88 months that mostly began at far lower multiples, so I give it only 10%. The 15-25% recession probability is not high enough to make Black-Litterman the anchor on recession grounds. I weight it for a different reason: it is the only forward-neutral, valuation-free view.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 27.43% | 13.79% | 1.83 | 4.31 | -5.6% | -5.6% | 67% |
| 3y (36m) | 33.77% | 18.35% | 1.64 | 3.25 | -16.0% | -10.0% | 72% |
| 5y (60m) | 25.06% | 16.47% | 1.38 | 2.46 | -16.0% | -10.0% | 75% |
| 10y (120m) | 19.57% | 14.01% | 1.31 | 2.38 | -16.0% | -10.0% | 69% |
| since_1990 (384m) | 11.23% | 16.44% | 0.58 | 0.86 | -61.9% | -17.8% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.96 | short_treasuries | -0.29 |
| us_value | +0.84 | intermediate_treasuries | -0.20 |
| us_small_cap | +0.80 | long_treasuries | -0.18 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> This is the most expensive sleeve in the universe, and the lens confirms it. The aggregate earnings yield is 1.85% and the payout yield is 1.43% (dividends plus net buybacks). The inverse-Gordon candidate (7.59%) overstates the return. Its valuation_change term is zero only because there is no long valuation history outside US Large Cap, not because no derating is expected. At these multiples a zero-drift Gordon build carries an implicit assumption that the multiple holds, so I cut it to 10% despite its 0.42 confidence. The implied-ERP/CAPE build (5.76%) is the cleanest valuation read and takes the largest weight, 50%. Valuation methods together carry 60%, matching Exhibit 8's emphasis. The historical ERP (9.68%) is built on a 1990-2021 sample that rode a secular multiple expansion and falling rates for exactly this sleeve, so it gets the paper's 5%. Mean reversion is slow and the horizon is 3 years. I therefore do not push to the 4.66% floor; the earnings yield is still well above the near-zero T-bill, so the implied premium is compressed but not negative.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2332 | +0.387 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.1049 | +0.365 | price against its 10-month moving average |
| mean_reversion | +0.9357 | -0.756 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2332 | +0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals point both ways and argue against chasing price. Relative momentum (+0.78), 12-1 momentum (+0.39) and trend (+0.37) are all positive, after 3-year returns of 33.8% a year against a since-1990 average of 11.2%. Mean reversion is strongly negative (-0.76), flagging a stretched 36-month run, and the macro alignment signals are essentially zero. The +0.19 composite is driven by momentum, which works over months, not over a 3-year CMA horizon. The 36-month reversion reading is the signal that matches the horizon, and it confirms the valuation methods' direction. I hedge momentum only by not taking the estimate below the CAPE build. I do not raise the estimate on trend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0013 | +0.052 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0330 | +0.000 | correlation with the growth score (-0.03) times its level today (-0.01) |
| inflation_alignment | -0.0020 | +0.000 | correlation with the inflation score (-0.00) times its level today (-0.19) |
| monetary_policy_alignment | +0.1111 | +0.002 | correlation with the monetary_policy score (+0.11) times its level today (+0.02) |
| financial_conditions_alignment | +0.2588 | +0.019 | correlation with the financial_conditions score (+0.26) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.48%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.68% | 0.50 | 5% | +9.49% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 7.28% | 0.40 | 10% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.39% a year (all months +8.13%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 4.66% | 0.40 | 25% | Equilibrium excess return +4.47% at a 7.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 7.59% | 0.42 | 10% | 0.75% dividends +0.68% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.36% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 5.76% | 0.35 | 50% | 1.85% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.36% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.16% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `implied_erp_cape` 50%, `inverse_gordon` 10%, `bl_equilibrium` 25%, `regime_adjusted` 10%, `historical_erp` 5%. Final estimate 6.02%, inside the hard [4.66, 9.68] range Exhibit 4 requires.

> Final estimate: 6.02%. This is 1.14pp below the 7.16% auto-blend.

Weights:
- implied ERP/CAPE: 50%
- inverse Gordon: 10%
- Black-Litterman: 25%
- regime-adjusted: 10%
- historical ERP: 5%

The auto-blend weights each method by its own confidence, which takes no view on whether its assumptions hold. Here the historical ERP's sample and the Gordon build's zero valuation drift both quietly assume today's extreme multiple persists.

Key considerations:
- (1) Markdown size. Mine is smaller than the paper's -2.0pp, for three reasons. Our candidate range is narrower (5.0pp, moderate dispersion). No candidate is near zero, since the CAPE build sits at 5.76% and not around 4%. Reaching -2.0pp would require putting most of the weight on the single 4.66% BL figure, an ETF-size CAPM proxy and not a valuation method. The markdown should still be at least as large as the other equity sleeves'. If PC agents find otherwise, this estimate should be treated as an upper bound.
- (2) Duration. The imminent tightening from a 0.19% T-bill is the main near-term risk, and it argues for the low half of the range.
- (3) Concentration. The top ten names can exceed half the index, so effective breadth is low and realised dispersion around 6% will be wider than the 16.48% covariance volatility suggests.
- (4) No single extreme candidate drives the blend. The 9.68% historical figure is held to 5%, and the 7.59% Gordon figure is cut because its drift is zero by construction.
- (5) Overlap with US Large Cap. US Growth correlates above 0.9 with US Large Cap and is a tilt on top of it, not a separate holding. With a lower expected return and higher duration than large cap, it should not earn optimiser weight as a diversifier.

Governing IPS (config/ips.yaml) status: ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.66% | the most pessimistic available candidate is `bl_equilibrium` at 4.66%, -1.36pp against the judged estimate. Equilibrium excess return +4.47% at a 7.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 6.02% | The judge's estimate, 6.02%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.68% | the most optimistic available candidate is `historical_erp` at 9.68%, +3.66pp against the judged estimate. +9.49% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most expensive sleeve, and the paper's largest markdown.** Exhibit 8 gives US Growth a -2.0% adjustment to the auto-blend, the largest in the universe, with the judge putting 60% weight on valuation methods and 5% on the historical ERP. If your markdown here is not the largest of the equity sleeves, justify why.
2. **Longest-duration equity in the universe.** The most rate-sensitive equity sleeve on the discount-rate channel, as distinct from US Small Cap's coverage-ratio channel.
3. **Extreme concentration.** The top ten names can exceed half the index, so this is a concentrated position in a handful of mega-cap technology companies, not a diversified growth exposure. Effective breadth is far below the nominal constituent count.
4. **Valuation methods can produce very low or negative estimates.** When the earnings yield sits near or below the risk-free rate, the implied-ERP and inverse-Gordon builds return an equity premium near zero. That is information, not an error, but it is also why the candidate range for this asset is the widest in the universe. Do not let one extreme candidate drag the blend without saying so.
5. **It overlaps US Large Cap almost completely.** The two correlate above 0.9, so growth is a tilt on top of large cap rather than a separate holding. A portfolio holding both is concentrating, and the PC agents will not see that unless the CMAs make the overlap clear.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2021-12-31, 259 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
