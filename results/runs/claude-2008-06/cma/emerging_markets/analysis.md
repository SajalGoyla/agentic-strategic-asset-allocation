# Emerging Markets — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 11.08%** over 3 years, nominal, against expected volatility of 23.48%. Judge confidence **low**, selection by **custom blend** (`implied_erp_cape` 35%, `inverse_gordon` 30%, `historical_erp` 20%, `regime_adjusted` 15%). The 5 available candidates span 10.32%–12.13% (1.81pp), described as **tight** dispersion.

## 2. The asset class

**Emerging Markets** (equity), tracked by `EEM` against MSCI Emerging Markets.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE, which is the cheapest in the universe and has been for years
- **Return history from** 1989-07-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 classifies mid-2008 as recession with stagflationary pressure at only medium confidence (0.50), with a 55-75% recession probability and financial conditions at -0.56. Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable here because the ETF universe was not fully listed before 2010. The regime-adjusted candidate rests on just 14 past recession months, so its credibility weight is only 0.19. Its +18% forward excess return mostly reflects the post-2001 EM boom, a single episode that followed a period when EM started cheap after the 1997-98 crises. That is a thin and episode-specific basis, so I give it less weight than the auto-blend does (15% against 30%). The asset itself has the strongest dollar and global-liquidity sensitivity in the universe. A global recession with tightening financial conditions is exactly when dollar funding stress and multiple compression hit EM hardest, and the regime-adjusted average does not capture that risk.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 20.70% | 23.43% | 0.78 | 1.41 | -18.6% | -8.9% | 67% |
| 3y (36m) | 31.66% | 20.05% | 1.28 | 2.30 | -18.6% | -11.1% | 75% |
| 5y (60m) | 33.05% | 19.01% | 1.45 | 2.62 | -18.6% | -11.1% | 75% |
| 10y (120m) | 15.96% | 23.99% | 0.60 | 0.90 | -44.1% | -26.1% | 63% |
| since_1990 (221m) | 12.51% | 22.53% | 0.46 | 0.67 | -54.0% | -26.1% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.82 | short_treasuries | -0.33 |
| us_small_cap | +0.78 | intermediate_treasuries | -0.31 |
| us_large_cap | +0.75 | long_treasuries | -0.26 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Unlike the 2026 setting in Key consideration 4, EM in June 2008 is not the cheapest market in the universe. The WRDS aggregate earnings yield of 5.49% implies roughly 18x earnings, after a five-year run of about 33% a year. Neither valuation method applies a valuation-drift term, because there is no long anchor history for EM. That makes both candidates conservative only in their yield inputs. A full de-rating over three years would push returns below 10.3%, but the range constraint forbids going lower. The Gordon candidate counts dividends only, with no buyback data. That matters less for EM, where net issuance and dilution are common, so counting zero buybacks is roughly right. It applies US SPF real growth of 2.75% to EM, which understates EM GDP growth, but dilution historically keeps per-share growth well below GDP growth, so I do not adjust it. Both valuation methods include a 2.76pp variance add-back at about 23.5% volatility. That add-back is a large part of each number and is appropriate for an arithmetic mean. Given stretched recent returns, I put the largest combined weight (65%) on the two valuation-based methods.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1827 | +0.108 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0493 | -0.022 | price against its 10-month moving average |
| mean_reversion | +0.8961 | -0.551 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1827 | +0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is only +0.07, and it is internally split. Relative momentum is strong at +0.78, because EM was still among the top performers in early 2008, helped by the commodity spike flowing through Brazil and Russia. Against that, mean reversion is -0.55, after a 3-year return near 32% a year at 20% volatility. Trend is flat at -0.02, as the index sat at its 10-month average after an 18.6% drawdown. The macro alignment signals are small but negative on financial conditions and growth. Read together, the signals do not confirm the backward-looking candidates near 12%. The stretched multi-year run and deteriorating conditions argue for leaning toward the lower, yield-based end of the range, which the blend does. I take no position on fund flows or positioning, because those were not sourced.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.0855 | -0.050 | correlation with the growth score (+0.09) times its level today (-0.59) |
| inflation_alignment | +0.0156 | -0.002 | correlation with the inflation score (+0.02) times its level today (-0.10) |
| monetary_policy_alignment | +0.0083 | +0.002 | correlation with the monetary_policy score (+0.01) times its level today (+0.27) |
| financial_conditions_alignment | +0.2054 | -0.114 | correlation with the financial_conditions score (+0.21) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (23.48%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.99% | 0.31 | 20% | +10.35% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 12.13% | 0.40 | 15% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +18.05% a year (all months +8.73%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 10.32% | 0.29 | 30% | 2.31% dividends +0.00% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 2.76% variance add-back (dividends from WRDS 2008-05; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 10.75% | 0.35 | 35% | 5.49% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 2.76% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 11.35% | 0.34 | — | Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 22%, implied_erp_cape 26%. |

## 10. The judgment

Selection: **custom blend** — `implied_erp_cape` 35%, `inverse_gordon` 30%, `historical_erp` 20%, `regime_adjusted` 15%. Final estimate 11.08%, inside the hard [10.32, 12.13] range Exhibit 4 requires.

> Dispersion is tight at 1.81pp, so the choice moves the estimate by under a point. I nonetheless shade below the 11.35% auto-blend to 11.08%. The weights are 35% implied ERP from CAPE, 30% inverse Gordon, 20% historical ERP and 15% regime-adjusted. The two backward-looking candidates are inflated by the exceptional 2003-2008 EM run: the 10-year history shows a -44% drawdown and the full sample a -54% drawdown, a reminder of how violently those gains can reverse. The regime-adjusted figure also rests on 14 months from one favourable episode. The valuation methods are forward-looking and better suited to late-cycle and recession conditions after a strong run. The asset is the most volatile in the universe at 23.5%, so the estimate implies a Sharpe ratio of about 0.40 over the 1.64% T-bill. That is unremarkable, and risk-based portfolio construction will size the position modestly regardless. The position is largely a bet on China policy and the Taiwan/Korea semiconductor cycle, plus, in 2008, commodity exporters. All of these are exposed to a global recession and to a dollar rebound. No carry or local-rate reasoning from USD EM debt is used, because this is unhedged equity. Confidence is low because of the recession regime and the high volatility. The governing IPS in config/ips.yaml is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 10.32% | the most pessimistic available candidate is `inverse_gordon` at 10.32%, -0.76pp against the judged estimate. 2.31% dividends +0.00% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 2.76% variance add-back (dividends from WRDS 2008-05; no buyback data; no long valuation history, drift 0). |
| **base** | 11.08% | The judge's estimate, 11.08%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.13% | the most optimistic available candidate is `regime_adjusted` at 12.13%, +1.05pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +18.05% a year (all months +8.73%); credibility weight 0.19, plus 1.64% T-bill. |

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
- `EEM` (etf): 2003-05-31 to 2008-05-31, 61 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
