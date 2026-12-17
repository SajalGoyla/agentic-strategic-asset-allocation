# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.14%** over 3 years, nominal, against expected volatility of 18.96%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 20%, `regime_adjusted` 10%, `bl_equilibrium` 30%, `inverse_gordon` 40%). The 6 available candidates span 7.74%–12.31% (4.56pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive real rates, but only at low confidence (0.40) and with a 25-40% recession probability. For REITs that leans away from backward-looking premia and toward income-based and equilibrium anchors. Late cycle with restrictive real rates is the worst mix for a levered, rate-sensitive real-asset equity: refinancing costs rise and cap rates face upward pressure. The regime_adjusted candidate also has an input mismatch. It conditions on months labelled 'expansion' (155 months, and regime_fit uses 161), not on the late-cycle label stage 1 assigns. So it answers a different question from the one the regime view poses, and I cut its weight from 21% in the auto-blend to 10%. Because regime confidence is low, I did not go further and anchor on a recession or bear outcome.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 8.11% | 15.78% | 0.33 | 0.52 | -8.6% | -6.3% | 58% |
| 3y (36m) | 9.41% | 15.21% | 0.38 | 0.57 | -9.1% | -8.4% | 67% |
| 5y (60m) | 1.61% | 19.03% | -0.03 | -0.04 | -32.8% | -12.9% | 57% |
| 10y (120m) | 5.83% | 17.63% | 0.27 | 0.38 | -32.8% | -19.4% | 62% |
| since_1990 (443m) | 9.39% | 18.51% | 0.43 | 0.63 | -68.3% | -31.7% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.83 | cash | -0.04 |
| us_small_cap | +0.77 | gold | +0.18 |
| us_large_cap | +0.77 | short_treasuries | +0.25 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 2 rules out GAAP earnings for REITs: depreciation on long-lived property makes P/E meaningless. implied_erp_cape is built on VNQ's trailing GAAP earnings yield, and its own rationale admits this understates. I gave it zero weight, which leaves the lower bound intact but stops it from dragging the estimate. Inverse Gordon is the closest to the prescribed lens of dividend yield plus NOI growth, so it carries the largest weight (40%). It uses a 3.5% dividend yield and a -2.12% net-buyback term. That term reflects real, structural equity issuance: the REIT distribution requirement leaves little retained cash, so growth is funded externally. That dilution belongs in a per-holder return when paired with aggregate growth, so I did not add it back. I also did not subtract it again; I just took the candidate as computed. Its zero valuation-change term is appropriate, because there is no long cap-rate history to anchor a reversion. I cannot quote the current cap-rate spread over the real 10-year (DFII10) from the inputs provided. With real rates described as restrictive, though, that spread is unlikely to be generous, and I see no case for a valuation tailwind above the income build. The 5-year return of 1.6% after a 32.8% drawdown shows that much of the rate repricing has already happened. That argues against cutting below the Gordon and equilibrium figures, not for returning to the 12.3% long-run premium.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0767 | +0.000 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0196 | -0.051 | price against its 10-month moving average |
| mean_reversion | +0.3047 | -0.060 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0767 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is close to neutral at +0.06. The macro alignment signals are all within ±0.02 because REITs' measured correlation with each dimension score is small. That fits key consideration 1: on our matrix the asset trades more like a 0.65-correlated equity than a pure rate instrument. Relative momentum (+0.33) is the only material positive, and it is cross-sectional rank rather than absolute strength: 12-1 momentum is flat, trend is slightly negative and mean reversion is slightly negative. Nothing here supports moving toward the historical end of the range, and nothing supports going below the income-based candidates. The signals mildly confirm a mid-range estimate a little under the auto-blend.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0030 | +0.108 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.0886 | +0.006 | correlation with the growth score (+0.09) times its level today (+0.07) |
| inflation_alignment | +0.0544 | -0.009 | correlation with the inflation score (+0.05) times its level today (-0.17) |
| monetary_policy_alignment | +0.0579 | -0.018 | correlation with the monetary_policy score (+0.06) times its level today (-0.32) |
| financial_conditions_alignment | +0.3130 | -0.007 | correlation with the financial_conditions score (+0.31) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.96%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.31% | 0.50 | 20% | +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 11.65% | 0.40 | 10% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.02% a year (all months +8.28%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.00% | 0.40 | 30% | Equilibrium excess return +3.72% at a 4.4% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 7.77% | 0.42 | 40% | 3.50% dividends -2.12% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2025-12, rolled forward by VNQ's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 7.74% | 0.21 | — | 3.46% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 9.79% | 0.41 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 20%, `regime_adjusted` 10%, `bl_equilibrium` 30%, `inverse_gordon` 40%. Final estimate 9.14%, inside the hard [7.74, 12.31] range Exhibit 4 requires.

> Final REITs CMA: 9.14% arithmetic nominal, within the [7.74, 12.31] candidate range, a 0.65pp mark-down from the 9.79% auto-blend. Our previous judge marked REITs down 0.68%; the paper marked them down 0.2%. Weights: inverse_gordon 40% (closest to the dividend-plus-NOI-growth lens), bl_equilibrium 30% (a risk-based anchor independent of return history), historical_erp 20% and regime_adjusted 10%. Three things drive the departures from the confidence-weighted blend. First, implied_erp_cape gets zero weight because GAAP earnings net of depreciation are structurally inapplicable to REITs (key consideration 2). Second, regime_adjusted is cut because it conditions on 'expansion' while stage 1 says late-cycle. Third, historical_erp keeps only 20%. Its +8.03% excess return comes from a 1990-2026 sample with a secular fall in real yields, and from a property mix of office and regional retail that no longer describes today's index, which is weighted toward industrial, data centres and towers (key consideration 4). I keep some historical weight because the 18.96% volatility and the 0.65 equity correlation do justify a genuine equity premium over T-bills (key consideration 1). Public-to-private NAV gaps (key consideration 5) are acknowledged but cannot be sourced here, so I take no discount view. Confidence is medium: dispersion is moderate, the regime call is low-confidence, and every remaining candidate is an imperfect proxy for the cap-rate-versus-real-yield valuation this asset calls for. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.74% | the most pessimistic available candidate is `implied_erp_cape` at 7.74%, -1.40pp against the judged estimate. 3.46% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| **base** | 9.14% | The judge's estimate, 9.14%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.31% | the most optimistic available candidate is `historical_erp` at 12.31%, +3.17pp against the judged estimate. +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **A levered real-asset equity, not a bond substitute.** Correlation of 0.65 with US large cap on our matrix. REITs are equities whose underlying assets happen to be buildings, and balance-sheet leverage amplifies both the rate sensitivity and the equity beta.
2. **Use FFO or AFFO, not GAAP earnings.** Depreciation on long-lived property makes reported earnings and therefore P/E and CAPE close to meaningless for this sector. Dividend yield plus net-operating-income growth is the right build, and the payout is constrained by the REIT distribution requirement.
3. **Cap rates trade against real yields,** which is why `DFII10` is in this asset's `cma_series`. The valuation question is the spread between property cap rates and the real 10-year yield, not the nominal level of rates.
4. **The property mix has changed fundamentally.** Weight has moved away from office and regional retail toward industrial, data centres and communication towers, so sector betas and yields estimated on the long history describe a different asset class from today's index. The paper's judge marked REITs down only -0.2%; ours marked them -0.68%.
5. **Public and private valuations diverge for long stretches.** Listed REITs reprice daily and can trade at a sustained discount or premium to appraised NAV. A discount is information about the forward return, and it is also a reason the listed series is more volatile than the underlying property.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2026-11-30, 266 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
