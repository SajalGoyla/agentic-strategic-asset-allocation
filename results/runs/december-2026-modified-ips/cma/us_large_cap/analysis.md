# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.31%** over 3 years, nominal, against expected volatility of 14.75%. Judge confidence **low**, selection by **custom blend** (`inverse_gordon` 25%, `implied_erp_cape` 25%, `survey_consensus` 20%, `bl_equilibrium` 15%, `historical_erp` 10%, `regime_adjusted` 5%). The 7 available candidates span 3.89%–13.09% (9.20pp), described as **wide** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls the regime late-cycle, but only at low confidence (0.40). Real rates are restrictive (monetary_policy -0.32), inflation is above trend and high-yield spreads are widening. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods. The regime_adjusted candidate here, however, is conditioned on past months labelled 'expansion', not late-cycle. Its 13.09% is the forward return after expansion months, which is a different regime from the one stage 1 identified. Because the input does not match today's regime, I cut it to 5% rather than raising its weight as the late-cycle rule would suggest. The late-cycle tilt is applied instead through the valuation methods (inverse_gordon and implied_erp_cape, 50% combined). This also fits the asset's long-duration, tech-heavy composition, which makes it vulnerable to restrictive real yields. A 25-40% recession probability over the 3-year horizon argues against leaning on the backward-looking historical premium.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 8.40% | 13.89% | 0.38 | 0.79 | -5.8% | -4.9% | 50% |
| 3y (36m) | 18.53% | 11.83% | 1.14 | 2.20 | -7.6% | -5.6% | 67% |
| 5y (60m) | 11.46% | 15.55% | 0.53 | 0.83 | -23.9% | -9.2% | 62% |
| 10y (120m) | 14.56% | 15.36% | 0.81 | 1.27 | -23.9% | -12.5% | 69% |
| since_1990 (443m) | 10.62% | 14.67% | 0.58 | 0.86 | -50.8% | -16.5% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_growth | +0.94 | cash | -0.02 |
| us_value | +0.91 | short_treasuries | +0.10 |
| us_small_cap | +0.86 | gold | +0.16 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| cape | +40.2669 | -0.767 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> CAPE of 40.3 is extreme, roughly 1.5 times the post-1990 median of 26.4. The CAPE valuation signal reads -0.77. Both valuation methods point well below history: 3.89% from Gordon and 6.06% from the CAPE earnings yield. The Gordon build already uses net payout, 0.99% dividends plus 1.36% net buybacks. Key consideration 4, the buyback yield, is therefore handled and I did not adjust for it again. Its low headline comes from the -4.14pp valuation-change term, which assumes CAPE reverts to its median over 10 years. Mean reversion is real but slow, and a 3-year horizon is short for it to play out. I therefore do not take Gordon as the sole anchor and pair it with the CAPE yield, which carries no reversion assumption. The valuation methods and the historical method disagree by about 7-9pp. That gap is the core information here: a 1990-2026 average of 8.5% excess return was earned largely through multiple expansion that cannot repeat from CAPE 40. Concentration in the top ten names, about a third of the index, and in AI-linked technology adds to the valuation risk. Today's earnings yield depends on a few firms sustaining exceptional margins.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1197 | +0.043 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0073 | -0.237 | price against its 10-month moving average |
| mean_reversion | +0.5348 | -0.413 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1197 | +0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.27, which is moderately bearish. The bearish signals come from valuation (CAPE -0.77), 3-year mean reversion (-0.41, after an 18.5% annualised 3-year run) and trend (-0.24, price below its 10-month average). Macro alignment signals are near zero, so they neither confirm nor contradict. The positive signals are relative momentum (+0.44) and regime_fit (+0.23). Regime_fit, like the regime_adjusted method, is computed on expansion months and so carries the same regime mismatch. The signals confirm the direction the valuation methods point, toward a below-history return, which supports pulling the estimate below the 8.42% auto-blend. Strong relative momentum is a reason not to go all the way to the valuation floor over a 3-year horizon. On the dollar, a strong dollar is a headwind to the roughly 40% of revenue earned abroad. The index return can still hold up on safe-haven flows, so I do not read the dollar's positive return sensitivity as an earnings tailwind.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0052 | +0.235 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0606 | -0.004 | correlation with the growth score (-0.06) times its level today (+0.07) |
| inflation_alignment | +0.1106 | -0.019 | correlation with the inflation score (+0.11) times its level today (-0.17) |
| monetary_policy_alignment | +0.0723 | -0.023 | correlation with the monetary_policy score (+0.07) times its level today (-0.32) |
| financial_conditions_alignment | +0.3396 | -0.007 | correlation with the financial_conditions score (+0.34) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.75%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.76% | 0.50 | 10% | +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.09% | 0.40 | 5% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.50% | 0.40 | 15% | Equilibrium excess return +4.22% at a 49.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 3.89% | 0.60 | 25% | 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y). |
| `implied_erp_cape` | 6.06% | 0.50 | 25% | 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back. |
| `survey_consensus` | 8.09% | 0.50 | 20% | SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.42% | 0.49 | — | Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 25%, `implied_erp_cape` 25%, `survey_consensus` 20%, `bl_equilibrium` 15%, `historical_erp` 10%, `regime_adjusted` 5%. Final estimate 7.31%, inside the hard [3.89, 13.09] range Exhibit 4 requires.

> I use a custom blend at 7.31%, inside the 3.89-13.09% range and about 1.1pp below the auto-blend. The weights are:
- inverse_gordon 25%
- implied_erp_cape 25%
- survey_consensus 20%
- bl_equilibrium 15%
- historical_erp 10%
- regime_adjusted 5%

The auto-blend weights by each method's own confidence. It therefore gives about 31% to the two backward-looking methods, historical and regime-adjusted, whose assumptions fail at CAPE 40. The regime method's input is also conditioned on the wrong regime. I shift that weight to the valuation methods, which suit a late-cycle, stretched-valuation environment. Survey consensus (SPF 7.0% compound) and BL equilibrium (8.5%) are kept as independent anchors near the middle of the range. This tempers the Gordon method's 10-year reversion assumption, which is aggressive for a 3-year horizon.

The result implies roughly a 3pp premium over the 4.28% T-bill. That is about 0.2 of Sharpe at 14.75% volatility, low but consistent with record valuations and restrictive real rates.

Confidence is low for three reasons: the regime call is low-confidence, dispersion is 9.2pp, and the return depends heavily on a few mega-cap technology names. The S&P 500 is 60% of the IPS benchmark, so this estimate moves every tracking-error figure in the pipeline. That is a further reason to stay near the consensus-and-equilibrium centre rather than at either extreme. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.89% | the most pessimistic available candidate is `inverse_gordon` at 3.89%, -3.42pp against the judged estimate. 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y). |
| **base** | 7.31% | The judge's estimate, 7.31%, by custom blend across 7 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.09% | the most optimistic available candidate is `regime_adjusted` at 13.09%, +5.78pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill. |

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
- `SPY` (etf): 1993-02-28 to 2026-11-30, 406 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
