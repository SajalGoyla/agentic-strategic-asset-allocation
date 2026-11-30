# International Developed — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.45%** over 3 years, nominal, against expected volatility of 13.88%. Judge confidence **low**, selection by **custom blend** (`regime_adjusted` 40%, `historical_erp` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%). The 5 available candidates span 5.30%–10.44% (5.14pp), described as **moderate** dispersion.

## 2. The asset class

**International Developed** (equity), tracked by `EFA` against MSCI EAFE.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE against the US; local long yields (German, Japanese, UK) as the discount rate
- **Return history from** 1983-02-28 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50), with growth at -0.59 and financial conditions at -0.56. Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman methods. Black-Litterman is unavailable before 2010, so regime_adjusted carries the largest weight (40%). Its input is thin: 14 past recession months, mostly 1990-91 and 2001, and a 0.19 credibility weight. The +7.63% post-recession premium is therefore mostly shrunk toward the unconditional +4.42%, which is why the method lands at 6.67% and not higher. EAFE is about 60% Europe and a fifth Japan, so a US-dated recession label maps imperfectly onto two different cycles. European energy costs at oil's mid-2008 peak and a fragile Japanese recovery point to a synchronised slowdown, not an offset. That supports weighting regime_adjusted over a long-run average, not abandoning it. The 1y return of -2.9% after a 3y run of +16.6% shows a cycle turning, not one already reset.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -2.91% | 13.52% | -0.39 | -0.53 | -14.7% | -7.8% | 42% |
| 3y (36m) | 16.57% | 10.86% | 1.11 | 1.80 | -14.7% | -7.8% | 67% |
| 5y (60m) | 18.96% | 10.84% | 1.39 | 2.50 | -14.7% | -7.8% | 70% |
| 10y (120m) | 6.68% | 14.63% | 0.28 | 0.40 | -46.6% | -12.7% | 59% |
| since_1990 (221m) | 6.92% | 14.30% | 0.26 | 0.36 | -46.6% | -12.7% | 58% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| emerging_markets | +0.82 | short_treasuries | -0.37 |
| us_large_cap | +0.79 | intermediate_treasuries | -0.29 |
| us_small_cap | +0.76 | long_treasuries | -0.22 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Both valuation candidates look generous, and I mark both down for different reasons. implied_erp_cape (10.44%) is not CAPE-based here. It uses a trailing aggregate WRDS earnings yield of 6.98% taken at what is likely a cyclical earnings peak. EAFE is heavy in financials and industrials, whose 2007-08 earnings were most inflated and most exposed to the credit crisis, so a trailing E/P overstates the sustainable yield. It gets 15%, below its confidence share. inverse_gordon (9.47%) pairs a dividend-only yield with SPF US real growth of 2.75% and US inflation. Aggregate European and Japanese nominal growth is structurally lower, so the growth term is overstated. The missing buyback data understates the payout but matters less outside the US, so on net the figure is too high; it gets 20%. Key consideration 4 applies: EAFE always looks cheap against the US partly because of sector mix (less technology, more financials and staples) and governance. I treat the structural part of the discount as not closing and credit only a modest sentiment-driven reversion over 3 years. Consideration 5: none of the available candidates is anchored to Bund, JGB or Gilt yields. historical_erp adds a US T-bill (1.64%) depressed by Fed easing. Local long rates around 4-5% in Germany and the UK suggest that figure understates a local-rate build-up, so I do not lean on it exclusively (25%).

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0330 | -0.390 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0027 | -0.220 | price against its 10-month moving average |
| mean_reversion | +0.4812 | -0.320 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0330 | -0.444 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is -0.24, and every technical signal is negative: 12-1 momentum -0.39, relative momentum -0.44, trend -0.22, mean reversion -0.32 after the strong 2003-07 run. The macro alignments for growth and financial conditions are also negative. The signals argue against the valuation methods' 9.5-10.4% and support holding the estimate below the 7.95% auto-blend, which I do. I do not go to the 5.30% floor, because negative 3-month-to-1-year momentum is a weak predictor over a 3-year horizon and recessions historically seed above-average forward returns. Currency: the estimate assumes zero currency contribution. EFA is unhedged, and with the dollar near multi-decade lows (EUR/USD around 1.58), a recession-driven flight to the dollar is a material downside risk. That is a reason to treat the risk around the estimate as skewed negative rather than to add a positive FX term.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.2079 | -0.122 | correlation with the growth score (+0.21) times its level today (-0.59) |
| inflation_alignment | -0.0141 | +0.001 | correlation with the inflation score (-0.01) times its level today (-0.10) |
| monetary_policy_alignment | -0.0555 | -0.015 | correlation with the monetary_policy score (-0.06) times its level today (+0.27) |
| financial_conditions_alignment | +0.3193 | -0.177 | correlation with the financial_conditions score (+0.32) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.88%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.30% | 0.31 | 25% | +3.66% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 6.67% | 0.40 | 40% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +7.63% a year (all months +4.42%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 9.47% | 0.29 | 20% | 3.26% dividends +0.00% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.96% variance add-back (dividends from WRDS 2008-05; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 10.44% | 0.35 | 15% | 6.98% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 0.96% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.95% | 0.34 | — | Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 22%, implied_erp_cape 26%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 40%, `historical_erp` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%. Final estimate 7.45%, inside the hard [5.30, 10.44] range Exhibit 4 requires.

> The final estimate is 7.45%: regime_adjusted 40%, historical_erp 25%, inverse_gordon 20% and implied_erp_cape 15%. This is 0.5pp below the 7.95% auto-blend and well inside the 5.30-10.44% range. Dispersion is moderate (5.14pp) and reflects a real split. Backward-looking methods sit at 5.3-6.7%, while cash-flow methods at 9.5-10.4% rest on peak trailing earnings and US growth assumptions. I down-weighted the two valuation methods for those specific input flaws (cyclical E/P, US SPF growth applied abroad, no local-yield anchor) rather than for scepticism of valuation per se. Following key consideration 4, I treated EAFE's discount to the US as largely structural (sector mix, governance), so the valuation methods are not given credit for full reversion. The markdown is larger than the paper's -0.3% because the 2008 recession regime and uniformly negative signals justify it. The estimate assumes no currency contribution, with dollar strength the main downside risk for an unhedged holding, and implies a Sharpe of roughly 0.42 at 13.88% volatility. Confidence is low: Black-Litterman and survey candidates are unavailable, the regime sample is thin, and the earnings base is likely to fall. The governing IPS (config/ips.yaml) is ratified for this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.30% | the most pessimistic available candidate is `historical_erp` at 5.30%, -2.15pp against the judged estimate. +3.66% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 7.45% | The judge's estimate, 7.45%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.44% | the most optimistic available candidate is `implied_erp_cape` at 10.44%, +2.99pp against the judged estimate. 6.98% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 0.96% variance add-back. |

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
- `EFA` (etf): 2001-09-30 to 2008-05-31, 81 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
