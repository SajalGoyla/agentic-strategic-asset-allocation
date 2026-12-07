# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 6.27%** over 3 years, nominal, against expected volatility of 8.42%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 70%, `bl_equilibrium` 20%, `regime_adjusted` 10%). The 5 available candidates span 5.97%–7.92% (1.95pp), described as **tight** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2026-11-30

## 3. Macro view

**Late-cycle** — with stagflationary risk: flat growth, above-trend inflation, restrictive real rates. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.073 · inflation -0.334 · monetary_policy -0.287 · financial_conditions +0.073.

The judge's reading of what that implies for this asset:

> The regime is late cycle with stagflationary risk and a 20-30% recession probability. For HY this is a credit-cycle question, not a Fed question. Duration of about 3-4 years leaves little Treasury sensitivity, so the restrictive monetary score matters mainly through refinancing stress on issuers, not through price. Late cycle is when default rates start to turn. The regime-adjusted candidate shows forward excess returns after past late-cycle months of +2.51%, against +3.38% unconditionally, which confirms that this phase historically delivers below-average HY premia. Exhibit 4 tilts late cycle toward valuation and regime-adjusted methods. For a bond, the valuation method is the yield building block, so it carries the dominant weight. Regime-adjusted gets a small weight because it is still a backward-looking average shrunk toward the full-sample premium. The asset behaves like equity with a coupon (0.72 correlation with US large cap), so a growth shock in a flat-growth regime is the main downside path. That argues against leaning toward the higher historical figures.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 0.35% | 3.78% | -0.87 | -0.95 | -2.7% | -2.7% | 58% |
| 3y (36m) | 6.50% | 4.02% | 0.53 | 0.79 | -2.7% | -2.7% | 72% |
| 5y (60m) | 3.52% | 7.73% | -0.01 | -0.02 | -15.2% | -7.0% | 63% |
| 10y (120m) | 4.29% | 7.35% | 0.27 | 0.38 | -15.2% | -10.0% | 65% |
| since_1990 (443m) | 6.27% | 8.35% | 0.44 | 0.66 | -30.2% | -11.5% | 70% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| usd_em_debt | +0.85 | cash | +0.03 |
| us_value | +0.81 | gold | +0.24 |
| us_large_cap | +0.81 | long_treasuries | +0.30 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +8.4000 | +0.796 | BAMLH0A0HYM2EY: starting yield against its own history: the dominant predictor of bond return |
| credit_spread | +3.4800 | +0.565 | BAMLH0A0HYM2: credit spread against its own history: wide compensates more |

The judge's valuation assessment:

> The starting yield of 8.40% sits high against its own history (yield-level signal +0.80), and spreads are wider than average (+0.57). That is genuine compensation, and at a 3-year horizon close to HY duration the starting yield is the best single predictor. Key consideration 1 is handled inside the yield building block: it already nets a 2.50pp expected credit loss, consistent with roughly 4% annual defaults at 40% recovery. I did not subtract it again; doing so would double-count. I also did not use the raw yield-to-worst. I kept the haircut at the long-run rate rather than raising it for late cycle, because wider current spreads partly price higher defaults. However, two points mean the 6.25% net figure is, if anything, slightly generous: callability (key consideration 2) caps upside when spreads tighten while leaving the downside, and the liquid index excludes the weakest issuers (key consideration 5). For these reasons I blended in Black-Litterman at 5.97% rather than moving above the building block. historical_erp (7.92%) is excluded. Its 1990-2026 sample spans a secular fall in yields and a cleaner-than-reality liquid index history, so it overstates the forward premium.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0094 | -0.229 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0096 | -0.316 | price against its 10-month moving average |
| mean_reversion | +0.1921 | -0.124 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0094 | +0.000 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals split cleanly. Valuation is strongly positive: the yield level and spread both show attractive carry. Technicals are negative: trend -0.32, 12-1 momentum -0.23, and mean reversion -0.12, with a 1-year return of only 0.35%. The macro alignment signals are near zero, and regime fit is slightly negative (-0.07). The +0.20 composite is driven almost entirely by the yield-level signal, which is already embedded in the yield building block, so I do not count it a second time as an upward adjustment. Weak price trend alongside wide spreads is the typical late-cycle picture of credit stress being repriced. That supports hedging slightly below the building block, by adding BL weight, rather than chasing the carry signal. The net effect is an estimate close to, and marginally above, the equilibrium figure and just above the pure yield-based number.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0008 | -0.068 | mean return in 163 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0125 | -0.001 | correlation with the growth score (-0.01) times its level today (+0.07) |
| inflation_alignment | +0.1330 | -0.044 | correlation with the inflation score (+0.13) times its level today (-0.33) |
| monetary_policy_alignment | -0.0129 | +0.004 | correlation with the monetary_policy score (-0.01) times its level today (-0.29) |
| financial_conditions_alignment | +0.2925 | +0.021 | correlation with the financial_conditions score (+0.29) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.42%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 7.92% | 0.30 | — | +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 7.00% | 0.25 | 10% | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +2.51% a year (all months +3.38%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.97% | 0.40 | 20% | Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.25% | 0.80 | 70% | 8.40% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY). |
| `auto_blend` | 6.58% | 0.54 | — | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `bl_equilibrium` 20%, `regime_adjusted` 10%. Final estimate 6.27%, inside the hard [5.97, 7.92] range Exhibit 4 requires.

