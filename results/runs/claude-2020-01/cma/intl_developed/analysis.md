# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.34%** over 3 years, nominal, against expected volatility of 15.87%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 15%). The 6 available candidates span 5.10%–9.45% (4.35pp), described as **moderate** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion, extended by 2019 easing, with late-cycle risk still live. Confidence is medium (0.50) and recession probability is 20-30%. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. For EAFE the regime-adjusted candidate (5.13%) is well grounded: 132 expansion months, credibility 0.69, and a forward three-year window, so it is not contaminated by hindsight. Its conditional premium (+3.44%) sits slightly below the unconditional one (+3.91%). That fits a cyclical, financials- and industrials-heavy index that tends to give back gains as an expansion ages. EAFE is exposed to two distinct cycles: Europe at about 60% of the index, with a goods and manufacturing soft patch centred on German autos and industry, and Japan at about 20%, facing the October 2019 consumption-tax hike. Both argue against leaning hard on the high valuation candidates in a late-cycle setting. I therefore raised the regime-adjusted weight above its confidence share (25% vs 21%). I still kept the valuation methods in the blend, because the regime is classified as expansion rather than late cycle or recession.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 22.04% | 11.62% | 1.60 | 3.09 | -5.0% | -5.0% | 75% |
| 3y (36m) | 9.57% | 11.13% | 0.73 | 1.07 | -17.9% | -8.1% | 69% |
| 5y (60m) | 5.71% | 11.86% | 0.44 | 0.65 | -17.9% | -8.1% | 62% |
| 10y (120m) | 5.42% | 14.72% | 0.40 | 0.59 | -23.2% | -11.2% | 59% |
| since_1990 (360m) | 5.11% | 15.88% | 0.22 | 0.31 | -57.4% | -20.8% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.86 | long_treasuries | -0.45 |
| emerging_markets | +0.85 | intermediate_treasuries | -0.37 |
| us_growth | +0.85 | short_treasuries | -0.20 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Both valuation candidates are high: implied_erp_cape at 9.45% (a 5.99% real earnings yield, roughly 16.7x) and inverse_gordon at 8.57% (a 3.12% dividend yield). This is consideration 4 at work: EAFE trades at a persistent discount to the US and will almost always look cheap on these methods. Much of that gap is structural (consideration 3). The index carries far less technology and far more financials, industrials and staples, and Japanese and European banks earn low returns in a negative-rate world. The governance discount is narrowing in Japan but only slowly. Mean reversion over a 3-year horizon is therefore unlikely to deliver the full gap. Each valuation candidate also has a specific weakness. The CAPE method uses a WRDS aggregate earnings yield rather than a cyclically adjusted figure, so it takes peak-ish late-cycle earnings at face value. The Gordon method uses US SPF real growth (2.0%) and US CPI (2.2%) for a region whose trend growth and inflation are lower, with Europe and Japan inflation near 1% or below. That overstates the nominal growth term, partly offset by the missing buybacks. I therefore gave the valuation methods 30% combined, slightly below their 33% confidence share. That treats part of the discount as sentiment, which could close, and most of it as structural, which will not. Consideration 5: local long yields were deeply negative at the as-of date (Bund about -0.4%, JGB about 0%, Gilt about 0.5%), so the local discount rate is lower than the US T-bill. However, the candidates express premia over the US T-bill (1.54%). Under uncovered interest parity, the lower local rate is offset by expected currency appreciation, so the US-bill anchor is the consistent one for an unhedged USD return.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1771 | +0.326 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0719 | +0.272 | price against its 10-month moving average |
| mean_reversion | +0.2937 | -0.213 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1771 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bullish at +0.20. Technicals are positive: momentum +0.33, relative momentum +0.44 and trend +0.27, after a 22% trailing year. Mean reversion is negative (-0.21) after a 9.6% three-year run, and the macro alignment signals are close to zero apart from regime fit (+0.17). The signals therefore do not argue for moving far from the centre of the range in either direction. Momentum and regime fit support not anchoring purely on the low historical cluster (5.10-5.42%). Mean reversion and the flat macro alignment argue against chasing the 8.6-9.5% valuation figures. The blend sits slightly below the auto-blend, which is consistent with the signals: modest upside persistence, but no strong case for a valuation re-rating.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0041 | +0.174 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1114 | -0.028 | correlation with the growth score (-0.11) times its level today (+0.25) |
| inflation_alignment | +0.0536 | +0.028 | correlation with the inflation score (+0.05) times its level today (+0.52) |
| monetary_policy_alignment | +0.0240 | +0.003 | correlation with the monetary_policy score (+0.02) times its level today (+0.11) |
| financial_conditions_alignment | +0.3170 | +0.076 | correlation with the financial_conditions score (+0.32) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (15.87%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.10% | 0.50 | 25% | +3.56% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 5.13% | 0.40 | 25% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +3.44% a year (all months +3.91%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.42% | 0.40 | 20% | Equilibrium excess return +3.88% at a 8.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 8.57% | 0.29 | 15% | 3.12% dividends +0.00% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.26% variance add-back (dividends from WRDS 2019-12; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.45% | 0.35 | 15% | 5.99% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.26% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 6.48% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 15%. Final estimate 6.34%, inside the hard [5.10, 9.45] range Exhibit 4 requires.

> I set a custom blend of 25% historical ERP, 25% regime-adjusted, 20% Black-Litterman, 15% inverse Gordon and 15% implied ERP CAPE. That gives 6.34%, 0.14pp below the 6.48% auto-blend and inside the [5.10, 9.45] range. The markdown is in the spirit of the paper's small -0.3% adjustment for this asset. The candidates split into two clusters. The backward-looking and equilibrium methods sit at 5.1-5.4%; they agree closely and cover a sample that includes Japan's bust and dollar cycles. The valuation methods sit at 8.6-9.5%, and they mechanically favour EAFE because of its structural discount. I shifted a little weight from the valuation methods to the regime-adjusted method for three reasons: the late-cycle risk, the US growth and inflation inputs in the Gordon method, and the uncycled earnings yield in the CAPE method. Moderate dispersion (4.35pp) does not justify a large departure from the confidence weights. Currency (consideration 1): the estimate assumes no currency contribution beyond what uncovered interest parity implies. I take no view on the dollar, even though the dollar is a first-order driver of both return and the 15.9% volatility. A weaker dollar from late-cycle Fed easing would add to returns and a risk-off dollar rally would subtract, so this is a symmetric risk around the estimate rather than a tilt. Regional mix (consideration 2): Japanese governance reform and European energy and industrial weakness pull in opposite directions, and on balance I left the estimate near the centre rather than favouring either. The implied Sharpe ratio is about 0.30 (4.8pp excess over a 15.87% volatility), which is plausible and in line with EAFE's long-run record. The governing IPS (config/ips.yaml) is reported for this run as ratified, so no draft caveat applies. Confidence is medium.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.10% | the most pessimistic available candidate is `historical_erp` at 5.10%, -1.24pp against the judged estimate. +3.56% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| **base** | 6.34% | The judge's estimate, 6.34%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.45% | the most optimistic available candidate is `implied_erp_cape` at 9.45%, +3.11pp against the judged estimate. 5.99% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.26% variance add-back. |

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
- `EFA` (etf): 2001-09-30 to 2019-12-31, 220 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
