# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 4.90%** over 3 years, nominal, against expected volatility of 16.08%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 10%, `implied_erp_cape` 20%). The 6 available candidates span 3.05%–8.63% (5.58pp), described as **moderate** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 classifies January 2022 as late-cycle, with an inflation squeeze and imminent policy tightening, at only medium confidence (0.50). Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. I raised regime_adjusted from its 21% blend weight to 25%. Its 88 late-cycle months show EAFE excess returns of about 2.1% a year over the following three years, well below the 4.0% unconditional figure. That fits this asset's exposures: it is hurt by rising rates and by a strengthening dollar, and a Fed-led tightening cycle typically delivers both. The regime figure is already shrunk by a 0.59 credibility weight, and regime confidence is middling, so I did not let it dominate. Europe (~60%) and Japan (~20%) sit at different cycle points. The ECB and BoJ were still behind the Fed, which supports local equity multiples but widens the rate gap that drives the dollar.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 11.45% | 9.72% | 1.16 | 1.96 | -4.7% | -4.5% | 67% |
| 3y (36m) | 13.53% | 16.78% | 0.79 | 1.21 | -23.0% | -14.1% | 67% |
| 5y (60m) | 9.54% | 14.64% | 0.62 | 0.92 | -23.0% | -14.1% | 67% |
| 10y (120m) | 7.91% | 13.88% | 0.58 | 0.86 | -23.0% | -14.1% | 63% |
| since_1990 (384m) | 5.38% | 16.07% | 0.25 | 0.35 | -57.4% | -20.8% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.85 | short_treasuries | -0.33 |
| us_value | +0.84 | long_treasuries | -0.31 |
| emerging_markets | +0.82 | intermediate_treasuries | -0.28 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EAFE screens cheap against the US on CAPE. Key consideration 4 warns that it nearly always does, because the sector mix is light on technology and heavy on financials, industrials and staples, and because governance differs. That part of the discount is structural, so I do not treat the valuation methods' signal as a reliable reversion opportunity. inverse_gordon (8.63%) is the outlier, and its inputs overstate EAFE growth. It applies US SPF real growth (2.25%) and US CPI (2.55%) to a Europe/Japan aggregate whose trend real growth and inflation expectations were materially lower. Its 2.54% dividend yield excludes buybacks, which slightly understates income given Japan's rising buybacks, but that does not offset the growth overstatement. I therefore cut it from 15% to 10%. implied_erp_cape (6.83%) uses an aggregate WRDS earnings yield rather than a CAPE with long history, so it carries no reversion term. I kept it near its blend weight (20%) as the cleaner valuation anchor. The local Bund, JGB and Gilt yields that anchor build-up methods here were near or below zero in early 2022. That low discount rate supports multiples, but it also means the earnings-yield gap partly reflects low local rates, not mispricing.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0693 | +0.015 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0229 | -0.026 | price against its 10-month moving average |
| mean_reversion | +0.4248 | -0.427 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0693 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is essentially neutral at +0.03, so it neither confirms nor contradicts a tilt. The macro alignment scores are all close to zero, and regime_fit (+0.08) is mildly positive over the 111 late-cycle months. That partly offsets the bearish forward-looking regime premium. On the technical side, mean reversion (-0.43) flags a stretched 36-month run (13.5% a year over 3 years, against 5.4% since 1990). Relative momentum (+0.33) shows EAFE ranking well against the other 17 classes, and trend and 12-1 momentum are flat. The negative mean-reversion reading supports leaning toward the lower, backward-looking and regime candidates rather than the 8–9% valuation outlier. The neutral composite argues against moving far from the blend, so I hedge with a modest markdown rather than a large one. No fund-flow or positioning view is claimed, since none can be sourced in this pipeline.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0019 | +0.081 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0056 | +0.000 | correlation with the growth score (-0.01) times its level today (-0.01) |
| inflation_alignment | +0.0300 | -0.006 | correlation with the inflation score (+0.03) times its level today (-0.19) |
| monetary_policy_alignment | +0.1014 | +0.002 | correlation with the monetary_policy score (+0.10) times its level today (+0.02) |
| financial_conditions_alignment | +0.3169 | +0.023 | correlation with the financial_conditions score (+0.32) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.08%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.19% | 0.50 | 25% | +4.00% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.05% | 0.40 | 25% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.11% a year (all months +3.96%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 4.29% | 0.40 | 20% | Equilibrium excess return +4.10% at a 5.6% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 8.63% | 0.29 | 10% | 2.54% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.29% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.83% | 0.35 | 20% | 2.98% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.29% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 5.12% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 10%, `implied_erp_cape` 20%. Final estimate 4.90%, inside the hard [3.05, 8.63] range Exhibit 4 requires.

> Final estimate 4.90%, about 0.2pp below the 5.12% auto-blend. That is close to the paper's own -0.3pp markdown for this asset and stays well inside the [3.05, 8.63] range. The weights shift modestly from the confidence-weighted blend. regime_adjusted rises to 25% because late-cycle tightening hurts a rate- and dollar-sensitive asset. inverse_gordon falls to 10% because it imports US growth and inflation into a Europe/Japan index and so overstates nominal growth. historical_erp (25%) and bl_equilibrium (20%) together anchor roughly a 4% excess return. implied_erp_cape stays at 20% as the valuation input, discounted for the structural, non-closing part of EAFE's CAPE gap (consideration 4). The cash-plus methods add only a 0.19% T-bill, which likely understates the cash path over a 3-year tightening horizon; that is one reason I did not go lower toward the regime figure. Currency: the estimate assumes a zero expected USD/local currency contribution. The unhedged EFA share class makes the dollar a first-order risk, with a negative skew in a Fed-first tightening cycle, so the main currency effect shows up in the 16.08% volatility rather than in the mean. Implied Sharpe is about 0.29 on that volatility, plausible against the 0.25 realised since 1990. Confidence is medium: dispersion is moderate (5.58pp), the regime call is only 0.50 confident, and the valuation inputs are proxies (dividends only, US SPF growth). Governing policy is config/ips.yaml, ratified as of this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.05% | the most pessimistic available candidate is `regime_adjusted` at 3.05%, -1.85pp against the judged estimate. After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.11% a year (all months +3.96%); credibility weight 0.59, plus 0.19% T-bill. |
| **base** | 4.90% | The judge's estimate, 4.90%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.63% | the most optimistic available candidate is `inverse_gordon` at 8.63%, +3.73pp against the judged estimate. 2.54% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.29% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0). |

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
- `EFA` (etf): 2001-09-30 to 2021-12-31, 244 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
