# US Large Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.85%** over 3 years, nominal, against expected volatility of 13.62%. Judge confidence **medium**, selection by **custom blend** (`regime_adjusted` 30%, `implied_erp_cape` 25%, `survey_consensus` 20%, `historical_erp` 15%, `inverse_gordon` 10%). The 6 available candidates span 6.89%–11.74% (4.84pp), described as **moderate** dispersion.

## 2. The asset class

**US Large Cap** (equity), tracked by `SPY` against S&P 500 (paper uses Bloomberg SPTR Index).

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; `market/fund_snapshot` supplies the ETF P/E
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure, at medium confidence (0.50, recession probability 55-75%). Growth and financial conditions are both deeply negative, and energy-driven headline inflation limits further Fed easing. For an asset with Growth (+) and Inflation (-) sensitivity, that is the worse combination: earnings face both a demand hit and margin pressure from input costs. Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman. BL is unavailable before 2010, so regime_adjusted takes the largest single weight (30%). I stop short of more because it rests on only 14 past recession months, with a credibility weight of 0.19. Its 3.66% post-recession premium is shrunk most of the way to the unconditional one, so it is a direction more than a precise number. Medium regime confidence argues against going all the way to the 6.89% floor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -6.68% | 11.07% | -0.85 | -1.04 | -13.8% | -6.0% | 42% |
| 3y (36m) | 7.47% | 8.85% | 0.41 | 0.60 | -13.8% | -6.0% | 67% |
| 5y (60m) | 9.64% | 8.50% | 0.78 | 1.24 | -13.8% | -6.0% | 68% |
| 10y (120m) | 4.15% | 14.67% | 0.12 | 0.17 | -44.7% | -14.1% | 57% |
| since_1990 (221m) | 9.89% | 13.67% | 0.46 | 0.69 | -44.7% | -14.1% | 63% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_growth | +0.94 | short_treasuries | -0.39 |
| us_value | +0.90 | intermediate_treasuries | -0.32 |
| intl_developed | +0.79 | long_treasuries | -0.27 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| cape | +23.3560 | +0.159 | Shiller CAPE, inverted: expensive is bearish for forward return |

The judge's valuation assessment:

