# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.78%** over 3 years, nominal, against expected volatility of 18.99%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 10%, `regime_adjusted` 30%, `bl_equilibrium` 30%, `inverse_gordon` 30%). The 6 available candidates span 3.90%–9.83% (5.93pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The macro view is late-cycle at medium confidence (0.50), with an inflation squeeze and policy tightening ahead. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods and away from long-run history. For REITs this matters more than for most equities. They are levered real-asset equities with the strongest negative rate sensitivity in the universe. Over a 3-year horizon that begins as the Fed starts lifting rates from zero, real-yield repricing is the dominant risk. The regime_adjusted candidate (7.79%) already captures weaker forward returns after past late-cycle months: +6.43% excess against +9.31% unconditional, at a credibility weight of 0.59. It gets a full 30% weight. historical_erp (9.83%) is cut to 10%. Its 384-month sample since 1990 coincides with a secular fall in real and nominal yields that expanded REIT multiples, a tailwind that cannot repeat from a starting real 10-year yield near -0.7%. Black-Litterman (3.90%) is raised to 30% as the risk-based anchor. It ignores return history entirely, which is valuable when the historical record is flattered by falling rates.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 40.54% | 15.08% | 2.35 | 5.85 | -5.7% | -5.7% | 83% |
| 3y (36m) | 20.00% | 18.92% | 1.02 | 1.52 | -25.1% | -19.4% | 78% |
| 5y (60m) | 11.24% | 16.57% | 0.66 | 0.96 | -25.1% | -19.4% | 67% |
| 10y (120m) | 11.51% | 15.51% | 0.75 | 1.15 | -25.1% | -19.4% | 63% |
| since_1990 (384m) | 10.96% | 18.47% | 0.52 | 0.76 | -68.3% | -31.7% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.66 | cash | -0.17 |
| us_large_cap | +0.64 | short_treasuries | -0.07 |
| hy_corporates | +0.62 | intermediate_treasuries | +0.16 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Through this asset's lens (dividend yield plus NOI growth; cap rates against DFII10), valuations are stretched. The 2.38% dividend yield is near the low end of REIT history after a +40.5% trailing-year return. Listed REITs appear to be trading at or above appraised NAV. Cap rates look compressed against a deeply negative real 10-year yield, and that cushion erodes if real yields normalise. The inverse_gordon build is the right structural method here (key consideration 2). Its net payout nets out the -1.36% net issuance REITs depend on because of the distribution requirement, so I do not subtract dilution again. However, it assumes zero valuation drift, which is generous at these yield levels, so I hold it at 30% rather than leaning on it more. implied_erp_cape gets zero weight. Its 0.57% earnings yield comes from GAAP earnings net of depreciation on long-lived property, which consideration 2 says makes P/E and CAPE close to meaningless for REITs; its own rationale concedes it understates. Excluding it does not move the blend much, but keeping it would put weight on a structurally wrong input. The changed property mix (consideration 4: toward industrial, data centres and towers, away from office and malls) supports somewhat higher NOI growth than the long history implies. That is part of why I do not push all the way to the equilibrium figure.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2586 | +0.362 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.1321 | +0.396 | price against its 10-month moving average |
| mean_reversion | +0.6069 | -0.402 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2586 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are mildly bullish overall (composite +0.23), and the bullish part is almost entirely short-horizon technicals: relative momentum +0.89, trend +0.40 and 12-1 momentum +0.36. Momentum persistence is a 6-12 month effect and says little about a 3-year arithmetic mean. The 36-month mean-reversion signal (-0.40) is the more relevant one at this horizon, and it points down after a 20% annualised 3-year run. The macro alignment signals are all near zero (|score| ≤ 0.02), so the measured dimension exposure gives no directional tilt. I therefore hedge against the technical optimism rather than following it: the final estimate sits 0.38pp below the auto-blend, not above it. No fund-flow or positioning view is claimed, since that is not sourced in this pipeline.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0005 | +0.018 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | +0.1064 | -0.001 | correlation with the growth score (+0.11) times its level today (-0.01) |
| inflation_alignment | -0.0823 | +0.016 | correlation with the inflation score (-0.08) times its level today (-0.19) |
| monetary_policy_alignment | +0.0340 | +0.001 | correlation with the monetary_policy score (+0.03) times its level today (+0.02) |
| financial_conditions_alignment | +0.2144 | +0.016 | correlation with the financial_conditions score (+0.21) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.99%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.83% | 0.50 | 10% | +9.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 7.79% | 0.40 | 30% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.43% a year (all months +9.31%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 3.90% | 0.40 | 30% | Equilibrium excess return +3.71% at a 4.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 7.63% | 0.42 | 30% | 2.38% dividends -1.36% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 4.92% | 0.21 | — | 0.57% real earnings yield (aggregate earnings yield from WRDS 2021-12; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 7.16% | 0.41 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 10%, `regime_adjusted` 30%, `bl_equilibrium` 30%, `inverse_gordon` 30%. Final estimate 6.78%, inside the hard [3.90, 9.83] range Exhibit 4 requires.

> Custom blend: historical_erp 10%, regime_adjusted 30%, bl_equilibrium 30%, inverse_gordon 30%, implied_erp_cape 0%. This gives 6.78%, inside the [3.90, 9.83] candidate range and 0.38pp below the 7.16% auto-blend. This is a modest, deliberate mark-down, comparable to our earlier -0.68% REIT judgment noted in consideration 4. Three changes drive it. First, the CAPE/earnings-yield method is removed because GAAP earnings are structurally inapplicable to REITs. Second, the historical premium is down-weighted because it was earned during a 30-year fall in real yields. Third, weight shifts toward the regime-adjusted and equilibrium anchors because the late-cycle, tightening regime threatens this most rate-sensitive asset (consideration 1: a levered equity, 0.65 correlation with US large cap, not a bond substitute). The Gordon build is kept as the fundamental anchor (dividend plus net issuance plus nominal growth), without adding a valuation-drift penalty the method did not compute. At 18.99% volatility, 6.78% implies an excess return of about 6.6% and a Sharpe ratio near 0.35, below the since-1990 0.52. That is consistent with stretched starting valuations. Confidence is medium: dispersion is moderate (5.93pp) and the regime call itself is only medium confidence. Governing policy is config/ips.yaml, which the header records as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.90% | the most pessimistic available candidate is `bl_equilibrium` at 3.90%, -2.88pp against the judged estimate. Equilibrium excess return +3.71% at a 4.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 6.78% | The judge's estimate, 6.78%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.83% | the most optimistic available candidate is `historical_erp` at 9.83%, +3.05pp against the judged estimate. +9.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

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
- `VNQ` (etf): 2004-10-31 to 2021-12-31, 207 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
