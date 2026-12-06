# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.57%** over 3 years, nominal, against expected volatility of 15.97%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 15%). The 6 available candidates span 8.12%–9.59% (1.47pp), described as **tight** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 reads late-cycle with stagflationary risk at only medium confidence (0.50). Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. For EAFE the regime-adjusted candidate is the lowest at 8.12%. That reflects weaker forward excess returns after the 133 past late-cycle months: +3.65% against +4.45% unconditional. I raised it from its 21% blend weight to 25%. A flat-growth, above-trend-inflation backdrop hurts a cyclical, financials- and industrials-heavy index exposed to European energy costs. The regime_fit signal (+0.05) is near neutral, and the regime label is only half-confident. So the tilt is modest rather than a full switch to the regime method.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 9.12% | 13.47% | 0.44 | 0.62 | -7.8% | -7.8% | 67% |
| 3y (36m) | 15.07% | 11.23% | 0.93 | 1.43 | -8.4% | -7.8% | 69% |
| 5y (60m) | 8.88% | 15.44% | 0.38 | 0.57 | -27.2% | -9.2% | 62% |
| 10y (120m) | 9.03% | 14.95% | 0.49 | 0.73 | -27.6% | -14.1% | 64% |
| since_1990 (443m) | 5.74% | 15.98% | 0.26 | 0.37 | -57.4% | -20.8% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.87 | cash | +0.00 |
| us_large_cap | +0.83 | long_treasuries | +0.23 |
| intl_corporates | +0.82 | short_treasuries | +0.24 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The two valuation candidates are the highest: implied_erp_cape at 9.59% on a 5.83% trailing earnings yield, and inverse_gordon at 9.13% on a 3.26% dividend yield. Per key consideration 4, EAFE will always screen cheap against the US. Much of that gap is structural: less technology, more financials, industrials and staples, and a governance discount. It is not a mean-reverting sentiment gap, so I did not apply the late-cycle valuation tilt here. I trimmed both valuation methods to 15% each, below the CAPE method's 18% in the blend. The Gordon yield is dividends only, with no buybacks, because there is no WRDS international payout data. That understates income somewhat as Japanese buybacks rise under governance reform. It also applies US SPF growth and inflation to a Europe/Japan index, which is roughly offsetting. Neither build-up is anchored to local Bund, JGB or Gilt yields as consideration 5 intends; both are nominal earnings and payout build-ups, so I treat them as a cross-check rather than the anchor.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1244 | +0.179 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0211 | -0.248 | price against its 10-month moving average |
| mean_reversion | +0.4429 | -0.511 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1244 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Composite +0.05 is essentially neutral, and the technicals offset each other. Relative momentum is strong (+0.56) after EAFE's 15.1% annualised 3-year run, and 12-1 momentum is mildly positive (+0.18). Mean reversion (-0.51) flags that stretched run, and price sits below its 10-month average (trend -0.25). Macro alignments are all within ±0.04. Nothing in the signals argues for moving away from the centre of a tight 1.47pp range, so I hedge to the middle rather than chase momentum toward the valuation methods.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0011 | +0.048 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0630 | -0.005 | correlation with the growth score (-0.06) times its level today (+0.07) |
| inflation_alignment | +0.1115 | -0.037 | correlation with the inflation score (+0.11) times its level today (-0.33) |
| monetary_policy_alignment | +0.0364 | -0.010 | correlation with the monetary_policy score (+0.04) times its level today (-0.29) |
| financial_conditions_alignment | +0.3307 | +0.024 | correlation with the financial_conditions score (+0.33) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (15.97%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.36% | 0.50 | 25% | +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 8.12% | 0.40 | 25% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.65% a year (all months +4.45%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 8.19% | 0.40 | 20% | Equilibrium excess return +3.97% at a 4.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 9.13% | 0.29 | 15% | 3.26% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (EFA distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 9.59% | 0.35 | 15% | 5.83% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.61% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 15%. Final estimate 8.57%, inside the hard [8.12, 9.59] range Exhibit 4 requires.

> Dispersion is tight (8.12-9.59%), so the choice moves the estimate only marginally. I set custom weights: historical 25%, regime-adjusted 25%, BL equilibrium 20%, Gordon 15%, CAPE yield 15%. The result is 8.57%, a -0.04pp markdown from the 8.61% auto-blend. That is consistent with the paper's small (-0.3pp) EAFE markdown, though smaller because our range is already tight. The shift moves weight from the valuation methods, which structurally flatter EAFE, toward the late-cycle regime method. Japan (~1/5) and Europe (~60%) are aggregated, with governance reform supporting Japan and energy costs weighing on Europe; I see no reason to tilt materially either way. Currency: the estimate assumes no explicit dollar contribution (zero expected FX return). The historical and regime candidates embed realised USD moves since 1990, and the dollar's (--) sensitivity enters through the 15.97% volatility, not the mean. Estimate quality is medium: two inputs are proxies (ETF yields and US SPF growth), and survey consensus is unavailable. Governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.12% | the most pessimistic available candidate is `regime_adjusted` at 8.12%, -0.45pp against the judged estimate. After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.65% a year (all months +4.45%); credibility weight 0.69, plus 4.22% T-bill. |
| **base** | 8.57% | The judge's estimate, 8.57%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.59% | the most optimistic available candidate is `implied_erp_cape` at 9.59%, +1.02pp against the judged estimate. 5.83% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Unhedged, so currency is part of the asset.** The USD share class means the dollar is a first-order driver of both return and volatility. A large part of any historical outperformance or underperformance against the US is currency, not equity. State whether your estimate assumes a currency contribution and of what sign.
2. **Japan and Europe are the index.** Europe is roughly 60% and Japan roughly a fifth, so this is a bet on two quite different cycles aggregated into one number, with Japanese corporate governance reform and European energy costs pulling in different directions.
3. **A structurally different sector mix.** Much less technology and much more financials, industrials and staples than the S&P 500. That alone explains a large part of the persistent valuation discount, so the discount is not automatically an opportunity.
4. **It will always look cheap on CAPE.** EAFE has traded below the US on CAPE for most of the past two decades. A valuation-tilted method will therefore always favour it. The judgement you have to make is how much of the gap is sector mix and governance (structural, not closing) versus sentiment (mean-reverting). The paper's judge marked it down only -0.3%.
5. **The CMA uses local long yields.** `IRLTLT01DEM156N`, `IRLTLT01JPM156N` and `IRLTLT01GBM156N` stand in for the local risk-free rates, so a build-up method here is anchored to Bund, JGB and Gilt yields rather than to Treasuries.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp_fund:RINSX` (active_fund): 1983-02-28 to 2001-08-31, 223 months
- `EFA` (etf): 2001-09-30 to 2026-11-30, 303 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