> CAPE of 23.4 sits slightly below the post-1990 anchor of 25.7 but well above the long-run 1881 median of about 16.6. Whether US large caps look cheap therefore depends on the anchor. The Gordon candidate's +0.97pp valuation tailwind depends entirely on the generous post-1990 anchor; against the long-run median it would be a headwind. The 4.28% real earnings yield behind implied_erp_cape uses 10-year average earnings, so it is less exposed to the current earnings collapse than a trailing P/E, and I give it a full quarter of the weight. On key consideration 4, buybacks are a genuine return component, and the Gordon build correctly uses net payout. However, the 2.77% net buyback yield is a trailing WRDS figure from 2008-05 that reflects the 2006-07 buyback peak. Buybacks are discretionary and are the first cash use cut in a recession, especially by the financials that led them. The 2.75% SPF real-growth input is also optimistic for a 3-year window that opens in recession. For these reasons I cut Gordon's weight from 26% in the auto-blend to 10%, rather than treating its 11.74% headline as the asset's expected return.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0784 | -0.591 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0098 | -0.389 | price against its 10-month moving average |
| mean_reversion | +0.2283 | +0.207 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0784 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish at -0.09. Technicals are clearly negative: 12-1 momentum -0.59, relative momentum -0.56, trend -0.39. The macro alignments are small negatives, because the measured correlations with the dimension scores are weak. Only mean reversion (+0.21) and CAPE (+0.16) lean positive, and they reflect a weak trailing 10-year return and a CAPE below its post-1990 norm, not improving fundamentals. The signals therefore confirm the methods clustered at 6.9-8.0% rather than the Gordon outlier, which supports pulling the estimate below the 8.59% auto-blend. They are not strong enough to justify sitting at the regime-adjusted floor. On consideration 5, the weak dollar of mid-2008 is a tailwind to the roughly 40% of revenue earned abroad. That partly offsets the domestic slowdown, but the index's return sign should not be read as an earnings sign.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.1580 | -0.093 | correlation with the growth score (+0.16) times its level today (-0.59) |
| inflation_alignment | +0.0418 | -0.004 | correlation with the inflation score (+0.04) times its level today (-0.10) |
| monetary_policy_alignment | -0.0682 | -0.019 | correlation with the monetary_policy score (-0.07) times its level today (+0.27) |
| financial_conditions_alignment | +0.2044 | -0.114 | correlation with the financial_conditions score (+0.20) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.97% | 0.31 | 15% | +6.33% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.89% | 0.40 | 30% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +3.66% a year (all months +5.62%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 11.74% | 0.60 | 10% | 1.82% dividends +2.77% net buybacks + 2.8% real growth + 2.5% inflation +0.97% valuation change + 0.93% variance add-back (net payout from WRDS 2008-05; CAPE 23.4 reverting to 25.7 over 10y). |
| `implied_erp_cape` | 7.71% | 0.50 | 25% | 4.28% real earnings yield (1/CAPE, CAPE 23.4) + 2.5% expected inflation + 0.93% variance add-back. |
| `survey_consensus` | 7.43% | 0.50 | 20% | SPF median STOCK10 6.50% a year over 10 years + 0.93% variance add-back. |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.59% | 0.48 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 17%, inverse_gordon 26%, implied_erp_cape 22%, survey_consensus 22%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 30%, `implied_erp_cape` 25%, `survey_consensus` 20%, `historical_erp` 15%, `inverse_gordon` 10%. Final estimate 7.85%, inside the hard [6.89, 11.74] range Exhibit 4 requires.

> Final estimate: 7.85%, a custom blend of regime_adjusted 30%, implied_erp_cape 25%, survey_consensus 20%, historical_erp 15% and inverse_gordon 10%. This is 0.74pp below the auto-blend and inside the [6.89, 11.74] range. With a 1.64% T-bill, it implies an arithmetic premium of about 6.2% and a Sharpe ratio near 0.46 at 13.62% volatility. That is a full equity premium, appropriate when entering a downturn with valuations near average, without assuming the buyback-inflated Gordon build holds through a recession.

The main adjustment is cutting the Gordon weight. Its net payout yield is a cyclical peak, and its growth and valuation-reversion inputs are generous for a 3-year recession-start horizon. The other four methods agree within about 1pp of each other, which is the real signal here.

historical_erp gets only 15% because its 1990-2008 sample includes the late-1990s re-rating.

survey_consensus is a fresh SPF read and a 10-year view; it anchors the middle.

On the key considerations:
- (1) As 60% of the IPS benchmark, this estimate drives tracking-error figures across the pipeline, another reason to avoid a large departure from the method cluster.
- (2-3) Concentration and technology dominance are weaker in 2008 than the asset file describes. The index is then heavier in financials and energy, which raises its exposure to the credit-led recession now under way rather than to real-yield duration risk.

Confidence is medium: dispersion is moderate, the regime call is only medium-confidence, and the recession-conditional evidence is thin.

The governing IPS (config/ips.yaml) is ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.89% | the most pessimistic available candidate is `regime_adjusted` at 6.89%, -0.96pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +3.66% a year (all months +5.62%); credibility weight 0.19, plus 1.64% T-bill. |
| **base** | 7.85% | The judge's estimate, 7.85%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.74% | the most optimistic available candidate is `inverse_gordon` at 11.74%, +3.89pp against the judged estimate. 1.82% dividends +2.77% net buybacks + 2.8% real growth + 2.5% inflation +0.97% valuation change + 0.93% variance add-back (net payout from WRDS 2008-05; CAPE 23.4 reverting to 25.7 over 10y). |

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
- `SPY` (etf): 1993-02-28 to 2008-05-31, 184 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
