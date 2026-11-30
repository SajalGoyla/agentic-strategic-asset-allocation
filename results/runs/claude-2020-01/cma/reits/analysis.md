# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.11%** over 3 years, nominal, against expected volatility of 18.80%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 40%, `regime_adjusted` 30%, `bl_equilibrium` 20%, `historical_erp` 10%). The 6 available candidates span 4.90%–10.69% (5.79pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 call is a mature expansion that 2019 easing extended, at only medium confidence (0.50). The flat curve, the goods-sector soft patch and a 20-30% recession probability keep late-cycle risk live. Exhibit 4 defaults an expansion toward the auto-blend, but these late-cycle features argue for tilting toward the forward-looking build and the regime-conditioned method. I therefore make the dividend-plus-growth build (inverse_gordon) the anchor at 40%. regime_adjusted gets 30%. Its forward-looking construction, using returns over the 3 years after past expansion months, gives +7.20% excess against +9.45% unconditional. That says expansion-era entry points have historically been followed by below-average REIT returns, which is the right correction for a late expansion. REITs are a levered real-asset equity (key consideration 1, correlation 0.65 with US large cap). A downturn would hit them through both equity beta and refinancing, so I keep 20% on the CAPM equilibrium as a ballast against an extended cycle.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 28.91% | 11.82% | 2.05 | 16.38 | -1.3% | -1.3% | 83% |
| 3y (36m) | 8.31% | 12.17% | 0.59 | 0.93 | -11.7% | -8.0% | 61% |
| 5y (60m) | 7.16% | 13.82% | 0.50 | 0.81 | -14.9% | -8.0% | 55% |
| 10y (120m) | 11.95% | 15.31% | 0.78 | 1.33 | -17.4% | -10.8% | 60% |
| since_1990 (360m) | 10.64% | 18.26% | 0.50 | 0.74 | -68.3% | -31.7% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| hy_corporates | +0.66 | cash | -0.07 |
| us_value | +0.62 | long_treasuries | +0.04 |
| us_large_cap | +0.62 | intermediate_treasuries | +0.11 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 2 rules out GAAP-earnings valuation for REITs. Depreciation on long-lived property makes reported earnings, and so P/E, close to meaningless, and the candidate's own rationale concedes its earnings yield understates. I give implied_erp_cape zero weight for that reason, not because of its low 0.21 confidence. The correct lens is dividend yield plus NOI growth, which inverse_gordon approximates: a 3.45% dividend yield, less 1.34pp of net issuance, plus 2.0% real growth and 2.2% inflation. Netting out issuance is appropriate rather than double-counting. REITs must distribute most of their taxable income, so they fund growth by issuing equity, and per-share payout growth is diluted accordingly. The method assumes no valuation drift because the sector lacks a long anchor history. That is defensible, but it leaves a risk on each side. On the downside, the property mix has shifted toward industrial, data centres and towers (key consideration 4), which carry lower yields and higher growth than the office and retail-heavy history. On the upside, cap rates trade against real yields (key consideration 3), and real 10-year yields near historic lows in early 2020 give a wide cap-rate cushion so long as real yields do not back up. I have no NAV discount or premium data, so I take no view on the public-private gap (key consideration 5). historical_erp, at 10.69%, embeds three decades of falling real yields and cap-rate compression that cannot repeat from today's starting point, so it gets only 10%.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2552 | +0.361 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0463 | -0.006 | price against its 10-month moving average |
| mean_reversion | +0.2620 | +0.146 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2552 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is mildly positive (+0.23), but almost all of it is technical. Relative momentum is +0.89 and 12-1 momentum +0.36 after a 28.9% trailing-year return, while trend is flat. The macro alignment signals are all near zero, so the measured data do not confirm a strong rates or growth tilt today. Momentum is a short-horizon effect, while the 1-year rally has already compressed the yield that feeds the 3-year build. I therefore read the signals as consistent with a mid-range estimate but not as grounds to move toward the historical figure. The mean-reversion score of +0.15 offers no strong counter-signal either. I neither lean against the methods nor extend them on the back of the signals.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0017 | +0.060 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0280 | -0.007 | correlation with the growth score (-0.03) times its level today (+0.25) |
| inflation_alignment | +0.0214 | +0.011 | correlation with the inflation score (+0.02) times its level today (+0.52) |
| monetary_policy_alignment | +0.0640 | +0.007 | correlation with the monetary_policy score (+0.06) times its level today (+0.11) |
| financial_conditions_alignment | +0.0993 | +0.024 | correlation with the financial_conditions score (+0.10) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.80%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 10.69% | 0.50 | 10% | +9.15% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.44% | 0.40 | 30% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.20% a year (all months +9.45%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 4.90% | 0.40 | 20% | Equilibrium excess return +3.36% at a 4.9% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 8.06% | 0.42 | 40% | 3.45% dividends -1.34% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.77% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.89% | 0.21 | — | 2.92% real earnings yield (aggregate earnings yield from WRDS 2019-12; REIT earnings are net of depreciation, so this understates) + 2.2% expected inflation + 1.77% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 8.25% | 0.41 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 40%, `regime_adjusted` 30%, `bl_equilibrium` 20%, `historical_erp` 10%. Final estimate 8.11%, inside the hard [4.90, 10.69] range Exhibit 4 requires.

> The final estimate is 8.11%, a custom blend: inverse_gordon 40%, regime_adjusted 30%, bl_equilibrium 20%, historical_erp 10% and implied_erp_cape 0%. That lies inside the 4.90-10.69% range and sits 0.14pp below the 8.25% auto-blend. The main departure from the blend is excluding the CAPE/earnings-yield method, because GAAP earnings are structurally inapplicable to REITs (key consideration 2). Its weight moves mainly onto the dividend-plus-NOI-growth build, which is this asset's primary valuation lens. I also cut historical_erp because its 1990-2020 sample reflects secular cap-rate compression and an obsolete property mix (key consideration 4). The modest net markdown versus the blend is in line in size with past judge adjustments on this asset (-0.2% in the paper, -0.68% previously). It reflects late-cycle risk for a levered rate-sensitive equity, offset by a still-healthy cap-rate spread over low real yields. Confidence is medium: dispersion is a moderate 5.79pp, and the inputs are a proxy dividend build with no NAV or cap-rate series of its own. Against the 18.8% volatility, the estimate implies a Sharpe near 0.35, which is plausible for listed real estate. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 4.90% | the most pessimistic available candidate is `bl_equilibrium` at 4.90%, -3.21pp against the judged estimate. Equilibrium excess return +3.36% at a 4.9% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 8.11% | The judge's estimate, 8.11%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.69% | the most optimistic available candidate is `historical_erp` at 10.69%, +2.58pp against the judged estimate. +9.15% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `VNQ` (etf): 2004-10-31 to 2019-12-31, 183 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
