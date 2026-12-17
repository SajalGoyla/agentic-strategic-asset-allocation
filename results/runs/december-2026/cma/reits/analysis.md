# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.10%** over 3 years, nominal, against expected volatility of 18.96%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 40%). The 6 available candidates span 7.74%–12.31% (4.56pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy (monetary_policy -0.32), stagflation risk and a 25-35% recession probability, at only medium confidence (0.40). Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. For REITs, restrictive policy matters more than for most equities: leverage plus long-duration property cash flows make the Rates (--) exposure the dominant macro risk. A recession would add equity-beta drawdown risk, given the 0.65 correlation with US large cap. The regime_adjusted candidate (11.65%) conditions on past 'expansion' months, not on today's late-cycle label, so it does not capture the regime stage 1 actually identified. I therefore give it only 15%, despite the Exhibit 4 tilt. I put the valuation-based inverse_gordon at 40% and the equilibrium anchor at 30%.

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

> Per key consideration 2, GAAP earnings are depressed by depreciation on long-lived property, which makes P/E- and CAPE-style measures uninformative for REITs. I set implied_erp_cape (7.74%, built on VNQ's GAAP earnings yield) to zero weight; its own rationale admits it understates. It still sets the floor of the allowed range. The right build is dividend yield plus NOI growth, which inverse_gordon approximates. It combines a 3.50% dividend yield with nominal growth of about 4.6% and the variance add-back. It then subtracts 2.12% for net issuance. That deduction is real per-share dilution: the distribution requirement forces REITs to fund growth with external equity. The deduction is therefore kept, not netted away, making 7.77% a conservative but coherent per-share figure. On the cap-rate lens (consideration 3), real 10-year yields remain well above the near-zero or negative levels of much of the 2010s. The cap-rate spread over DFII10 is thinner than history, which argues against extrapolating the 1990-2026 premium. That premium was earned during a secular fall in real yields and on a property mix (office, regional malls) the index no longer resembles (consideration 4). For both reasons historical_erp gets only 15%. No NAV discount or premium data is available in the candidates, so I take no view on the public-private gap (consideration 5).

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0767 | +0.000 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0196 | -0.051 | price against its 10-month moving average |
| mean_reversion | +0.3047 | -0.060 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0767 | +0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is roughly neutral (+0.06). Each macro alignment signal sits within ±0.02, so the macro dimensions give no directional push. Trend and mean reversion are mildly negative (-0.05, -0.06), and 12-1 momentum is flat. The only notable positive is relative momentum (+0.33), meaning REITs have outperformed peers recently without being stretched on their own history. The 3-year realised return of 9.41% sits close to my estimate. The signals do not justify leaning toward the top of the range, which the historical and regime methods occupy. They also do not justify the floor, so I hedge toward the middle of the range, slightly below the auto-blend.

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
| `historical_erp` | 12.31% | 0.50 | 15% | +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 11.65% | 0.40 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.02% a year (all months +8.28%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.00% | 0.40 | 30% | Equilibrium excess return +3.72% at a 4.4% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 7.77% | 0.42 | 40% | 3.50% dividends -2.12% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2025-12, rolled forward by VNQ's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 7.74% | 0.21 | — | 3.46% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 9.79% | 0.41 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 40%. Final estimate 9.10%, inside the hard [7.74, 12.31] range Exhibit 4 requires.

> The final estimate is 9.10%. It is a custom blend: inverse_gordon 40%, bl_equilibrium 30%, historical_erp 15%, regime_adjusted 15%, and implied_erp_cape excluded. The estimate sits 0.69pp below the 9.79% auto-blend, in line with this pipeline's earlier REIT markdown of -0.68%. That markdown is driven by excluding the CAPE method and by down-weighting the backward-looking methods. The CAPE method is structurally inapplicable because GAAP earnings understate REIT cash earnings (key consideration 2); excluding it, which on its own would lift the blend, is offset by down-weighting historical_erp and regime_adjusted. Those two methods embed a falling-real-yield era, a superseded property mix, and an 'expansion' conditioning that does not match today's late-cycle call. The dividend-plus-growth build carries the most weight because it is the asset's primary valuation lens. The BL equilibrium, 8.00% at a 4.4% market weight, provides a CAPM anchor consistent with REITs' equity beta (consideration 1). The implied excess return of about 4.8pp over the 4.28% T-bill, at 18.96% volatility, gives a Sharpe near 0.25, plausible for a levered real-asset equity in a restrictive-rate regime. Confidence is medium: dispersion is moderate at 4.6pp, the regime call itself is medium confidence, and no flow or positioning data was sourced. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.74% | the most pessimistic available candidate is `implied_erp_cape` at 7.74%, -1.36pp against the judged estimate. 3.46% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| **base** | 9.10% | The judge's estimate, 9.10%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.31% | the most optimistic available candidate is `historical_erp` at 12.31%, +3.21pp against the judged estimate. +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
