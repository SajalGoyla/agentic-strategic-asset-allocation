# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.76%** over 3 years, nominal, against expected volatility of 18.96%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 40%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `historical_erp` 10%). The 6 available candidates span 7.67%–12.25% (4.57pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late cycle with stagflationary risk, at medium confidence (0.50): flat growth, above-trend inflation and restrictive real rates. REITs are rate-sensitive (--) and leveraged, so restrictive real rates press on cap-rate valuations and raise refinancing costs. That outweighs the partial inflation pass-through through rents. Exhibit 4 says late cycle should tilt toward the valuation and regime-adjusted methods. I give the income-based Gordon build the largest weight (40%) and the regime-adjusted candidate 25%. In past late-cycle months, forward 3-year excess returns averaged +4.91% against +8.28% unconditionally, which supports a below-history estimate. With recession probability at 20-30%, a further 25% sits on the equilibrium anchor, which takes no view on the long-run REIT premium.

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

> Following key consideration 2, the valuation lens is the dividend yield plus NOI growth, not GAAP earnings. I therefore give implied_erp_cape zero weight. Its 3.38% earnings yield is net of depreciation on long-lived property, so it understates REIT cash earnings, and the candidate itself flags this. The Gordon build is the right structure: a 3.63% VNQ distribution yield, 2.1% real growth and 2.5% inflation as an NOI-growth proxy, and a 1.8% variance add-back. Two cautions apply. First, it counts net buybacks as zero, but REITs are habitual equity issuers because the distribution requirement leaves little retained cash, so net payout is probably a little below the dividend yield. Second, it assumes no valuation drift. Key consideration 3 frames valuation as the spread between cap rates and the real 10-year yield (DFII10). The DFII10 level and current cap rates are not in the inputs I was given, so I cannot quantify that spread. I treat restrictive real rates as a headwind that argues against any positive drift, and I trim the Gordon weight to 40% rather than relying on it alone. I also have no NAV discount or premium data (key consideration 5), so I take no view on public-private convergence.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0767 | +0.000 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0196 | -0.051 | price against its 10-month moving average |
| mean_reversion | +0.3047 | -0.060 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0767 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is essentially neutral (+0.02). The macro alignment signals are all near zero because REITs correlate only weakly with the dimension scores. Regime_fit is mildly negative (-0.06), consistent with the regime-adjusted candidate's below-average late-cycle premium. Trend (-0.05) and mean reversion (-0.06) are slightly negative. Relative momentum (+0.33) is the only notable positive, and it reflects ranking against the other 17 assets rather than absolute strength. Signals give no reason to move outside the centre of the range; if anything they confirm a modest markdown from history rather than any upside tilt.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0015 | -0.056 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.0898 | +0.007 | correlation with the growth score (+0.09) times its level today (+0.07) |
| inflation_alignment | +0.0513 | -0.017 | correlation with the inflation score (+0.05) times its level today (-0.33) |
| monetary_policy_alignment | +0.0573 | -0.016 | correlation with the monetary_policy score (+0.06) times its level today (-0.29) |
| financial_conditions_alignment | +0.3160 | +0.023 | correlation with the financial_conditions score (+0.32) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.96%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.25% | 0.50 | 10% | +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 10.18% | 0.40 | 25% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +4.91% a year (all months +8.28%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 7.94% | 0.40 | 25% | Equilibrium excess return +3.72% at a 4.3% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 10.02% | 0.29 | 40% | 3.63% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (VNQ distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 7.67% | 0.21 | — | 3.38% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 9.94% | 0.39 | — | Confidence-weighted average of 5 methods: historical_erp 28%, regime_adjusted 22%, bl_equilibrium 22%, inverse_gordon 16%, implied_erp_cape 12%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 40%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `historical_erp` 10%. Final estimate 9.76%, inside the hard [7.67, 12.25] range Exhibit 4 requires.

> Final estimate: 9.76%, inside the 7.67-12.25% range and 0.18pp below the 9.94% auto-blend. The weights are inverse_gordon 40%, regime_adjusted 25%, bl_equilibrium 25%, historical_erp 10% and implied_erp_cape 0%.

- implied_erp_cape gets no weight because it is structurally inapplicable: GAAP earnings net of depreciation (key consideration 2).
- historical_erp (12.25%) is cut to 10% for three reasons. Its 1990-2026 sample spans a secular fall in real yields that inflated REIT returns. Key consideration 4 notes the property mix has shifted from office and regional retail toward industrial, data centres and towers, so the long history describes a different asset. Restrictive real rates today make repeating an 8% excess return unlikely. The 5- and 10-year realised returns (1.6% and 5.8%) underline how far recent outcomes have fallen short of that premium.
- The Gordon income build is the anchor, tempered for likely net equity issuance.
- Black-Litterman adds a CAPM equilibrium check, consistent with treating REITs as a levered equity (0.65 correlation with US large cap) rather than a bond substitute (key consideration 1). Its ETF-AUM weights are a proxy, so it is not weighted more heavily.

The markdown is deliberately small. Dispersion is only moderate, and the blend already discounts history; key consideration 4 notes our earlier judge marked REITs down 0.68%, and I see no specific input here that justifies more. At 18.96% volatility the implied Sharpe ratio is about 0.29, plausible for a levered real-asset equity. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.67% | the most pessimistic available candidate is `implied_erp_cape` at 7.67%, -2.09pp against the judged estimate. 3.38% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| **base** | 9.76% | The judge's estimate, 9.76%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.25% | the most optimistic available candidate is `historical_erp` at 12.25%, +2.49pp against the judged estimate. +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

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
- **The governing IPS (v0.2) is ratified.**
