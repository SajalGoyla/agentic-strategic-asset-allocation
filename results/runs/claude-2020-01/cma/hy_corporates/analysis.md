# High-Yield Corporates — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.69%** over 3 years, nominal, against expected volatility of 8.45%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%). The 5 available candidates span 3.20%–5.91% (2.70pp), described as **tight** dispersion.

## 2. The asset class

**High-Yield Corporates** (fixed income), tracked by `HYG` against iBoxx USD Liquid High Yield.

- **Macro sensitivity:** Growth (++), Rates (-), Inflation (0), Dollar (0)
- **Primary valuation lens:** the yield level (`BAMLH0A0HYM2EY`) and the spread (`BAMLH0A0HYM2`)
- **Return history from** 1980-02-29 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The stage-1 view is a mature expansion extended by the 2019 easing, with medium confidence (0.50) and a 20-30% recession probability. For high yield the regime question is about the credit cycle, not the Fed. Duration of about 3-4 years means rate moves matter far less than default and spread risk (consideration 4). Late-cycle conditions argue for valuation-anchored and regime-adjusted methods over long-run averages. The regime-adjusted candidate is informative here: expansion months were followed by weaker forward excess returns (+2.44%) than the unconditional figure (+3.86%), because mature expansions tend to precede spread widening. I keep it at 20% as the regime input. I do not tilt toward the historical premium, which an expansion-default reading would favour.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 14.09% | 5.90% | 1.92 | 5.29 | -1.9% | -1.9% | 83% |
| 3y (36m) | 5.84% | 4.47% | 0.93 | 1.80 | -4.4% | -2.1% | 75% |
| 5y (60m) | 5.02% | 5.23% | 0.77 | 1.32 | -9.5% | -3.0% | 70% |
| 10y (120m) | 6.21% | 6.75% | 0.84 | 1.47 | -9.5% | -5.3% | 70% |
| since_1990 (360m) | 6.95% | 8.35% | 0.52 | 0.80 | -30.2% | -11.5% | 72% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.79 | long_treasuries | -0.25 |
| us_value | +0.76 | intermediate_treasuries | -0.13 |
| us_large_cap | +0.75 | cash | -0.06 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The starting yield is 5.75%. The yield_building_block candidate already nets a 2.50pp expected credit loss, consistent with the roughly 4% default rate and 40% recovery in consideration 1, so the yield is not being used untouched. I did not subtract losses a second time. Spreads in January 2020 are near cycle tights, and at tight spreads the call problem bites hardest (consideration 2): issuers refinance if spreads compress further, which caps upside, while widening hits price in full. That negative convexity, the left skew it creates, and the small variance add-back argue that 3.61% is, if anything, a ceiling-leaning central estimate. They do not support a higher one. The historical premium of 5.91% is excluded. It is built on 1990-2020, a period of secularly falling yields and spread compression, and on a liquid index whose default experience is cleaner than the opportunity set (consideration 5). Both effects inflate backward-looking returns relative to what today's 5.75% yield can deliver.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.1150 | +0.362 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0350 | +0.153 | price against its 10-month moving average |
| mean_reversion | +0.1737 | -0.018 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.1150 | -0.111 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is only +0.09. The bullish part is technical: 12-1 momentum (+0.36) and trend (+0.15) reflect the 14% trailing-year return, which came from spread compression that cannot repeat from current tights. Mean reversion is slightly negative and relative momentum against the other 17 assets is negative. The macro alignment scores are all near zero, consistent with this sleeve being a credit-cycle bet rather than a play on today's dimension levels. Nothing here justifies leaning above the yield anchor. The weak signals are consistent with a carry-like return near the loss-adjusted yield, so I neither add to nor hedge against the yield-based direction.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0005 | +0.038 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1327 | -0.033 | correlation with the growth score (-0.13) times its level today (+0.25) |
| inflation_alignment | -0.0279 | -0.014 | correlation with the inflation score (-0.03) times its level today (+0.52) |
| monetary_policy_alignment | +0.0350 | +0.004 | correlation with the monetary_policy score (+0.03) times its level today (+0.11) |
| financial_conditions_alignment | +0.1409 | +0.034 | correlation with the financial_conditions score (+0.14) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (8.45%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 5.91% | 0.30 | — | +4.37% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 4.42% | 0.25 | 20% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.44% a year (all months +3.86%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 3.20% | 0.40 | 20% | Equilibrium excess return +1.66% at a 2.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 3.61% | 0.56 | 60% | 5.75% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield). |
| `auto_blend` | 4.09% | 0.41 | — | Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `regime_adjusted` 20%, `bl_equilibrium` 20%. Final estimate 3.69%, inside the hard [3.20, 5.91] range Exhibit 4 requires.

> For a short-duration bond over a 3-year horizon, the loss-adjusted starting yield is the strongest single predictor, so yield_building_block carries 60% (3.61%). Regime_adjusted takes 20% (4.42%) to reflect the still-expanding economy. BL equilibrium takes 20% (3.20%) because HY behaves like equity in a growth shock (0.72 correlation with US large cap, consideration 3) and the equilibrium view prices that equity-like risk with no hindsight from the yield rally. Historical_erp gets zero weight: its 1990-2020 sample embeds secular yield and spread compression on a survivor-clean index. The auto-blend (4.09%) is not used, because it gives that stale historical figure 20% purely on its self-stated confidence. The result, 0.6×3.61 + 0.2×4.42 + 0.2×3.20 = 3.69%, sits inside [3.20, 5.91] and slightly above the yield anchor. That small uplift is deliberately bounded given the call asymmetry at tight spreads. With 8.45% volatility it implies a modest Sharpe of about 0.25 over 1.54% T-bills, appropriate for a late-cycle credit sleeve. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.20% | the most pessimistic available candidate is `bl_equilibrium` at 3.20%, -0.49pp against the judged estimate. Equilibrium excess return +1.66% at a 2.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| **base** | 3.69% | The judge's estimate, 3.69%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 5.91% | the most optimistic available candidate is `historical_erp` at 5.91%, +2.22pp against the judged estimate. +4.37% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `HYG` (etf): 2007-05-31 to 2019-12-31, 152 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
