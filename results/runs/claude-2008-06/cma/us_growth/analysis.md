# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.30%** over 3 years, nominal, against expected volatility of 16.63%. Judge confidence **low**, selection by **custom blend** (`regime_adjusted` 35%, `implied_erp_cape` 35%, `historical_erp` 15%, `inverse_gordon` 15%). The 5 available candidates span 5.03%–10.07% (5.04pp), described as **moderate** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession, 55-75% probability, with stagflationary pressure from energy. That constrains how far the Fed can ease, which matters for US Growth, the longest-duration equity sleeve. Its return depends on the discount-rate channel, and the usual relief from falling rates in a recession is capped while headline inflation stays high. Exhibit 4 tilts recession judgments toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable here because not all 18 ETFs were listed by 2008, so regime_adjusted takes the largest share (35%). Its own evidence is thin: 14 recession months with a 0.19 credibility weight. So I do not go further toward its 5.03% floor. The regime view also argues against inverse_gordon, discussed under valuation, and I cut it from 28% to 15%.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -0.72% | 13.06% | -0.24 | -0.32 | -13.8% | -7.9% | 42% |
| 3y (36m) | 8.11% | 10.03% | 0.43 | 0.66 | -13.8% | -7.9% | 56% |
| 5y (60m) | 8.95% | 9.63% | 0.63 | 0.99 | -13.8% | -7.9% | 60% |
| 10y (120m) | 1.58% | 18.43% | -0.00 | -0.01 | -61.9% | -17.8% | 52% |
| since_1990 (221m) | 9.02% | 16.55% | 0.36 | 0.52 | -61.9% | -17.8% | 59% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.94 | short_treasuries | -0.35 |
| us_value | +0.73 | intermediate_treasuries | -0.30 |
| intl_developed | +0.73 | long_treasuries | -0.24 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 1 points to the paper's -2.0pp markdown, the largest in the universe. That figure reflects 2026 valuations, when growth earnings yields sat near the risk-free rate. In mid-2008 the picture is different. After the 2000-02 derating the sleeve has a 4.37% real earnings yield, roughly a P/E in the low 20s. That is still above the broad market but far from the extremes where the valuation methods collapse toward zero (consideration 4). As a result, the valuation candidates here are not the low outliers. implied_erp_cape (8.25%) is mid-range, and inverse_gordon (10.07%) is the top of the range. I treat inverse_gordon as overstated for three reasons. Its 2.33% net buyback yield comes from WRDS 2008-05 data that reflect the 2007 buyback peak, and buybacks fall sharply in recessions. It pairs that payout with full trend GDP growth during a recession. And it assumes zero valuation drift only because no long valuation anchor exists outside US Large Cap, not because the sleeve is fairly priced. I give implied_erp_cape a full 35% as the cleaner valuation read. My markdown is therefore modest, -0.47pp against the auto-blend, and not the largest in the universe. That is justified because valuations in 2008 do not carry the 2026 stretch that drove the paper's figure.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0323 | -0.353 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0161 | -0.151 | price against its 10-month moving average |
| mean_reversion | +0.2496 | +0.115 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0323 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bearish at -0.15. Momentum (-0.35) and relative momentum (-0.33) are weak, and the trend is below the 10-month average (-0.15). Mean reversion is slightly positive (+0.11), because the 36-month run is not stretched. Macro alignment is small: the sleeve's measured correlations with the growth and financial-conditions scores are low, so the deteriorating macro backdrop transmits only weakly through the scored signals. Overall the signals support shading the estimate below the confidence-weighted 7.77% rather than above it. They are not strong enough to justify anchoring on the 5.03% regime floor, so I hedge toward the middle of the range rather than the bottom.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.1530 | -0.090 | correlation with the growth score (+0.15) times its level today (-0.59) |
| inflation_alignment | +0.0363 | -0.003 | correlation with the inflation score (+0.04) times its level today (-0.10) |
| monetary_policy_alignment | -0.0496 | -0.014 | correlation with the monetary_policy score (-0.05) times its level today (+0.27) |
| financial_conditions_alignment | +0.1712 | -0.095 | correlation with the financial_conditions score (+0.17) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.63%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.61% | 0.31 | 15% | +5.97% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 5.03% | 0.40 | 35% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.40% a year (all months +3.86%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 10.07% | 0.42 | 15% | 1.11% dividends +2.33% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.38% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.25% | 0.35 | 35% | 4.37% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 1.38% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.77% | 0.37 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%. |

## 10. The judgment

Selection: **custom blend** — `regime_adjusted` 35%, `implied_erp_cape` 35%, `historical_erp` 15%, `inverse_gordon` 15%. Final estimate 7.30%, inside the hard [5.03, 10.07] range Exhibit 4 requires.

> Final estimate: 7.30%, built as 35% regime_adjusted (5.03), 35% implied_erp_cape (8.25), 15% historical_erp (7.61) and 15% inverse_gordon (10.07). This sits inside the 5.03-10.07 range and 0.47pp below the auto-blend. Reasoning: (1) The recession regime and bearish technicals justify lifting the regime-adjusted weight, but its 14-month sample limits how far I lean on it. (2) inverse_gordon is down-weighted because its peak-cycle buyback yield and trend-growth assumption overstate the cash return in a recession; I did not exclude it, since net payout is a legitimate input. (3) implied_erp_cape is the more reliable valuation anchor at mid-2008 multiples. (4) historical_erp is kept small: the 1990-2008 sample includes the 1990s growth bubble, and the 10-year return is only 1.58% with a -61.9% drawdown. On the other key considerations: US Growth correlates above 0.9 with US Large Cap, so this CMA is a tilt on large cap, not an independent return source, and PC agents should treat combined holdings as concentrated. Mega-cap concentration in 2008 is below 2026 levels but still reduces effective breadth. As the longest-duration equity, the sleeve is more exposed than other equities if stagflation keeps rates from falling. Confidence is low given recession uncertainty, the missing Black-Litterman and survey candidates, and the moderate 5pp dispersion. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.03% | the most pessimistic available candidate is `regime_adjusted` at 5.03%, -2.27pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.40% a year (all months +3.86%); credibility weight 0.19, plus 1.64% T-bill. |
| **base** | 7.30% | The judge's estimate, 7.30%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 10.07% | the most optimistic available candidate is `inverse_gordon` at 10.07%, +2.77pp against the judged estimate. 1.11% dividends +2.33% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.38% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The most expensive sleeve, and the paper's largest markdown.** Exhibit 8 gives US Growth a -2.0% adjustment to the auto-blend, the largest in the universe, with the judge putting 60% weight on valuation methods and 5% on the historical ERP. If your markdown here is not the largest of the equity sleeves, justify why.
2. **Longest-duration equity in the universe.** The most rate-sensitive equity sleeve on the discount-rate channel, as distinct from US Small Cap's coverage-ratio channel.
3. **Extreme concentration.** The top ten names can exceed half the index, so this is a concentrated position in a handful of mega-cap technology companies, not a diversified growth exposure. Effective breadth is far below the nominal constituent count.
4. **Valuation methods can produce very low or negative estimates.** When the earnings yield sits near or below the risk-free rate, the implied-ERP and inverse-Gordon builds return an equity premium near zero. That is information, not an error, but it is also why the candidate range for this asset is the widest in the universe. Do not let one extreme candidate drag the blend without saying so.
5. **It overlaps US Large Cap almost completely.** The two correlate above 0.9, so growth is a tilt on top of large cap rather than a separate holding. A portfolio holding both is concentrating, and the PC agents will not see that unless the CMAs make the overlap clear.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2008-05-31, 96 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
