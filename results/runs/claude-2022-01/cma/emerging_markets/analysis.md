# Emerging Markets — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.39%** over 3 years, nominal, against expected volatility of 22.77%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 20%, `regime_adjusted` 35%, `bl_equilibrium` 20%, `inverse_gordon` 10%, `implied_erp_cape` 15%). The 6 available candidates span 5.52%–9.60% (4.08pp), described as **moderate** dispersion.

## 2. The asset class

**Emerging Markets** (equity), tracked by `EEM` against MSCI Emerging Markets.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE, which is the cheapest in the universe and has been for years
- **Return history from** 1989-07-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The late-cycle reading points to an inflation squeeze and imminent Fed tightening, and that is the environment most hostile to EM equity. Higher US rates and a firmer dollar tighten local funding conditions and compress EM multiples at the same time. I make regime_adjusted (6.73%) the largest weight at 35%, as Exhibit 4 step 2 directs. Its credibility weight is 0.59, and the 88 late-cycle months give a forward 3-year excess return only modestly below the unconditional one, so it is a reasonable rather than extreme anchor. Regime confidence is only medium (0.50) and the growth, policy and financial-conditions scores sit near zero. That argues for a tilt, not a wholesale shift. Recession odds of 15-25% are a tail, not the base case.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -3.63% | 10.15% | -0.32 | -0.38 | -11.4% | -6.4% | 67% |
| 3y (36m) | 10.06% | 18.44% | 0.57 | 0.84 | -23.9% | -15.8% | 64% |
| 5y (60m) | 9.16% | 16.86% | 0.54 | 0.80 | -29.7% | -15.8% | 62% |
| 10y (120m) | 4.73% | 16.50% | 0.33 | 0.49 | -30.2% | -15.8% | 54% |
| since_1990 (384m) | 7.87% | 22.29% | 0.34 | 0.49 | -60.4% | -26.1% | 57% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.82 | long_treasuries | -0.21 |
| intl_corporates | +0.74 | short_treasuries | -0.18 |
| hy_corporates | +0.70 | intermediate_treasuries | -0.18 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EM is the cheapest equity block in the universe on CAPE. Taken at face value, that argues for the valuation methods: inverse_gordon at 9.39% and implied_erp_cape at 9.60%. I trim them below their auto-blend weights (from 15% to 10% and from 18% to 15%) for three reasons. First, Key consideration 4: much of the EM discount is persistent compensation for governance, state ownership, capital controls and China policy risk. Nothing in this environment argues that it should close within 3 years. Second, the inputs are proxies. Gordon is dividends-only (no buyback or dilution data), uses US SPF growth and inflation for a non-US asset, and has no valuation-drift term. The CAPE method uses the WRDS aggregate earnings yield, which weights China A-shares at full market cap. Third, about 2.6pp of each of these candidates is the variance add-back at roughly 23% volatility, so their compound-return content is nearer 6.8-7.0%. I also keep bl_equilibrium (5.52%) at 20% despite the cheap-valuation case. It is a disciplined, risk-consistent anchor for the universe's highest-volatility asset.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0472 | -0.329 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0454 | -0.360 | price against its 10-month moving average |
| mean_reversion | +0.3393 | -0.049 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0472 | -0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals lean bearish (composite -0.21), and almost all of that is technical. Relative momentum is -0.56 (near the bottom of the 18), trend -0.36 and 12-1 momentum -0.33, consistent with the -3.6% 1-year return. This mostly reflects the 2021 China regulatory crackdown and the semiconductor-heavy Taiwan and Korea weights rolling over (Key consideration 2), not a change in long-run fundamentals. The macro alignments are near zero. Technical signals have little forecasting power over 3 years, so I do not let them push the estimate toward the bottom of the range. They do confirm the decision to sit modestly below the auto-blend rather than lean toward the cheap-valuation candidates. No flow or positioning data is available, and I claim no view on it.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0013 | -0.040 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0288 | +0.000 | correlation with the growth score (-0.03) times its level today (-0.01) |
| inflation_alignment | +0.0817 | -0.016 | correlation with the inflation score (+0.08) times its level today (-0.19) |
| monetary_policy_alignment | +0.0427 | +0.001 | correlation with the monetary_policy score (+0.04) times its level today (+0.02) |
| financial_conditions_alignment | +0.2116 | +0.016 | correlation with the financial_conditions score (+0.21) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (22.77%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.75% | 0.50 | 20% | +7.56% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.73% | 0.40 | 35% | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.43% a year (all months +6.70%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 5.52% | 0.40 | 20% | Equilibrium excess return +5.33% at a 2.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 9.39% | 0.29 | 10% | 2.00% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 2.59% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.60% | 0.35 | 15% | 4.45% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 2.59% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.66% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 20%, `regime_adjusted` 35%, `bl_equilibrium` 20%, `inverse_gordon` 10%, `implied_erp_cape` 15%. Final estimate 7.39%, inside the hard [5.52, 9.60] range Exhibit 4 requires.

> Final estimate is 7.39%, a custom blend: regime_adjusted 35%, historical_erp 20%, bl_equilibrium 20%, implied_erp_cape 15% and inverse_gordon 10%. Dispersion is moderate (5.52-9.60%), so the decision is about tilt rather than method selection. The estimate sits 0.27pp below the 7.66% auto-blend, close in spirit to the paper's small -0.2% markdown for EM.

The reasons for the markdown are:
- a late-cycle tightening backdrop that is dollar-negative, the asset's dominant short-run driver (Key consideration 3);
- bearish technicals;
- valuation candidates built on proxy inputs whose cheapness may not mean-revert (Key consideration 4).

I hold historical_erp (7.75%) at 20% rather than more. The since-1990 sample includes the 2000s EM boom, and the 10-year return of 4.7% shows how regime-dependent that premium is. The 0.19% T-bill makes the excess-return arithmetic straightforward.

At 22.8% volatility, the highest in the universe (Key consideration 1), 7.39% implies a Sharpe ratio of about 0.32. That is in line with EM's long-run 0.34 and below US large cap, so risk-based portfolio-construction methods will rightly keep the weight small. This is unhedged equity, and no carry or local-rate reasoning from usd_em_debt was used (Key consideration 5). Governing policy config/ips.yaml is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.52% | the most pessimistic available candidate is `bl_equilibrium` at 5.52%, -1.87pp against the judged estimate. Equilibrium excess return +5.33% at a 2.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 7.39% | The judge's estimate, 7.39%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.60% | the most optimistic available candidate is `implied_erp_cape` at 9.60%, +2.21pp against the judged estimate. 4.45% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 2.59% variance add-back. |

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
- `EEM` (etf): 2003-05-31 to 2021-12-31, 224 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
