# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.43%** over 3 years, nominal, against expected volatility of 19.44%. Judge confidence **medium**, selection by **custom blend** (`bl_equilibrium` 35%, `inverse_gordon` 30%, `historical_erp` 20%, `implied_erp_cape` 15%). The 6 available candidates span 6.85%–12.54% (5.68pp), described as **moderate** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices. Confidence medium (0.40); recession probability 25–35%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 places us late-cycle with restrictive policy (monetary_policy -0.32), stagflationary risk and a 25-35% recession probability. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. The regime_adjusted candidate here cannot serve that role: it conditions on the 155 past months labelled 'expansion', not late-cycle. That is a mismatch with today's classification, so the candidate is mostly a restatement of the unconditional history (12.04% vs 12.54%). I give it zero weight rather than treat it as regime evidence, and the regime_fit signal (+0.10) is discounted for the same reason. Consideration 3 makes the regime matter more for this sleeve than for large cap. Small caps carry more floating-rate and short-dated debt, so restrictive short rates bite through interest coverage directly, not only through the discount rate. A late-cycle slowdown would also hit a mostly domestic revenue base (consideration 4) with no dollar-translation offset. Both points argue for weighting the equilibrium and payout-based anchors over the backward-looking ones.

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

> Following consideration 2, I do not take the implied_erp_cape headline at face value. Its 6.97% earnings yield is IWM's vendor trailing P/E, which excludes the roughly 40% of Russell 2000 constituents with negative earnings. It is therefore the earnings yield of the profitable subset and overstates the index-level earnings yield an IWM holder owns. I keep it at a reduced 15% as the profitable-subset lens, not as an index valuation, and no index-level CAPE exists to anchor reversion. The inverse_gordon candidate (6.85%) is the more honest cash-flow view for this index. Its net buyback term is negative (-0.90%), reflecting real dilution from small-cap equity issuance that a dividend-only yield would miss. Its valuation drift is zero because no long valuation history exists, so it is neutral, not pessimistic, on rerating. Relative to corporate debt (consideration 1), a ~7% profitable-subset earnings yield, falling to well below that once loss-makers are counted, offers little visible cushion over the starting yields high-yield debt typically carries with T-bills at 4.28%. That argues against the top of the range. Relative to large cap, small caps carry higher volatility (19.4%), and the equilibrium premium of 4.77% over cash already reflects that. Price/book and EV/sales, the preferred lenses, are not among the computed inputs, so I make no claim on them.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1391 | +0.130 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0132 | -0.264 | price against its 10-month moving average |
| mean_reversion | +0.5067 | -0.442 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1391 | +0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is close to neutral (+0.07) and internally split. Relative momentum is strong (+0.67, small caps ranking well against the other 17 classes) and 12-1 momentum mildly positive. Against that, mean reversion is -0.44 after a 16.3% annualised 3-year run, and price sits below its 10-month average (trend -0.26). The macro alignment signals are all near zero, because measured correlations with the dimension scores are small. The signals therefore neither confirm the high historical candidates nor demand a move to the floor. They support a hedged estimate in the middle of the range rather than a directional tilt. The stretched 3-year run and broken trend modestly reinforce leaning away from the 12%+ backward-looking figures.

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
| `historical_erp` | 12.54% | 0.50 | 20% | +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 12.04% | 0.40 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.65% a year (all months +8.04%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 9.05% | 0.40 | 35% | Equilibrium excess return +4.77% at a 4.8% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 6.85% | 0.42 | 30% | 1.27% dividends -0.90% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (net payout from WRDS 2025-12, rolled forward by IWM's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 11.35% | 0.35 | 15% | 6.97% real earnings yield (IWM trailing earnings yield) + 2.5% expected inflation + 1.89% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.41% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `bl_equilibrium` 35%, `inverse_gordon` 30%, `historical_erp` 20%, `implied_erp_cape` 15%. Final estimate 9.43%, inside the hard [6.85, 12.54] range Exhibit 4 requires.

> Final estimate is 9.43%. It is a custom blend: Black-Litterman equilibrium 35%, inverse Gordon 30%, historical ERP 20% and the profitable-subset earnings-yield method 15%. The estimate sits inside [6.85, 12.54] and about 1pp below the 10.41% auto-blend. The auto-blend gives 19% to a regime_adjusted figure that conditions on expansion months while stage 1 calls late-cycle, so I removed that weight. I cut historical_erp from 24% to 20%: its 8.26% excess return is a 1990-2026 average, while the trailing 5- and 10-year records (5.9% and 9.0% compound) show a weaker small-cap premium. Adding that historical excess to today's elevated 4.28% T-bill also flatters the total. The implied earnings-yield method is kept small because IWM's P/E excludes loss-makers (consideration 2). Equilibrium and net-payout Gordon carry most of the weight because they are forward-looking and don't depend on the unstable index P/E. The Gordon net-payout figure also captures dilution. The result implies a ~5.15pp premium over cash and a Sharpe of about 0.26 at 19.44% volatility. That is a modest premium over large cap consistent with higher risk, and tempered by late-cycle rate sensitivity and a thin earnings-yield cushion against corporate debt. Confidence is medium given five candidates spanning 5.7pp and no usable index-level valuation anchor. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 6.85% | the most pessimistic available candidate is `inverse_gordon` at 6.85%, -2.58pp against the judged estimate. 1.27% dividends -0.90% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (net payout from WRDS 2025-12, rolled forward by IWM's price change; no long valuation history, drift 0). |
| **base** | 9.43% | The judge's estimate, 9.43%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 12.54% | the most optimistic available candidate is `historical_erp` at 12.54%, +3.11pp against the judged estimate. +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |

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
- **The governing IPS (v0.2) is ratified.**
