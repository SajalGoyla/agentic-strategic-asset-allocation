# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.16%** over 3 years, nominal, against expected volatility of 16.00%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 15%, `implied_erp_cape` 10%). The 6 available candidates span 7.67%–8.94% (1.28pp), described as **tight** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, with low confidence (0.35), sticky inflation and a 20-30% recession probability. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. Here the two point in opposite directions, so I split the difference. regime_adjusted (7.67) is the lowest candidate, because the three years after past EAFE expansion months returned less than the unconditional average. I raise it to an equal share with historical_erp and BL rather than its confidence-weighted 21%, because a late-cycle boundary is where forward returns from expansion months have historically disappointed. I do not give it more, because regime confidence is only 0.35 and the 155-month sample is thin. EAFE's sensitivities (growth +, rates -, inflation -, dollar --) mean sticky inflation and tight policy are mild headwinds. The measured dimension alignments are near zero, so no further adjustment is warranted.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 15.08% | 12.75% | 0.88 | 1.26 | -7.8% | -7.8% | 83% |
| 3y (36m) | 18.31% | 11.89% | 1.11 | 1.82 | -8.4% | -7.8% | 72% |
| 5y (60m) | 9.29% | 15.56% | 0.41 | 0.62 | -27.5% | -9.2% | 63% |
| 10y (120m) | 8.96% | 14.95% | 0.49 | 0.73 | -27.6% | -14.1% | 64% |
| since_1990 (441m) | 5.86% | 16.00% | 0.27 | 0.38 | -57.4% | -20.8% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.86 | cash | +0.02 |
| us_large_cap | +0.83 | long_treasuries | +0.25 |
| intl_corporates | +0.82 | short_treasuries | +0.25 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EAFE screens cheap. The EFA trailing earnings yield of 5.37% drives implied_erp_cape to the top of the range (8.94). Key consideration 4 applies directly: EAFE has traded below the US on CAPE for most of two decades, and much of that gap is structural rather than mean-reverting. The structural part is the sector mix (fewer tech names, more financials, industrials and staples), the governance discount and Europe's energy-cost burden. Japan's governance reform is the one plausibly closing part. I therefore cut implied_erp_cape from its 18% auto-blend weight to 10%. inverse_gordon (8.48) is weaker than its headline suggests, for three reasons. First, it counts dividends only, because Compustat Global has no buyback data; Japanese buybacks are rising, so this understates the yield. Second, it applies US SPF growth (2.1% real) to an economy bloc growing more slowly, which overstates growth. Third, it assumes zero valuation drift. The first two partly offset, so I keep it at roughly its 15% weight. Key consideration 5 is relevant but not acted on: no candidate here is actually anchored to Bund, JGB or Gilt yields. All five use the 4.03% US T-bill as the base. Because the return is measured in USD unhedged, that is the consistent base. Using lower local yields would only matter if I modelled the hedging carry, which I do not.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1821 | +0.331 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0240 | -0.007 | price against its 10-month moving average |
| mean_reversion | +0.5299 | -0.642 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1821 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly positive (+0.14), but the parts conflict. Relative momentum (+0.56) and 12-1 momentum (+0.33) are bullish after a strong run: 18.3% a year over three years and 15.1% over one. Mean reversion (-0.64) flags that run as stretched. A meaningful share of that run reflects dollar weakness rather than local equity returns, and the dollar is EAFE's strongest exposure. Over a 3-year horizon, momentum fades while reversion pressure persists. Neither argues for moving outside the tight 7.7-8.9% band. Together they support a central estimate slightly below the auto-blend, not a higher one. The macro alignment signals (financial conditions +0.12, others near zero) add no directional information.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0038 | +0.162 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0566 | -0.003 | correlation with the growth score (-0.06) times its level today (+0.05) |
| inflation_alignment | +0.1031 | -0.028 | correlation with the inflation score (+0.10) times its level today (-0.27) |
| monetary_policy_alignment | +0.0324 | -0.007 | correlation with the monetary_policy score (+0.03) times its level today (-0.22) |
| financial_conditions_alignment | +0.3352 | +0.118 | correlation with the financial_conditions score (+0.34) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.00%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.29% | 0.50 | 25% | +4.26% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 7.67% | 0.40 | 25% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.41%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 8.02% | 0.40 | 25% | Equilibrium excess return +3.99% at a 4.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | 8.48% | 0.29 | 15% | 2.80% dividends +0.00% net buybacks + 2.1% real growth + 2.3% inflation +0.00% valuation change + 1.28% variance add-back (dividends from WRDS 2026-09; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.94% | 0.35 | 10% | 5.37% real earnings yield (EFA trailing earnings yield) + 2.3% expected inflation + 1.28% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.25% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 15%, `implied_erp_cape` 10%. Final estimate 8.16%, inside the hard [7.67, 8.94] range Exhibit 4 requires.

> Dispersion is tight at 1.28pp, so the choice of method matters little and large departures from the auto-blend (8.25%) are unjustified. I use a custom blend: historical_erp 25%, regime_adjusted 25%, BL equilibrium 25%, inverse_gordon 15% and implied_erp_cape 10%. The result is 8.16%, a -0.09pp markdown against the auto-blend, comparable in spirit to the paper's modest -0.3% markdown for this asset. The markdown comes from down-weighting the CAPE/earnings-yield method, since EAFE's persistent valuation discount is largely structural (key considerations 3-4). It also reflects a modest late-cycle tilt toward regime_adjusted. On currency (key consideration 1), the estimate assumes no forecast currency contribution. The historical candidates embed past USD moves, which averaged roughly neutral to a slight drag over 1990-2026, and no method forecasts the dollar. Unhedged dollar risk is carried in the 16% volatility, not in the mean. Europe (~60%) and Japan (~20%) face different cycles (key consideration 2). Japan's governance reform supports payout growth, and European energy costs weigh on margins; I treat these as offsetting at the aggregate level. The implied excess return of about 4.1pp over T-bills at 16% volatility gives a Sharpe near 0.26, plausible against the long-run 0.27. Confidence is medium: the candidates agree, but they share a US T-bill anchor, the regime call is low-confidence, and the dollar is unforecast. Governing policy is config/ips.yaml, reported here as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.67% | the most pessimistic available candidate is `regime_adjusted` at 7.67%, -0.49pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.41%); credibility weight 0.72, plus 4.03% T-bill. |
| **base** | 8.16% | The judge's estimate, 8.16%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.94% | the most optimistic available candidate is `implied_erp_cape` at 8.94%, +0.78pp against the judged estimate. 5.37% real earnings yield (EFA trailing earnings yield) + 2.3% expected inflation + 1.28% variance add-back. |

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
- `EFA` (etf): 2001-09-30 to 2026-09-30, 301 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
