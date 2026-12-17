# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.26%** over 3 years, nominal, against expected volatility of 19.44%. Judge confidence **low**, selection by **custom blend** (`inverse_gordon` 35%, `bl_equilibrium` 30%, `implied_erp_cape` 20%, `historical_erp` 15%). The 6 available candidates span 6.85%–12.54% (5.68pp), described as **moderate** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle: restrictive real rates (monetary policy -0.32), above-trend inflation and widening high-yield spreads, with a 25-40% recession probability, though at only 0.40 confidence. Per Exhibit 4, late-cycle tilts toward valuation and regime methods. The regime_adjusted candidate cannot serve that role here. Its components show it conditioned on the 155 past months labelled 'expansion', not late-cycle, so it answers a question about a different regime. It is also barely distinct from the unconditional premium (7.65% vs 8.04%, credibility 0.72). I gave it zero weight rather than treat it as regime information. Small caps are the most rate-sensitive equity sleeve (consideration 3). Their floating-rate and short-maturity debt means restrictive short rates bite directly on interest coverage. Widening HY spreads hit their refinancing cost harder than large caps'. Both argue against the backward-looking upper end of the range.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 11.11% | 17.02% | 0.48 | 0.93 | -8.7% | -5.2% | 58% |
| 3y (36m) | 16.33% | 18.55% | 0.68 | 1.21 | -19.0% | -8.4% | 61% |
| 5y (60m) | 5.93% | 20.75% | 0.19 | 0.30 | -25.1% | -9.9% | 55% |
| 10y (120m) | 8.95% | 20.62% | 0.40 | 0.60 | -32.3% | -21.5% | 63% |
| since_1990 (443m) | 9.49% | 19.38% | 0.43 | 0.62 | -52.5% | -21.5% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.89 | cash | -0.05 |
| us_large_cap | +0.86 | short_treasuries | +0.05 |
| intl_developed | +0.77 | gold | +0.05 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Small-cap valuation has to be read through the lens of consideration 2. Roughly 40% of Russell 2000 names lose money, so aggregate P/E and CAPE are unstable. The implied_erp_cape candidate uses IWM's trailing earnings yield (6.97%). Vendor P/E excludes loss-makers, so this is effectively the profitable-subset yield, and it overstates the earnings yield on the whole index. It also treats all earnings as a real return, ignoring the heavy dilution small caps run. I therefore weighted it 0.20, below its share in the auto-blend. The inverse_gordon candidate captures that dilution explicitly: net buybacks are -0.90%, meaning issuance exceeds repurchases and largely offsets the 1.27% dividend yield. It is the low anchor at 6.85% with no valuation drift assumed, and I weighted it most heavily. Judged against corporate debt (consideration 1), a ~7% profitable-subset earnings yield is roughly level with high-yield yields in a widening-spread environment, and below it once loss-makers are included. That is no clear equity-risk compensation over HY. Against large cap, the relative-value discount is the main bull argument. However, a 3-year horizon is short for that discount to close, so I did not lean on it. No price/book or EV/sales candidate exists in the inputs, so the relative lens could only be applied qualitatively.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1391 | +0.130 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0132 | -0.264 | price against its 10-month moving average |
| mean_reversion | +0.5067 | -0.442 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1391 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite of +0.07 is near neutral, and it hides a split. Relative momentum is strong (+0.67), but trend is negative (-0.26, price below its 10-month average), and mean reversion is -0.44 after a 16.3% annualised 3-year run. The macro alignment signals are all slightly negative. They point the same way as the late-cycle, rate-sensitivity argument, but their magnitudes are tiny. Nothing in the signals supports the 12%+ historical and regime figures. The stretched 36-month run and broken trend mildly support keeping the estimate below the auto-blend's 10.41%. I hedge rather than fully follow the valuation methods because relative momentum versus the other 17 classes remains positive.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0028 | +0.097 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0620 | -0.004 | correlation with the growth score (-0.06) times its level today (+0.07) |
| inflation_alignment | +0.1565 | -0.027 | correlation with the inflation score (+0.16) times its level today (-0.17) |
| monetary_policy_alignment | +0.0916 | -0.029 | correlation with the monetary_policy score (+0.09) times its level today (-0.32) |
| financial_conditions_alignment | +0.2767 | -0.006 | correlation with the financial_conditions score (+0.28) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (19.44%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 12.54% | 0.50 | 15% | +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 12.04% | 0.40 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.65% a year (all months +8.04%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 9.05% | 0.40 | 30% | Equilibrium excess return +4.77% at a 4.8% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 6.85% | 0.42 | 35% | 1.27% dividends -0.90% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (net payout from WRDS 2025-12, rolled forward by IWM's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 11.35% | 0.35 | 20% | 6.97% real earnings yield (IWM trailing earnings yield) + 2.5% expected inflation + 1.89% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.41% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 35%, `bl_equilibrium` 30%, `implied_erp_cape` 20%, `historical_erp` 15%. Final estimate 9.26%, inside the hard [6.85, 12.54] range Exhibit 4 requires.

> I chose a custom blend of 9.26%: inverse_gordon 0.35, bl_equilibrium 0.30, implied_erp_cape 0.20, historical_erp 0.15, regime_adjusted 0. The auto-blend's 10.41% gives equal-ish weight to two backward-looking candidates (historical 12.54%, regime 12.04%). Both are anchored on a 1990-2026 sample and are inappropriate in a late-cycle, restrictive-rate setting for the most rate-sensitive equity sleeve. The regime candidate is also conditioned on expansion rather than the late-cycle call, so I dropped it. inverse_gordon gets the largest weight because it is the only candidate that prices small caps' persistent net dilution. bl_equilibrium gets substantial weight because it is a neutral, valuation-free anchor in a moderate-dispersion, low-confidence environment, even though its market weights are ETF-AUM proxies. implied_erp_cape is kept at reduced weight because its profitable-subset earnings yield overstates the index's (consideration 2). historical_erp retains a small weight to reflect the long-run small-cap premium and the relative-value discount to large cap. The result implies a premium of about 5.0pp over the 4.28% T-bill and a Sharpe near 0.26 at 19.44% volatility. That is roughly at or modestly above a large-cap equilibrium-style return, and only modestly above high-yield yields, consistent with judging this asset relative to large cap and corporate debt (consideration 1). Consideration 5 (June reconstitution) supports relying on the index total-return series used by the historical candidates rather than reconstructions, but does not change the weights. Consideration 4 (domestic revenue) makes this a cleaner bet on the US cycle the macro view flags as late. Confidence is low, given the 0.40 regime confidence and the estimate's dependence on contested earnings measures. Governing IPS (config/ips.yaml) status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.85% | the most pessimistic available candidate is `inverse_gordon` at 6.85%, -2.41pp against the judged estimate. 1.27% dividends -0.90% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (net payout from WRDS 2025-12, rolled forward by IWM's price change; no long valuation history, drift 0). |
| **base** | 9.26% | The judge's estimate, 9.26%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.54% | the most optimistic available candidate is `historical_erp` at 12.54%, +3.28pp against the judged estimate. +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- `IWM` (etf): 2000-06-30 to 2026-11-30, 318 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
