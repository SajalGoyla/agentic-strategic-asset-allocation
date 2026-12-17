# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.48%** over 3 years, nominal, against expected volatility of 15.97%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 30%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 15%, `implied_erp_cape` 10%). The 6 available candidates span 7.93%–9.74% (1.81pp), described as **tight** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle with restrictive real rates and widening HY spreads, but only at low confidence (0.40), and the regime_adjusted candidate and the regime_fit signal both condition on past 'expansion' months, not late-cycle. That candidate therefore does not condition on the regime we are actually in. The conditional excess it uses (+3.34% versus +4.45% unconditional) still points the right way for a late-cycle tilt: post-expansion EAFE returns fade as the cycle ages. Exhibit 4 tilts late-cycle toward regime-adjusted and valuation methods. I kept regime_adjusted at 15%, below its auto-blend share, because the label mismatch and the low regime confidence argue against leaning on it harder. EAFE's macro exposures cut against it here. Europe (~60%) is sensitive to tighter policy and energy costs, and Japan (~20%) is on a different policy cycle. With a 25-40% recession probability, a modest haircut to the blend is warranted rather than a large one.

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

> Both valuation methods sit at the top of the range: the CAPE/earnings-yield method at 9.74% and Gordon at 8.80%. Per consideration 4, EAFE always looks cheap against the US on these measures. Much of the 5.98% trailing earnings yield reflects a structurally heavier weight in financials, industrials and staples and lighter technology. That gap is sector mix and governance, and it is not expected to close over three years. I therefore cut implied_erp_cape from its 18% auto-blend weight to 10%, keeping only a sentiment-reversion share of the discount; the paper's judge took a similar ~0.3pp mark-down. On Gordon, the two input flaws partly offset. Dividends without buybacks understate cash returned, especially as Japanese governance reform lifts buybacks. US SPF real growth of 2.1% likely overstates Europe and Japan. With no valuation-drift term, I hold Gordon at its auto-blend weight of 15%. On consideration 5, the build-up methods add the 4.28% US T-bill rather than Bund, JGB or Gilt yields. For an unhedged USD investor that is consistent only if uncovered interest parity holds, i.e. the local-rate shortfall is offset by expected currency appreciation. I take that as the neutral assumption.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1244 | +0.179 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0211 | -0.248 | price against its 10-month moving average |
| mean_reversion | +0.4429 | -0.511 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1244 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is barely positive at +0.08 and mixed underneath. Relative momentum is strong (+0.56) and 12-1 momentum is mildly positive (+0.18), reflecting EAFE's 15% annualised three-year run, much of it helped by a weaker dollar. Against that, mean reversion is -0.51 and trend is -0.25, so the stretched three-year return and the price slipping below its 10-month average both argue against extrapolating. Macro alignment signals are all near zero. On balance the signals neither confirm the high valuation-based end nor the low regime end. That supports staying near the centre of the range with a slight downward lean rather than chasing recent outperformance.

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
| `historical_erp` | 8.42% | 0.50 | 30% | +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 7.93% | 0.40 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.45%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.24% | 0.40 | 30% | Equilibrium excess return +3.96% at a 4.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 8.80% | 0.29 | 15% | 2.93% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (dividends from WRDS 2026-11; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.74% | 0.35 | 10% | 5.98% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.58% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 30%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 15%, `implied_erp_cape` 10%. Final estimate 8.48%, inside the hard [7.93, 9.74] range Exhibit 4 requires.

> Dispersion is tight (1.81pp), so no single method should dominate. The final estimate of 8.48% sits 0.10pp below the 8.58% auto-blend. The main change from the auto-blend is moving weight from the valuation method to historical_erp and bl_equilibrium (30% each). The CAPE/earnings-yield method overstates EAFE's opportunity because of its persistent, sector-driven discount (consideration 3-4). historical_erp rests on 443 months of the asset's own USD returns, and bl_equilibrium reflects what investors actually hold. regime_adjusted is held at 15% because it conditions on expansion months while stage 1 calls late-cycle at low confidence. Currency (consideration 1): the estimate assumes a zero expected dollar contribution beyond what UIP implies relative to local rates. I take no view on dollar direction, although a dollar move is a first-order risk in either direction and is a main source of the 15.97% volatility. Consideration 2: the single number aggregates a European cycle squeezed by energy costs and tight policy with a Japanese governance-reform story, and these risks are not mutually reinforcing. Confidence is medium: the methods agree closely, but the regime call is weak and the inputs have known proxies (dividend-only yield, US growth, US T-bill as the risk-free rate). The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.93% | the most pessimistic available candidate is `regime_adjusted` at 7.93%, -0.55pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.45%); credibility weight 0.72, plus 4.28% T-bill. |
| **base** | 8.48% | The judge's estimate, 8.48%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.74% | the most optimistic available candidate is `implied_erp_cape` at 9.74%, +1.26pp against the judged estimate. 5.98% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |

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
- **The governing IPS (v0.3) is ratified.**
