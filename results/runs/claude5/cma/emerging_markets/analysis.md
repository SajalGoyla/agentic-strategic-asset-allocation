# Emerging Markets — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 10.18%** over 3 years, nominal, against expected volatility of 22.14%. Judge confidence **medium**, selection by **custom blend** (`regime_adjusted` 30%, `implied_erp_cape` 20%, `inverse_gordon` 20%, `bl_equilibrium` 15%, `historical_erp` 15%). The 6 available candidates span 8.87%–11.93% (3.06pp), described as **moderate** dispersion.

## 2. The asset class

**Emerging Markets** (equity), tracked by `EEM` against MSCI Emerging Markets.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE, which is the cheapest in the universe and has been for years
- **Return history from** 1989-07-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> Stage 1 reads late-cycle with stagflationary risk at only medium confidence (0.50), with recession probability at 20-30%. Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods, so regime_adjusted gets the largest single weight (30%). It is forward-looking: excess returns over the three years after past late-cycle months were 5.41%, against 6.05% unconditional, and its credibility weight of 0.69 rests on 133 months. EM's macro profile argues against leaning on the long-run historical premium in this regime. EM is hurt by restrictive real rates (Rates -) and by above-trend inflation (Inflation -), and a stagflationary late cycle has historically come with a firm dollar, EM's strongest adverse exposure (Dollar --). historical_erp is therefore cut from its 26% auto-blend weight to 15%. It also gets a mechanical lift from today's 4.22% T-bill, which sits above the post-1990 average, while the realised arithmetic return since 1990 is 7.67%. Because the regime call is only medium confidence, the regime tilt is moderate rather than a full override.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 12.17% | 23.93% | 0.44 | 0.70 | -12.6% | -9.3% | 58% |
| 3y (36m) | 17.50% | 15.87% | 0.83 | 1.37 | -12.6% | -9.3% | 69% |
| 5y (60m) | 6.59% | 18.09% | 0.23 | 0.36 | -29.4% | -11.5% | 55% |
| 10y (120m) | 7.68% | 17.41% | 0.37 | 0.56 | -36.5% | -15.8% | 57% |
| since_1990 (443m) | 7.67% | 21.77% | 0.32 | 0.47 | -60.4% | -26.1% | 56% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.80 | cash | +0.00 |
| usd_em_debt | +0.72 | short_treasuries | +0.17 |
| intl_corporates | +0.71 | intermediate_treasuries | +0.19 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EM screens as the cheapest equity class in the universe: the EEM trailing earnings yield is 6.99%, which sends implied_erp_cape to the top of the range at 11.93%. Key consideration 4 says much of that discount is persistent compensation for governance, state ownership, capital controls and China policy risk, rather than mispricing that closes within three years. The earnings-yield method treats all reported earnings as real return to shareholders. In EM, chronic net share issuance and minority-shareholder leakage erode that, so I hold it at 20% rather than leaning on it. inverse_gordon at 8.87% is the other valuation anchor, and its inputs are thin. It uses the EEM distribution yield, zero buybacks (no WRDS data), US SPF growth applied to EM, and no valuation-drift term, and its confidence of 0.29 reflects this. A buyback term of zero likely flatters EM, where issuance outweighs buybacks, which partly offsets its conservative growth input. Weighting the two valuation methods equally at 20% each brackets the cheapness argument without betting on a re-rating, consistent with the paper's judge marking EM down only slightly. Concentration also matters: China, Taiwan and Korea are about 60% of the index, with a heavy semiconductor weight, so the headline earnings yield includes cyclical chip earnings that may be near a peak.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1623 | +0.213 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0557 | -0.358 | price against its 10-month moving average |
| mean_reversion | +0.5247 | -0.469 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1623 | +0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is roughly neutral at +0.05, so it neither confirms nor contradicts the methods strongly, and I do not adjust for it. Technicals are split. Relative momentum against the other 17 assets is strong (+0.78) and 12-1 momentum is positive (+0.21). Against that, mean reversion is -0.47 after a 17.5% annualised three-year run, and price sits below its 10-month average (trend -0.36), which suggests the recent leadership is fading. Macro alignment signals are all small, with inflation the largest drag (-0.07), and regime_fit is mildly negative (-0.04). Together this argues for a modest haircut to the auto-blend rather than a move toward the top of the range. No fund-flow or positioning view is claimed, because this pipeline does not source it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0012 | -0.036 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.1121 | -0.008 | correlation with the growth score (-0.11) times its level today (+0.07) |
| inflation_alignment | +0.1972 | -0.066 | correlation with the inflation score (+0.20) times its level today (-0.33) |
| monetary_policy_alignment | +0.0865 | -0.025 | correlation with the monetary_policy score (+0.09) times its level today (-0.29) |
| financial_conditions_alignment | +0.2901 | +0.021 | correlation with the financial_conditions score (+0.29) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (22.14%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.29% | 0.50 | 15% | +7.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 9.83% | 0.40 | 30% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +5.41% a year (all months +6.05%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 9.17% | 0.40 | 15% | Equilibrium excess return +4.95% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 8.87% | 0.29 | 20% | 1.83% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 2.45% variance add-back (EEM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 11.93% | 0.35 | 20% | 6.99% real earnings yield (EEM trailing earnings yield) + 2.5% expected inflation + 2.45% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.31% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 30%, `implied_erp_cape` 20%, `inverse_gordon` 20%, `bl_equilibrium` 15%, `historical_erp` 15%. Final estimate 10.18%, inside the hard [8.87, 11.93] range Exhibit 4 requires.

> I chose a custom blend at 10.18%, about 0.13pp below the 10.31% auto-blend and comfortably inside the 8.87-11.93% range. Dispersion is moderate (3.06pp), so the decision is mostly about how much to trust two estimates. The first is the backward-looking historical premium, which is inflated by today's high T-bill. The second is the cheap-CAPE earnings yield, which assumes EM's valuation discount is mispricing. For the late-cycle, stagflation-risk regime I overweight the forward-looking regime_adjusted estimate and underweight historical_erp. I hold the two valuation methods equal so that EM's cheapness is reflected but not treated as a catalyst (key consideration 4). I keep 15% in BL equilibrium as a risk-based anchor. The result implies an excess return of about 5.96% over T-bills against 22.14% volatility, the highest in the universe (key consideration 1). That is a Sharpe ratio near 0.27, close to EM's long-run realised 0.32-0.35, which is reasonable for an asset dominated by dollar and global-liquidity risk (key consideration 3). This is unhedged equity, so no carry or local-rate reasoning from usd_em_debt is imported (key consideration 5). Confidence is medium: the regime call is only medium confidence, the Gordon inputs are proxies, and EM returns are heavily driven by China policy and the semiconductor cycle (key consideration 2), neither of which these methods forecast. Governing policy is config/ips.yaml, recorded for this run as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.87% | the most pessimistic available candidate is `inverse_gordon` at 8.87%, -1.31pp against the judged estimate. 1.83% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 2.45% variance add-back (EEM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| **base** | 10.18% | The judge's estimate, 10.18%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.93% | the most optimistic available candidate is `implied_erp_cape` at 11.93%, +1.75pp against the judged estimate. 6.99% real earnings yield (EEM trailing earnings yield) + 2.5% expected inflation + 2.45% variance add-back. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The highest-volatility asset in the universe.** Around 22% annualised on our covariance matrix, against roughly 15% for US large cap. Any expected return has to be judged against that, and a risk-based PC method will give it a small weight however attractive the CMA.
2. **Three countries are most of the index.** China, Taiwan and Korea together run near 60% of weight, and Taiwan and Korea are concentrated in semiconductors. This is substantially a China policy position plus a semiconductor cycle position.
3. **The dollar and global liquidity dominate the short run.** EM equity is one of the most dollar-sensitive assets here: a strong dollar tightens local funding conditions and compresses multiples at the same time.
4. **Cheap for reasons that may not close.** Exhibit 8 puts EM at CAPE around 13, the cheapest in the universe, and yet the paper's judge marked it down only -0.2% - treating most of the discount as compensation for governance, state ownership and capital-controls risk rather than as mispricing. Reaching a very different conclusion needs an argument about why the discount should close.
5. **This is unhedged equity, not local-currency debt.** Do not import carry or local-rate reasoning from `usd_em_debt`; the two have different risk drivers despite the shared label.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:Emerging_5_Factors[Mkt-RF + RF]` (academic_index): 1989-07-31 to 1994-05-31, 59 months
- `VEIEX` (index_fund): 1994-06-30 to 2003-04-30, 107 months
- `EEM` (etf): 2003-05-31 to 2026-11-30, 283 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
