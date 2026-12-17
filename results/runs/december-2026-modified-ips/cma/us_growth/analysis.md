# US Growth — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.83%** over 3 years, nominal, against expected volatility of 16.95%. Judge confidence **medium**, selection by **custom blend** (`inverse_gordon` 30%, `implied_erp_cape` 30%, `bl_equilibrium` 30%, `historical_erp` 5%, `regime_adjusted` 5%). The 6 available candidates span 8.03%–13.94% (5.92pp), described as **moderate** dispersion.

## 2. The asset class

**US Growth** (equity), tracked by `IWF` against Russell 1000 Growth.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** CAPE and the implied ERP; both will read expensive, and the question is how much to mark down
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late cycle, but only at low confidence (0.40). The scores show restrictive monetary policy (-0.32), soft inflation (-0.17) and widening high-yield spreads, with a 25-40% recession probability. Exhibit 4 tilts late-cycle judgments toward valuation and regime-adjusted methods, but the regime_adjusted candidate here is mislabeled for this purpose. Its premium (+9.86%) and the regime_fit signal (+0.27) both condition on past 'expansion' months, not late-cycle ones. So 13.94% is the historical premium for the wrong regime, and I cut that method to 5%, well below its 0.40 confidence would imply. Restrictive real rates matter more for US Growth than for any other equity sleeve. It is the longest-duration equity in the universe, so it reprices through the discount-rate channel. That is a reason to lean toward valuation- and equilibrium-based anchors rather than backward-looking ones.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -6.23% | 19.46% | -0.43 | -0.67 | -12.8% | -6.1% | 33% |
| 3y (36m) | 15.76% | 16.40% | 0.72 | 1.21 | -12.8% | -8.4% | 61% |
| 5y (60m) | 8.85% | 19.45% | 0.34 | 0.51 | -30.7% | -12.2% | 57% |
| 10y (120m) | 16.58% | 18.05% | 0.81 | 1.30 | -30.7% | -12.2% | 66% |
| since_1990 (443m) | 10.87% | 16.88% | 0.54 | 0.80 | -61.9% | -17.8% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.94 | cash | -0.01 |
| us_small_cap | +0.76 | short_treasuries | +0.10 |
| us_value | +0.72 | gold | +0.15 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The two valuation candidates agree closely. Inverse Gordon gives 8.03% and implied ERP gives 8.06%. That agreement holds although Gordon is built from net payout (0.73% dividends + 1.27% net buybacks) plus nominal growth, and implied ERP from IWF's 4.13% trailing earnings yield. Both sit at the bottom of the range, and the Gordon figure is generous rather than conservative: its valuation-change term is set to zero only because there is no long CAPE history for this sleeve to anchor a reversion. A drift term would push it lower still. The earnings yield is barely below the 4.28% T-bill, so the implied equity premium is close to zero. That is information about how expensive this sleeve is, not a data error (key consideration 4). I give the valuation methods 60% combined, matching the paper's Exhibit 8 judgment. I do not go further, because valuation mean reversion is slow over a 3-year horizon.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0064 | -0.351 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0545 | -0.560 | price against its 10-month moving average |
| mean_reversion | +0.4813 | -0.177 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0064 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> Signals point the same way as the valuation methods, not the historical ones. The composite is -0.12, trend is -0.56 (price below its 10-month average), 12-1 momentum is -0.35 and relative momentum is -0.11, and the trailing 1-year return was -6.23%. The macro-alignment signals are all near zero, so the bearish tilt comes mainly from price action. The one positive signal, regime_fit (+0.27), carries the same expansion-label problem as the regime_adjusted candidate and I discount it. No signal argues for moving toward the 13-14% historical and regime figures, so I do not hedge against the valuation-led direction.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0069 | +0.269 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0784 | -0.006 | correlation with the growth score (-0.08) times its level today (+0.07) |
| inflation_alignment | +0.1523 | -0.026 | correlation with the inflation score (+0.15) times its level today (-0.17) |
| monetary_policy_alignment | +0.0704 | -0.022 | correlation with the monetary_policy score (+0.07) times its level today (-0.32) |
| financial_conditions_alignment | +0.2844 | -0.006 | correlation with the financial_conditions score (+0.28) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (16.95%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 13.33% | 0.50 | 5% | +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 13.94% | 0.40 | 5% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 8.79% | 0.40 | 30% | Equilibrium excess return +4.51% at a 7.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | 8.03% | 0.42 | 30% | 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 8.06% | 0.35 | 30% | 4.13% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.60% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `inverse_gordon` 30%, `implied_erp_cape` 30%, `bl_equilibrium` 30%, `historical_erp` 5%, `regime_adjusted` 5%. Final estimate 8.83%, inside the hard [8.03, 13.94] range Exhibit 4 requires.

> Final estimate: 8.83%. Weights are 30% inverse Gordon, 30% implied ERP, 30% Black-Litterman, 5% historical ERP and 5% regime-adjusted. This is 1.77pp below the 10.60% auto-blend.

The auto-blend weights by each method's own confidence, which puts 43% on two backward-looking estimates (13.33% and 13.94%). Those reflect a 1990-2026 sample of falling rates and multiple expansion that favoured long-duration growth stocks, and the regime candidate conditions on expansion rather than today's late-cycle label. Black-Litterman (8.79%) is a third, independent anchor that agrees with the valuation methods. Its weights are ETF AUM shares, an imperfect proxy for market size, so it does not get more than 30%.

The markdown is a little smaller than the paper's -2.0pp. The reason is mechanical: the valuation candidates sit at the range floor (8.03%), and their agreement with BL leaves little room below them. 8.83% is only 0.8pp above the minimum allowed value.

The implied Sharpe ratio is about 0.27 ((8.83-4.28)/16.95), modest for the most expensive equity sleeve.

Key considerations:
- Duration: this sleeve is the most exposed to the discount-rate channel under restrictive policy.
- Concentration: the top ten mega-cap technology names can exceed half the index. Effective breadth is low, so 16.95% volatility probably understates single-name and factor risk.
- Overlap: US Growth correlates above 0.9 with US Large Cap and should be treated as a tilt on large cap, not an independent diversifier. Portfolio-construction agents should not read the two CMAs as separate bets.

No flow or positioning view is claimed, because none is sourced. The governing IPS (config/ips.yaml) is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.03% | the most pessimistic available candidate is `inverse_gordon` at 8.03%, -0.80pp against the judged estimate. 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0). |
| **base** | 8.83% | The judge's estimate, 8.83%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.94% | the most optimistic available candidate is `regime_adjusted` at 13.94%, +5.11pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill. |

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
- `IWF` (etf): 2000-06-30 to 2026-11-30, 318 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
