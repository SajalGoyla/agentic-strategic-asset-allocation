# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.44%** over 3 years, nominal, against expected volatility of 15.97%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 15%, `implied_erp_cape` 10%). The 6 available candidates span 7.93%–9.74% (1.81pp), described as **tight** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive policy and stagflationary risk, at only medium confidence (0.40) and a 25-35% recession probability. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods. I raise regime_adjusted to an equal 25% weight. It is the lowest candidate (7.93%), and its 3.34% conditional excess return is below the 4.45% unconditional figure, which suits a late-cycle caution on a cyclical, financials- and industrials-heavy index. One caveat: the candidate conditions on past months labelled 'expansion', not 'late_cycle', so its input does not exactly match today's label. That is why it gets an equal weight, not an overweight. EAFE's measured macro alignments are near zero on every dimension, so the regime matters through the cyclical and dollar channel more than through any scored sensitivity. With Europe about 60% and Japan about a fifth, the index aggregates two different cycles. Restrictive policy and European energy-cost pressure weigh on one, and Japanese governance reform supports the other. That is another reason not to lean hard on any single regime-conditioned number.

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

> EAFE screens cheap against the US: EFA's trailing earnings yield is 5.98%, which drives the highest candidate, implied_erp_cape at 9.74%. Key consideration 4 warns that a valuation-tilted method will always favour this index. A large part of the discount is structural rather than mean-reverting: less technology, more financials, industrials and staples, and weaker historical governance and payout discipline. The earnings-yield method treats the full trailing E/P as a real return and applies no haircut for that persistent gap. I therefore cut its weight from the blend's 18% to 10% instead of letting cheapness pull the estimate up. inverse_gordon (8.80%) is dividends only, because Compustat Global has no buyback data, and it borrows US SPF growth. The missing buybacks, which are rising in Japan, understate it, while the US growth assumption probably flatters Europe. Those errors roughly offset, so it keeps about its blend weight (15%). Valuation change is set to zero in both build-ups because no long EAFE CAPE history exists to anchor reversion, and over 3 years I would not assume the gap closes. Key consideration 5 notes local long yields (Bund, JGB, Gilt) as the discount-rate lens. No yield build-up applies to equity here, and the excess-return methods are anchored to the 4.28% US T-bill. The local-yield lens is therefore narrative context only, not a direct input.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1244 | +0.179 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0211 | -0.248 | price against its 10-month moving average |
| mean_reversion | +0.4429 | -0.511 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1244 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is a mild +0.08 and does not argue for leaving the centre of the range. Technicals conflict: relative momentum is strong (+0.56) and 12-1 momentum positive (+0.18), but price sits below its 10-month average (trend -0.25). Mean reversion is clearly negative (-0.51) after a 15.1% annualised 3-year run that is well above the 8.8% long-run figure. The strong recent run is partly a weaker-dollar effect, which argues against extrapolating it. Macro alignment signals are all within ±0.02 of zero, and regime_fit (+0.17) is again measured on expansion months. Taken together, the signals do not justify a tilt beyond the modest markdown from the auto-blend, which sits slightly below the 8.58% blend toward the regime and equilibrium anchors.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0041 | +0.175 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0657 | -0.005 | correlation with the growth score (-0.07) times its level today (+0.07) |
| inflation_alignment | +0.1153 | -0.020 | correlation with the inflation score (+0.12) times its level today (-0.17) |
| monetary_policy_alignment | +0.0408 | -0.013 | correlation with the monetary_policy score (+0.04) times its level today (-0.32) |
| financial_conditions_alignment | +0.3355 | -0.007 | correlation with the financial_conditions score (+0.34) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (15.97%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.42% | 0.50 | 25% | +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 7.93% | 0.40 | 25% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.45%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.24% | 0.40 | 25% | Equilibrium excess return +3.96% at a 4.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 8.80% | 0.29 | 15% | 2.93% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (dividends from WRDS 2026-11; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.74% | 0.35 | 10% | 5.98% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.58% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 15%, `implied_erp_cape` 10%. Final estimate 8.44%, inside the hard [7.93, 9.74] range Exhibit 4 requires.

> Dispersion is tight (1.81pp, 7.93-9.74%), so the choice moves the estimate only modestly. I use a custom blend: historical_erp 25%, regime_adjusted 25%, bl_equilibrium 25%, inverse_gordon 15% and implied_erp_cape 10%, giving 8.44%. That is 0.14pp below the 8.58% auto-blend, in the spirit of the paper's small -0.3% markdown. The main judgment is to down-weight the earnings-yield method. EAFE's CAPE and E/P discount to the US is largely structural (sector mix, governance), so it is not a reliable source of mean-reversion return over a 3-year horizon. The weight goes to regime_adjusted, which suits late-cycle, and to the equilibrium and historical anchors, which are less exposed to that bias. On currency (consideration 1), the fund is unhedged in USD. The historical and Black-Litterman candidates embed whatever FX drift occurred since 1990, which was small on net. The build-up methods are local-currency cash-flow yields that assume no FX drift. My estimate therefore assumes a zero expected currency contribution, not a positive dollar-weakness tailwind, even though recent outperformance was flattered by the dollar. Currency remains a large source of the 15.97% volatility. Confidence is medium: the dispersion is tight, but the international inputs are proxies (dividend-only payout, US growth, ETF-share equilibrium weights) and the regime call is itself only medium confidence. The governing IPS (config/ips.yaml) is ratified, so this estimate is set under approved policy.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.93% | the most pessimistic available candidate is `regime_adjusted` at 7.93%, -0.51pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.45%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 8.44% | The judge's estimate, 8.44%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.74% | the most optimistic available candidate is `implied_erp_cape` at 9.74%, +1.30pp against the judged estimate. 5.98% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |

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
