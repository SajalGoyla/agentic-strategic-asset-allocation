# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 5.64%** over 3 years, nominal, against expected volatility of 14.62%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 25%, `implied_erp_cape` 25%, `regime_adjusted` 20%, `survey_consensus` 15%, `bl_equilibrium` 10%, `historical_erp` 5%). The 7 available candidates span 3.85%–8.83% (4.98pp), described as **moderate** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle at medium confidence (0.50): an inflation squeeze with policy tightening imminent. Exhibit 4 tilts late cycle toward valuation and regime-adjusted methods. For this sleeve that tilt matters more than usual. The S&P 500's heavy technology and growth composition makes it behave like a long-duration asset, so it is exposed to the rise in real yields that a tightening cycle from a 0.19% T-bill implies. I gave half the weight to the two valuation methods and 20% to regime_adjusted. That method's forward-looking late-cycle premium (+5.69% excess over the next 3 years, against +7.60% unconditional) is a regime-conditioned read and is not contaminated by hindsight. The regime confidence is only medium and recession odds are 15-25%, so I did not push the weight further toward the recession-tilted Black-Litterman view. BL stays at 10% as an equilibrium anchor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 28.73% | 11.15% | 2.34 | 5.38 | -4.7% | -4.7% | 75% |
| 3y (36m) | 25.97% | 17.35% | 1.38 | 2.34 | -19.4% | -12.5% | 72% |
| 5y (60m) | 18.35% | 15.31% | 1.11 | 1.76 | -19.4% | -12.5% | 77% |
| 10y (120m) | 16.44% | 13.05% | 1.19 | 1.97 | -19.4% | -12.5% | 73% |
| since_1990 (384m) | 10.62% | 14.54% | 0.59 | 0.88 | -50.8% | -16.5% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_growth | +0.96 | short_treasuries | -0.39 |
| us_value | +0.95 | intermediate_treasuries | -0.33 |
| us_small_cap | +0.86 | long_treasuries | -0.30 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| cape | +38.5826 | -0.889 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> Valuations are stretched. CAPE is 38.6, near the top of its post-1990 range, and the CAPE signal scores -0.89. The real earnings yield is only 2.59%. That supports the valuation-based candidates. inverse_gordon (3.85%) is low because of its -3.98%/yr valuation-reversion term, not because of its yield. Key consideration 4 is already handled in that candidate: it uses WRDS net payout (1.13% dividends plus 0.84% net buybacks), so the yield is not understated, and no further upward adjustment is warranted. Reversion toward CAPE 25.7 is real but slow, and a 3-year horizon is short for it to fully play out. For that reason I paired the Gordon build equally with implied_erp_cape (6.21%), which assumes no multiple change, instead of leaning on Gordon alone. Concentration (top ten at roughly a third of weight) means the index earnings yield is dominated by a few richly valued mega-caps. That is another reason not to trust the long-run historical premium. historical_erp (8.83%) carries only 5%: its 1990-2021 sample embeds a secular fall in rates and a large multiple expansion that cannot repeat from CAPE 38.6.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2148 | +0.393 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0943 | +0.355 | price against its 10-month moving average |
| mean_reversion | +0.7456 | -0.730 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2148 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals are split by horizon, with a composite of -0.24. The technical signals are positive on trend (+0.36), 12-1 momentum (+0.39) and relative momentum (+0.67). They reflect a 28.7% trailing-year return, but momentum is a short-horizon effect that fades well inside 3 years. The 36-month mean-reversion signal (-0.73) and CAPE (-0.89) point the same direction as the valuation methods. Over a 3-year horizon I treat them as the dominant evidence, and they confirm a below-history estimate. Macro alignment signals are near zero, so they neither confirm nor contradict the regime tilt. Dollar sensitivity is positive for the index return, but about 40% of revenue is earned abroad. A tightening-driven strong dollar is therefore a headwind to earnings, which is not the same as a headwind to the index return. That is a modest further reason to stay below the blend's upper candidates. Fund flows and positioning are not sourced in this pipeline, so no flow view is claimed.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0024 | +0.112 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0168 | +0.000 | correlation with the growth score (-0.02) times its level today (-0.01) |
| inflation_alignment | -0.0117 | +0.002 | correlation with the inflation score (-0.01) times its level today (-0.19) |
| monetary_policy_alignment | +0.1132 | +0.002 | correlation with the monetary_policy score (+0.11) times its level today (+0.02) |
| financial_conditions_alignment | +0.3067 | +0.023 | correlation with the financial_conditions score (+0.31) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.83% | 0.50 | 5% | +8.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.65% | 0.40 | 20% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +5.69% a year (all months +7.60%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 4.44% | 0.40 | 10% | Equilibrium excess return +4.25% at a 44.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 3.85% | 0.60 | 25% | 1.13% dividends +0.84% net buybacks + 2.2% real growth + 2.5% inflation -3.98% valuation change + 1.07% variance add-back (net payout from WRDS 2021-12; CAPE 38.6 reverting to 25.7 over 10y). |
| `implied_erp_cape` | 6.21% | 0.50 | 25% | 2.59% real earnings yield (1/CAPE, CAPE 38.6) + 2.5% expected inflation + 1.07% variance add-back. |
| `survey_consensus` | 6.07% | 0.50 | 15% | SPF median STOCK10 5.00% a year over 10 years + 1.07% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 5.96% | 0.49 | — | Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 25%, `implied_erp_cape` 25%, `regime_adjusted` 20%, `survey_consensus` 15%, `bl_equilibrium` 10%, `historical_erp` 5%. Final estimate 5.64%, inside the hard [3.85, 8.83] range Exhibit 4 requires.

> Final estimate: 5.64% arithmetic nominal, against a confidence-weighted auto-blend of 5.96%. The custom blend shifts weight toward the methods whose assumptions hold now: valuation-based estimates at a CAPE near 39, and a forward regime premium in a late-cycle tightening environment. It moves weight away from the backward-looking historical ERP, whose 1990-2021 sample was flattered by falling yields and multiple expansion. survey_consensus (6.07%) keeps 15% as an independent external anchor, though it is a 10-year SPF median rather than a 3-year view. The adjustment from the blend is small (-0.32pp) and well inside the 3.85-8.83% range, because return estimates are the least reliable input. The S&P 500 is 60% of the IPS benchmark, so an aggressive departure would propagate into every tracking-error figure. At 14.62% volatility, the estimate implies an excess return of about 5.45% over a 0.19% T-bill and a Sharpe ratio near 0.37. That is a plausible equity premium given stretched valuations. Bull and bear scenarios span roughly the Gordon (3.85%) to historical (8.83%) candidates. Governing policy is config/ips.yaml, ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.85% | the most pessimistic available candidate is `inverse_gordon` at 3.85%, -1.79pp against the judged estimate. 1.13% dividends +0.84% net buybacks + 2.2% real growth + 2.5% inflation -3.98% valuation change + 1.07% variance add-back (net payout from WRDS 2021-12; CAPE 38.6 reverting to 25.7 over 10y). |
| **base** | 5.64% | The judge's estimate, 5.64%, by custom blend across 7 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 8.83% | the most optimistic available candidate is `historical_erp` at 8.83%, +3.19pp against the judged estimate. +8.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The S&P 500 is the benchmark.** Most investors compare everything against it, and it is 60% of the IPS benchmark, so an estimate here moves every tracking-error number in the pipeline.
2. **Concentration risk.** The top ten constituents have grown to roughly a third of index weight, so the index is far less diversified than its 500 names suggest and its return is increasingly a few companies' return.
3. **Technology and AI exposure.** Sector composition is heavily tilted toward technology and growth, which is why this sleeve behaves like a long-duration asset and sells off on rising real yields.
4. **Buyback yield is a real CMA component.** Net buybacks have run roughly 1-3% a year, so total shareholder yield materially exceeds the dividend yield. A Gordon-style build that uses dividends alone understates the return (decision 23 uses net payout for this reason).
5. **Dollar strength cuts multinational earnings.** Around 40% of revenue is earned abroad, so a strong dollar is a headwind to earnings even though the index's own return tends to hold up when the dollar rises on safe-haven flows. Do not read the return sign as an earnings sign.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2021-12-31, 347 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
