# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.64%** over 3 years, nominal, against expected volatility of 17.80%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 30%, `regime_adjusted` 20%, `inverse_gordon` 40%, `implied_erp_cape` 10%). The 5 available candidates span 7.46%–9.90% (2.44pp), described as **tight** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 classifies mid-2008 as recession with stagflationary pressure, at only medium confidence (0.50). Exhibit 4 tilts recessions toward regime-adjusted and Black-Litterman methods. Black-Litterman is unavailable before 2010, so I cannot use the equilibrium anchor. That leaves regime_adjusted as the only regime-aware candidate, but its 9.86% rests on just 14 recession months since 1990. Those months essentially cover the 1990-91 and 2001 episodes, both followed by strong small-cap recoveries. The method already shrinks that premium heavily (credibility 0.19), and it assumes the trough is near, which is not established: financial conditions are scored -0.56 and recession probability is 55-75%. Small caps are the most rate- and credit-sensitive equity sleeve (consideration 3). Fed easing to about 2% helps their floating-rate debt service. Widening credit spreads and tighter bank lending work the other way, and in 2008 they dominate. That argues against leaning on a recovery-bounce estimate. I give regime_adjusted a meaningful but sub-blend weight of 20% (the auto-blend gives it 27%), honouring the Exhibit 4 tilt without staking the estimate on a thin, recovery-biased sample.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -10.56% | 14.77% | -0.89 | -1.03 | -18.2% | -7.0% | 42% |
| 3y (36m) | 7.90% | 13.29% | 0.34 | 0.50 | -18.2% | -7.0% | 61% |
| 5y (60m) | 12.40% | 14.08% | 0.69 | 1.11 | -18.2% | -7.0% | 65% |
| 10y (120m) | 6.42% | 19.92% | 0.24 | 0.35 | -36.1% | -19.3% | 57% |
| since_1990 (221m) | 10.26% | 17.98% | 0.41 | 0.60 | -36.1% | -19.3% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| emerging_markets | +0.78 | short_treasuries | -0.38 |
| intl_developed | +0.76 | intermediate_treasuries | -0.32 |
| us_large_cap | +0.75 | long_treasuries | -0.23 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Consideration 2 is decisive for implied_erp_cape. Its 5.82% earnings yield is the WRDS aggregate for the whole small-cap group, taken from May 2008 trailing earnings. Two problems follow: a large minority of Russell 2000 constituents lose money, and trailing earnings at a cycle peak will be cut in a recession. The aggregate figure therefore mixes an unstable denominator with peak-cycle profits. I hold it at 10% weight instead of the 24% the blend gives it, because it is structurally the least reliable input for this asset. No price/book or EV/sales lens is among the candidates. inverse_gordon is the most cash-flow-grounded candidate. It counts the 1.62% dividend yield net of 0.99% net issuance; for small caps dilution is real and recurring, so including it is appropriate rather than a quirk. It also assumes no valuation drift, which is neutral rather than generous. I weight it most heavily, at 40%. On the relative-value test (consideration 1), high-yield spreads had widened sharply by mid-2008, putting HY yields roughly at or above the high single digits. A small-cap expected return in the 8-9% range therefore does not clearly beat junior corporate debt on a risk-adjusted basis, which also argues for the lower half of the range. I have no CMA-quality large-cap comparator in this input, so the relative-to-large-cap judgement stays qualitative.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.1467 | -0.642 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0070 | -0.192 | price against its 10-month moving average |
| mean_reversion | +0.2548 | +0.096 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.1467 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is bearish at -0.29. Price signals drive it: relative momentum -0.89 (near the bottom of the 18 asset classes) and 12-1 momentum -0.64. The 1-year return is -10.56% with an -18% drawdown in progress. Macro alignment scores are small because measured correlations with the dimension scores are weak. This understates the asset's intuitive Growth (++) exposure, so I do not read the near-zero macro alignment as reassurance. Mean reversion is only mildly positive (+0.10) because the 3-year run was not stretched. The signals therefore confirm a hedge toward the lower, cash-flow-based end of the range rather than the recovery-driven top. They are a timing input over a 3-year horizon, though, and the range is tight, so I let them move the estimate modestly below the auto-blend rather than pinning it at the minimum.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.0547 | -0.032 | correlation with the growth score (+0.05) times its level today (-0.59) |
| inflation_alignment | +0.0589 | -0.006 | correlation with the inflation score (+0.06) times its level today (-0.10) |
| monetary_policy_alignment | +0.0137 | +0.004 | correlation with the monetary_policy score (+0.01) times its level today (+0.27) |
| financial_conditions_alignment | +0.1897 | -0.105 | correlation with the financial_conditions score (+0.19) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (17.80%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.99% | 0.31 | 30% | +7.35% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 9.86% | 0.40 | 20% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +11.42% a year (all months +7.47%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 7.46% | 0.42 | 40% | 1.62% dividends -0.99% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.58% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.90% | 0.35 | 10% | 5.82% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 1.58% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 9.01% | 0.37 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 30%, `regime_adjusted` 20%, `inverse_gordon` 40%, `implied_erp_cape` 10%. Final estimate 8.64%, inside the hard [7.46, 9.90] range Exhibit 4 requires.

> Dispersion is tight (2.44pp), so the choice moves the estimate by at most about a point. The decision is mainly about which inputs deserve trust in a recession with tightening credit. I use a custom blend: inverse_gordon 40%, historical_erp 30%, regime_adjusted 20%, implied_erp_cape 10%. The weighted average is 8.64%, inside [7.46, 9.90] and about 0.4pp below the 9.01% auto-blend. Three reasons drive the departure from confidence weights. First, implied_erp_cape relies on an index-level earnings yield distorted by loss-makers and peak-cycle earnings (consideration 2), so I cut its weight. Second, regime_adjusted rests on 14 recession months that embed recovery bounces, while small caps' floating-rate, credit-dependent balance sheets make them vulnerable to the deepening credit stress (consideration 3). Third, the net-payout Gordon estimate correctly charges small caps for their persistent dilution and needs no earnings figure. historical_erp keeps a substantial weight as a long-run anchor, since 1990-2008 has been a reasonable sample for the small-cap premium. The asset is mostly domestic (consideration 4), so the estimate is a clean bet on the US cycle and offers no dollar hedge. Against high-yield debt at widened spreads, the relative-value case for small caps is weak (consideration 1), consistent with sitting below the blend. The index total-return series underlies historical_erp, which properly reflects June reconstitution effects (consideration 5). Volatility is 17.80% from the covariance matrix. The governing IPS (config/ips.yaml) is ratified. Confidence is medium: the regime call is only 0.50, Black-Litterman and survey anchors are missing, and small-cap earnings inputs are unreliable.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.46% | the most pessimistic available candidate is `inverse_gordon` at 7.46%, -1.18pp against the judged estimate. 1.62% dividends -0.99% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.58% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| **base** | 8.64% | The judge's estimate, 8.64%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.90% | the most optimistic available candidate is `implied_erp_cape` at 9.90%, +1.26pp against the judged estimate. 5.82% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 1.58% variance add-back. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Judge it against large cap and against corporate debt, not in isolation.** §3.3 names this explicitly for this agent. The small-cap case is almost always a relative-value case: the discount to large cap, and whether small-cap earnings yields beat high-yield debt.
2. **A large minority of the index does not earn money.** The share of Russell 2000 constituents with negative trailing earnings is commonly cited near 40%, which makes index-level P/E and CAPE unstable or meaningless. Prefer price/book, EV/sales or the earnings yield of the profitable subset, and say which you used.
3. **The most rate-sensitive equity sleeve.** Small caps carry more floating-rate and shorter-maturity debt than large caps, so a rise in short rates hits interest coverage directly rather than only through the discount rate.
4. **Mostly domestic revenue.** Less direct dollar translation exposure than large cap, which makes it a cleaner read on the US cycle and a poor hedge against a weak dollar.
5. **June reconstitution.** The annual Russell rebalance moves names in and out mechanically, so a long price history embeds turnover effects that are not a holding return. It is a reason to trust the index total-return series over any reconstructed one.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2008-05-31, 96 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
