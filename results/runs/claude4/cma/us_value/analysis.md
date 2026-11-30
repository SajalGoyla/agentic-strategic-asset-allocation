# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.53%** over 3 years, nominal, against expected volatility of 14.84%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 35%, `implied_erp_cape` 20%, `historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 15%). The 6 available candidates span 8.00%–11.99% (3.99pp), described as **moderate** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, with sticky inflation, and gives it only 0.35 confidence and a 20-30% recession probability. Exhibit 4 says late-cycle should tilt toward the valuation and regime-adjusted methods, while a clean expansion would default to the auto-blend. Because the regime label is weak, I do not let the expansion-conditioned regime_adjusted figure (11.71%) drive the estimate. Its 7.77% forward excess return is barely above the unconditional 7.43% anyway, so the regime adds little. I tilt toward the cash-flow methods instead. For value this tilt is less costly than for other equity sleeves. Value is short-duration equity with positive Rates and Inflation sensitivity, and it is heavy in financials and energy. A sticky-inflation, still-tight policy backdrop supports bank net interest margins and the oil complex, which is why I do not push the estimate down to the equilibrium floor. The measured monetary-policy and inflation alignments are near zero, so this is a qualitative support, not a scored one.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 23.67% | 11.82% | 1.56 | 2.95 | -4.9% | -4.9% | 83% |
| 3y (36m) | 19.87% | 12.38% | 1.18 | 2.03 | -7.9% | -6.9% | 75% |
| 5y (60m) | 11.73% | 14.98% | 0.57 | 0.89 | -17.8% | -8.8% | 63% |
| 10y (120m) | 11.24% | 15.56% | 0.61 | 0.91 | -26.7% | -17.4% | 65% |
| since_1990 (441m) | 10.03% | 14.79% | 0.54 | 0.78 | -55.4% | -17.4% | 64% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.91 | cash | -0.04 |
| us_small_cap | +0.90 | short_treasuries | +0.05 |
| intl_developed | +0.86 | long_treasuries | +0.09 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 4 applies: dividends and buybacks are a larger share of value's return, so the inverse-Gordon build is more reliable here than for growth. I give it the largest weight. Its components are a 1.78% dividend yield plus 1.72% net buybacks (WRDS 2025-12, rolled forward by IWD's price change), plus nominal GDP growth, with zero valuation drift. Its weakness is the lack of a long valuation history for a drift term. The 3-year return of 19.9% a year has likely re-rated IWD, so the true drift is probably slightly negative and 9.0% is if anything generous. The CAPE-style figure (8.11%) uses a trailing ETF earnings yield. It is a proxy, and it is sensitive to cyclical earnings in financials and energy, so it gets a secondary weight. On consideration 3: no candidate uses a book-based value spread. I read a wide book-based spread as partly a measurement artefact from intangible capital, not a cheapness signal. I therefore add no value-spread premium above the candidates and do not lean toward the historical end on cheapness grounds. Valuations are not cheap after the run, so the historical and equilibrium methods do not get the extra weight that cheap valuations would justify.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2523 | +0.493 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0706 | +0.219 | price against its 10-month moving average |
| mean_reversion | +0.5715 | -0.579 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2523 | +0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.24, but it is split. Relative momentum (+0.78), 12-1 momentum (+0.49) and trend (+0.22) are bullish. Mean reversion (-0.58) flags the 36-month run as stretched. Over a 3-year horizon, momentum persistence is weak and mean reversion matters more. The macro alignments net to roughly zero apart from financial conditions (+0.13) and regime fit (+0.17). The signals therefore support keeping the estimate in the middle of the range, not at the backward-looking top. They argue against the 11-12% historical and regime figures and modestly against the 8.0% equilibrium floor. The final 9.5% sits slightly below the auto-blend's 9.9%, which hedges the mean-reversion signal without overriding the positive macro tilt.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0036 | +0.166 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0343 | -0.002 | correlation with the growth score (-0.03) times its level today (+0.05) |
| inflation_alignment | +0.0670 | -0.018 | correlation with the inflation score (+0.07) times its level today (-0.27) |
| monetary_policy_alignment | +0.0670 | -0.015 | correlation with the monetary_policy score (+0.07) times its level today (-0.22) |
| financial_conditions_alignment | +0.3605 | +0.127 | correlation with the financial_conditions score (+0.36) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (14.84%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.99% | 0.50 | 15% | +7.96% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 11.71% | 0.40 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.77% a year (all months +7.43%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 8.00% | 0.40 | 15% | Equilibrium excess return +3.97% at a 5.0% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | 9.00% | 0.42 | 35% | 1.78% dividends +1.72% net buybacks + 2.1% real growth + 2.3% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2025-12, rolled forward by IWD's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.11% | 0.35 | 20% | 4.71% real earnings yield (IWD trailing earnings yield) + 2.3% expected inflation + 1.10% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 9.90% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 35%, `implied_erp_cape` 20%, `historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 15%. Final estimate 9.53%, inside the hard [8.00, 11.99] range Exhibit 4 requires.

> I chose a custom blend: inverse_gordon 35%, implied_erp_cape 20%, and historical_erp, regime_adjusted and bl_equilibrium at 15% each. This gives 9.53%, inside the [8.00, 11.99] range and about 0.4pp below the auto-blend. The auto-blend gives the backward-looking historical and regime methods 43% combined. Their 1990-2026 samples include strong equity returns, and they follow a 3-year run of about 20% a year that the mean-reversion signal flags. I therefore cut them to 30% and raised the payout-based Gordon build, which key consideration 4 identifies as more reliable for value. Black-Litterman reflects ETF investors' holdings (a 5% market weight), not the value premium, so it stays at a modest 15% as an anchor. Consideration 1 (short duration, positive rates sign) and consideration 2 (bank margins and oil exposure) are why I did not move toward the 8% floor despite a stretched recent run. On consideration 3, I take the book-spread-as-artefact reading and add no value premium. On consideration 5, no method is affected, but portfolio construction should note that this sleeve and us_growth share some names, so their combined weight double-counts them. Volatility is 14.84% from the covariance matrix, giving a Sharpe ratio of about 0.37 over the 4.03% T-bill, which is plausible. Confidence is medium because dispersion is moderate (3.99pp) and the regime call is low-confidence. The governing IPS in config/ips.yaml is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.00% | the most pessimistic available candidate is `bl_equilibrium` at 8.00%, -1.53pp against the judged estimate. Equilibrium excess return +3.97% at a 5.0% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| **base** | 9.53% | The judge's estimate, 9.53%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.99% | the most optimistic available candidate is `historical_erp` at 11.99%, +2.46pp against the judged estimate. +7.96% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Short-duration equity.** Value's cash flows arrive sooner than growth's, so it is the one equity sleeve that can benefit from higher rates. Expect its sign on Rates to be the opposite of US Growth's, and treat an estimate that implies otherwise as suspect.
2. **Sector composition is the exposure.** Financials, energy and industrials dominate, so this is partly a bet on bank net interest margins and on the oil price rather than on a style premium in the abstract.
3. **Book value measures less than it used to.** Value screens built on book value penalise firms whose capital is intangible, and intangible investment has grown as a share of the economy. A wide book-based value spread may be a measurement artefact rather than an opportunity. Say which reading you take.
4. **Dividend yield is a larger share of expected return** than for the other equity sleeves, which makes the inverse-Gordon build more reliable here than it is for growth.
5. **Style indices overlap.** Russell splits some companies across both the Value and Growth indices, so this sleeve and `us_growth` are not mutually exclusive holdings and their combined weight double-counts those names.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2026-09-30, 316 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