> Governing IPS (config/ips.yaml) is ratified. Dispersion is tight at 1.95pp, so the choice moves the estimate only modestly. The task is to anchor on the right method rather than average by stated confidence. The weights are: yield building block 70%, Black-Litterman equilibrium 20%, regime-adjusted 10%. The resulting estimate is 0.70×6.25 + 0.20×5.97 + 0.10×7.00 = 6.27%. The yield building block is the strongest candidate for a short-duration bond over a 3-year horizon. It correctly nets expected credit losses (key consideration 1), and I left that netting as is, with no second subtraction. Black-Litterman gets weight because HY's equity-like behaviour (key consideration 3) is exactly what a CAPM equilibrium prices. It also offsets the call asymmetry and the index-selection bias that make the net yield figure modestly optimistic (considerations 2 and 5). Regime-adjusted gets a small weight to reflect the late-cycle history, but its estimate rests on past outcomes. historical_erp is excluded because its premium comes from a period of secularly falling yields and does not suit today's starting point. The auto-blend (6.58%) gives that method 17% weight, which is why I did not accept it. The result, 6.27% with 8.42% volatility, implies a Sharpe ratio of about 0.24 over the 4.22% T-bill. That is plausible for HY late in the cycle, given a realised long-run excess return of about 2-3.7% and a left-skewed distribution that volatility understates.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.97% | the most pessimistic available candidate is `bl_equilibrium` at 5.97%, -0.30pp against the judged estimate. Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| **base** | 6.27% | The judge's estimate, 6.27%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 7.92% | the most optimistic available candidate is `historical_erp` at 7.92%, +1.65pp against the judged estimate. +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **The yield is not the expected return.** Subtract expected credit losses: the long-run default rate has averaged roughly 4% a year with recoveries near 40%, which is a haircut of around 2.4pp on the headline yield. A CMA that uses yield-to-worst untouched is systematically too high, and this is the single most common error on this asset.
2. **Yield-to-worst already understates the call problem.** High-yield bonds are callable, so issuers refinance when spreads tighten and investors keep the downside. The realised return distribution is left-skewed beyond what volatility shows.
3. **It behaves like equity when it matters.** Correlation of 0.72 with US large cap on our matrix. In a growth shock this sleeve is an equity position with a coupon, which is why the Growth sensitivity is the strongest in the fixed-income group.
4. **Short duration, so spread risk not rate risk.** Duration around three to four years means much less Treasury sensitivity than IG. A view on this asset should be a view on the credit cycle, not on the Fed.
5. **The index excludes the weakest part of the market.** Liquid high-yield indices skip the smallest and least traded issues, so index default experience understates the asset class's and the available history is cleaner than the opportunity set.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `VWEHX` (active_fund): 1980-02-29 to 2007-04-30, 327 months
- `HYG` (etf): 2007-05-31 to 2026-11-30, 235 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
