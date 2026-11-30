# Emerging Markets — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.20%** over 3 years, nominal, against expected volatility of 23.04%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 20%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 20%). The 6 available candidates span 5.66%–11.47% (5.81pp), described as **moderate** dispersion.

## 2. The asset class

**Emerging Markets** (equity), tracked by `EEM` against MSCI Emerging Markets.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE, which is the cheapest in the universe and has been for years
- **Return history from** 1989-07-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> Stage 1 calls a mature expansion, extended by 2019 easing, with a flat curve and a goods-sector soft patch keeping late-cycle risk live. Confidence is only medium (0.50), with a 20-30% recession probability. For EM equity the relevant late-cycle channel is the dollar and global liquidity, not domestic growth. EM is one of the most dollar-sensitive assets in the universe, and a late-cycle dollar squeeze tightens local funding and compresses multiples at the same time. The China, Taiwan and Korea concentration (near 60%) also makes the index a China-policy plus semiconductor-cycle position, and the goods soft patch hits that position directly. These points argue for keeping the predictive regime_adjusted candidate (5.66%) as the largest single weight. It is built from what followed past expansion months rather than what happened during them, and it already shrinks toward the unconditional premium. Because the regime is still expansion rather than late-cycle proper, I tilt toward it moderately instead of anchoring on it.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 18.22% | 17.54% | 0.92 | 1.77 | -7.8% | -7.3% | 58% |
| 3y (36m) | 11.18% | 15.40% | 0.66 | 1.08 | -22.8% | -8.8% | 58% |
| 5y (60m) | 5.02% | 16.13% | 0.32 | 0.51 | -27.7% | -8.8% | 50% |
| 10y (120m) | 2.91% | 18.30% | 0.22 | 0.33 | -32.7% | -17.9% | 48% |
| since_1990 (360m) | 7.99% | 22.50% | 0.34 | 0.49 | -60.4% | -26.1% | 56% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.85 | long_treasuries | -0.36 |
| us_large_cap | +0.75 | intermediate_treasuries | -0.26 |
| us_growth | +0.74 | short_treasuries | -0.09 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EM is the cheapest equity in the universe, and implied_erp_cape (11.47%) is the only candidate that reads that cheapness directly. I hold it to a 20% weight for three reasons. First, Key consideration 4: the discount has persisted for years as compensation for governance, state ownership and capital-controls risk, and I have no specific argument for why it should close within 3 years. Second, the input is the WRDS aggregate earnings yield, which includes low-P/E state-owned banks and China A-shares at full market cap, so it likely overstates what an EEM holder captures. Third, an earnings-yield method implicitly assumes earnings accrue to shareholders, but persistent EM net share issuance dilutes that. inverse_gordon (8.76%) uses dividends only, with no buyback or dilution data and US SPF growth applied to EM, so I give it a modest 15%. Its zero valuation-change term means it takes no view on rerating, which is appropriate here. Together the two valuation methods carry 35%, enough to register the cheapness without betting on its closure.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1051 | +0.032 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0850 | +0.207 | price against its 10-month moving average |
| mean_reversion | +0.3541 | -0.079 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1051 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is +0.02, essentially neutral. Trend is positive (+0.21) after an 18% one-year return, but relative momentum is negative (-0.22) against the other 17 classes. The 10-year annualised return of only 2.9% shows how long cheapness has failed to pay. The macro alignment signals are near zero; EM's measured correlations with the growth, inflation and policy scores are negligible, so the dollar, which these scores do not capture, remains the dominant short-run driver. Nothing in the signals justifies leaning toward either end of the range. They support an estimate close to the centre and a slight markdown from the blend rather than a valuation-led markup. Event risk around China at the as-of date cuts the same cautious way. No fund-flow or positioning view is available, and none is claimed.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0021 | +0.062 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0137 | -0.003 | correlation with the growth score (-0.01) times its level today (+0.25) |
| inflation_alignment | +0.0070 | +0.004 | correlation with the inflation score (+0.01) times its level today (+0.52) |
| monetary_policy_alignment | -0.0183 | -0.002 | correlation with the monetary_policy score (-0.02) times its level today (+0.11) |
| financial_conditions_alignment | +0.2600 | +0.062 | correlation with the financial_conditions score (+0.26) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (23.04%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.10% | 0.50 | 20% | +7.56% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 5.66% | 0.40 | 25% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.89% a year (all months +6.83%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 6.80% | 0.40 | 20% | Equilibrium excess return +5.26% at a 4.0% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 8.76% | 0.29 | 15% | 1.92% dividends +0.00% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 2.65% variance add-back (dividends from WRDS 2019-12; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 11.47% | 0.35 | 20% | 6.61% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 2.65% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 8.29% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 20%, `regime_adjusted` 25%, `bl_equilibrium` 20%, `inverse_gordon` 15%, `implied_erp_cape` 20%. Final estimate 8.20%, inside the hard [5.66, 11.47] range Exhibit 4 requires.

> I set a custom blend at 8.20%: historical_erp 20%, regime_adjusted 25%, bl_equilibrium 20%, inverse_gordon 15%, implied_erp_cape 20%. This is about 0.1pp below the 8.29% auto-blend, consistent with the paper's judge, who marked EM down only slightly. Relative to the confidence weights, I moved weight from historical_erp toward regime_adjusted. The since-1990 premium leans on the 1990s and mid-2000s EM booms and sits well above the last decade's realised returns. I left the valuation methods near their blend weight rather than raising them, because the CAPE discount is treated as risk compensation rather than mispricing (Key consideration 4). No candidate is excluded outright, but the CAPE and Gordon inputs are discounted for China A-share weighting, dilution and US-growth proxies. At 23% volatility, the highest in the universe, 8.2% implies a Sharpe ratio of about 0.29 over a 1.54% T-bill, below US large cap on a risk-adjusted basis. Risk-based portfolio-construction methods will rightly keep the weight small whatever the point estimate. This is unhedged equity, and no carry or local-rate reasoning from usd_em_debt was used. Confidence is low given the roughly 6pp candidate spread and the thin, proxied inputs. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.66% | the most pessimistic available candidate is `regime_adjusted` at 5.66%, -2.54pp against the judged estimate. After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.89% a year (all months +6.83%); credibility weight 0.69, plus 1.54% T-bill. |
| **base** | 8.20% | The judge's estimate, 8.20%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.47% | the most optimistic available candidate is `implied_erp_cape` at 11.47%, +3.27pp against the judged estimate. 6.61% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 2.65% variance add-back. |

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
- `EEM` (etf): 2003-05-31 to 2019-12-31, 200 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
