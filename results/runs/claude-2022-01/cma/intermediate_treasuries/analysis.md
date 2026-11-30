# Intermediate Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.66%** over 3 years, nominal, against expected volatility of 6.16%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 85%, `bl_equilibrium` 15%). The 6 available candidates span -0.01%–3.79% (3.81pp), described as **moderate** dispersion.

## 2. The asset class

**Intermediate Treasuries** (fixed income), tracked by `IEF` against ICE US Treasury 7-10 Year.

- **Macro sensitivity:** Growth (-), Rates (--), Inflation (--), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS7`, `DGS10`); starting yield is the dominant predictor
- **Return history from** 1980-01-31 to 2021-12-31

## 3. Macro view

**Late-cycle** — late-cycle with an inflation squeeze and imminent policy tightening. Confidence medium (0.50); recession probability 15–25%. Dimension scores: growth -0.009 · inflation -0.193 · monetary_policy +0.019 · financial_conditions +0.074.

The judge's reading of what that implies for this asset:

> The late-cycle regime comes with an inflation squeeze and imminent Fed tightening. For a 7-10 year Treasury that means the near-term yield path is skewed upward. With duration around 7.5 years, a further 50-100bp rise costs roughly 3.5-7% of price. Over a 3-year horizon, which is well short of duration, reinvestment at higher yields only partly recoups that loss. The regime therefore argues for shading the estimate below the starting-yield anchor rather than above it. The regime_adjusted candidate (3.75%) is built from 88 late-cycle months drawn almost entirely from the 1990-2020 secular bull market in bonds, when late-cycle phases ended in rate cuts. It does not describe a late cycle that starts with real rates deeply negative and policy about to tighten, so I gave it zero weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -3.33% | 4.91% | -0.67 | -0.84 | -5.7% | -2.4% | 42% |
| 3y (36m) | 4.73% | 5.65% | 0.71 | 1.41 | -7.5% | -2.4% | 58% |
| 5y (60m) | 3.54% | 5.00% | 0.51 | 0.93 | -7.5% | -2.4% | 58% |
| 10y (120m) | 2.62% | 5.30% | 0.41 | 0.68 | -7.6% | -4.2% | 52% |
| since_1990 (384m) | 6.14% | 6.11% | 0.59 | 0.98 | -7.9% | -5.0% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| long_treasuries | +0.93 | us_value | -0.43 |
| short_treasuries | +0.79 | us_small_cap | -0.41 |
| ig_corporates | +0.55 | commodities | -0.39 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.7800 | -0.462 | DGS10: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Valuation is the dominant lens for this asset, and it is unfavourable. The 7- and 10-year yields average 1.76%, near the bottom of their history, and the yield_level signal reads -0.46. Starting yield is the most defensible predictor here (key consideration 1), so yield_building_block (1.95%, confidence 0.80) anchors the estimate. The historical candidates (3.79% and 3.75%) embed a ~3.6pp excess return that came from yields falling from around 8% to near 1% since 1990. That capital-gain tailwind cannot repeat from a 1.76% starting point, so their headline overstates the forward return and I excluded both. survey_consensus (2.99%) is a 10-year SPF expectation that assumes yields normalise over a decade. That is a mismatch with a 3-year horizon, and it would reward the very yield rise that hurts prices in the interim, so I excluded it as well. Nominal bonds have no protection against an inflation surprise (consideration 5), which makes risk around the starting yield asymmetric to the downside.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.0275 | -0.600 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0022 | -0.278 | price against its 10-month moving average |
| mean_reversion | +0.1437 | +0.126 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.0275 | -0.333 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The signals confirm a below-anchor tilt rather than contradicting it. The composite is -0.31: momentum_12_1 is -0.60, the bond is trading below its 10-month trend, and it ranks poorly against the other 17 assets. The 1-year return is already -3.3%, reflecting the start of the repricing. The macro alignment signals are near zero and add little information. Mean reversion (+0.13) is the only mildly positive reading and does not outweigh the rest. I hedged in the signals' direction by giving a modest weight to the bearish candidate rather than moving outside the starting-yield framework.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0005 | -0.055 | mean return in 111 past 'late_cycle' months vs. its unconditional mean |
| growth_alignment | -0.0529 | +0.000 | correlation with the growth score (-0.05) times its level today (-0.01) |
| inflation_alignment | +0.0198 | -0.004 | correlation with the inflation score (+0.02) times its level today (-0.19) |
| monetary_policy_alignment | -0.0732 | -0.001 | correlation with the monetary_policy score (-0.07) times its level today (+0.02) |
| financial_conditions_alignment | -0.2535 | -0.019 | correlation with the financial_conditions score (-0.25) times its level today (+0.07) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (6.16%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.79% | 0.30 | — | +3.60% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 3.75% | 0.25 | — | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.49% a year (all months +3.67%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | -0.01% | 0.40 | 15% | Equilibrium excess return -0.20% at a 1.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | 2.99% | 0.50 | — | SPF median BOND10 2.80% a year over 10 years + 0.19% variance add-back. |
| `yield_building_block` | 1.95% | 0.80 | 85% | 1.76% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10). |
| `auto_blend` | 2.28% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 85%, `bl_equilibrium` 15%. Final estimate 1.66%, inside the hard [-0.01, 3.79] range Exhibit 4 requires.

> Final estimate: 1.66%, a custom blend of 85% yield_building_block (1.95%) and 15% bl_equilibrium (-0.01%). The starting yield is the anchor, as both the shared guidance and key consideration 1 require. The departure from it is specific and stated: over a 3-year horizon shorter than the 7.5-year duration, a tightening late cycle with inflation pressure makes a rising-yield path more likely than a stable one, and that path delivers less than the entry yield over the horizon. bl_equilibrium is a CAPM artifact that assigns Treasuries a near-zero premium for hedging an equity-heavy, ETF-weighted market. Treated as a forecast it deserves little trust, which is why it carries only a 15% weight, used as a downside hedge. It also cuts against the hedge value of this asset: the negative stock-bond correlation is regime-dependent and may fail in an inflationary tightening, as consideration 2 warns. The historical, regime-adjusted and survey candidates are excluded for structural reasons: secular-decline bias in the first two and a 10-year horizon mismatch in the survey. They are not dismissed for disagreeing with the anchor. The result sits about 0.6pp below the auto-blend (2.28%), which overweighted backward-looking methods. Because this sleeve is 30% of the IPS benchmark (consideration 3), I avoided a larger adjustment: 1.66% stays within 0.3pp of the starting-yield candidate. Volatility of 6.16% should be read as a floor in an inflationary state (consideration 5). Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | -0.01% | the most pessimistic available candidate is `bl_equilibrium` at -0.01%, -1.67pp against the judged estimate. Equilibrium excess return -0.20% at a 1.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| **base** | 1.66% | The judge's estimate, 1.66%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 3.79% | the most optimistic available candidate is `historical_erp` at 3.79%, +2.13pp against the judged estimate. +3.60% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Starting yield predicts the return.** Over a horizon close to the duration, the entry yield explains most of the realised return. This is the single most defensible building block in the fixed-income sleeve, and a CMA far from the starting yield needs a reason.
2. **The equity hedge is regime-dependent and it has failed.** The negative stock-bond correlation that makes this the classic diversifier held through the 1998-2020 period and broke in 2022, when both legs fell together. Our own CRO flags this: the 1993-onward panel is almost entirely a falling-yield bull market, so backtested drawdown understates a rate-and-inflation shock.
3. **It is 30% of the IPS benchmark.** An error here moves the tracking-error budget for every candidate portfolio, not just this sleeve's own weight.
4. **Duration around seven and a half years.** Enough price sensitivity that a 100bp yield move is worth roughly 7% of price, so the CMA is sensitive to the path assumed for yields and not only to their level.
5. **Inflation is the asymmetric risk.** A nominal bond has no protection against an inflation surprise, and the sample here contains only one real episode of that. Treat the historical volatility as a floor rather than a central estimate for an inflationary state.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2021-12-31, 233 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
