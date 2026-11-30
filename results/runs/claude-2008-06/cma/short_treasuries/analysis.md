# Short-Term Treasuries — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 2.77%** over 3 years, nominal, against expected volatility of 1.85%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 70%, `regime_adjusted` 30%). The 4 available candidates span 2.66%–3.23% (0.57pp), described as **tight** dispersion.

## 2. The asset class

**Short-Term Treasuries** (fixed income), tracked by `SHY` against ICE US Treasury 1-3 Year.

- **Macro sensitivity:** Growth (-), Rates (-), Inflation (-), Dollar (0)
- **Primary valuation lens:** the yield level (`DGS1`, `DGS2`, `DGS3`); carry is almost the whole return
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure (medium confidence, recession probability 55-75%). For a 1-3 year Treasury sleeve, a recession usually brings further Fed easing and flight-to-quality demand. That gives a modest price gain on roughly 1.9 years of duration, which is why the regime-adjusted candidate sits above the starting yield. Two things limit how much that should count. First, energy-driven headline inflation constrains how far the Fed can cut from 2%, so the easing path is less certain than in a typical recession. Second, consideration 5 says reinvestment risk is the real exposure. Over a 3-year horizon, lower short rates mean coupons and maturities roll into lower yields, and that largely offsets the upfront price gain. The regime evidence is also thin: 14 recession months, already shrunk to a 0.19 credibility weight. So I give it a 30% tilt rather than letting it lead.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 7.52% | 2.60% | 1.70 | 3.88 | -1.2% | -0.8% | 83% |
| 3y (36m) | 4.61% | 1.78% | 0.32 | 0.59 | -1.2% | -0.8% | 83% |
| 5y (60m) | 3.25% | 1.78% | 0.14 | 0.23 | -1.2% | -1.1% | 72% |
| 10y (120m) | 4.80% | 1.88% | 0.75 | 1.38 | -1.2% | -1.1% | 79% |
| since_1990 (221m) | 5.79% | 1.90% | 0.88 | 1.60 | -1.6% | -1.1% | 81% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intermediate_treasuries | +0.84 | us_value | -0.39 |
| long_treasuries | +0.67 | us_large_cap | -0.39 |
| ig_corporates | +0.51 | us_small_cap | -0.38 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +2.6500 | -0.556 | DGS2: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Carry is the return (consideration 1). The starting yield, the mean of DGS1, DGS2 and DGS3 at 2.64%, is the best single predictor of return over a horizon near duration, so yield_building_block anchors the estimate at 70%. Credit loss is zero and the variance add-back is trivial at 1.85% volatility. The curve slopes upward, with the T-bill at 1.64% and the 3-year near 2.9%, so roll-down is positive (consideration 4). That adds modestly beyond the averaged yield and is a second, structural reason to sit slightly above 2.66 rather than exactly on it. The yield_level signal (-0.56) says yields are low against their own history, which caps expected returns and argues against the historical candidate. I gave historical_erp zero weight. Its +1.59% excess return comes from 1990-2008, a period of secular yield decline whose capital gains cannot repeat from a 2.6% starting yield. It also embeds a term premium larger than today's curve offers.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0766 | +0.373 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0145 | -0.293 | price against its 10-month moving average |
| mean_reversion | +0.1361 | +0.332 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0766 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is mildly bearish at -0.15, and the signals split by what they measure. The macro alignments are small positives (financial conditions +0.20, growth +0.12) and support the defensive-rally logic behind the regime tilt. Momentum (+0.37) and relative momentum (+0.22) mostly reflect the 2007-08 easing rally already banked in the 7.5% one-year return. That rally is past performance that lowered today's yield, not future return. The negative trend reading (-0.29) and the low yield level (-0.56) point the other way. Together they confirm that most of the rally is behind us and that carry from a low base is what remains. On balance the signals justify only a small move above the yield anchor, not a move toward the historical figure.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | -0.2106 | +0.124 | correlation with the growth score (-0.21) times its level today (-0.59) |
| inflation_alignment | +0.0587 | -0.006 | correlation with the inflation score (+0.06) times its level today (-0.10) |
| monetary_policy_alignment | -0.0869 | -0.024 | correlation with the monetary_policy score (-0.09) times its level today (+0.27) |
| financial_conditions_alignment | -0.3627 | +0.202 | correlation with the financial_conditions score (-0.36) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (1.85%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.23% | 0.18 | — | +1.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 3.04% | 0.25 | 30% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.90% a year (all months +1.28%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | — | — | — | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to fixed_income |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.66% | 0.80 | 70% | 2.64% starting yield - 0.00% expected credit loss + 0.02% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 2.82% | 0.60 | — | Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 70%, `regime_adjusted` 30%. Final estimate 2.77%, inside the hard [2.66, 3.23] range Exhibit 4 requires.

> Custom blend of 70% yield_building_block and 30% regime_adjusted gives 2.77%, inside the tight 2.66-3.23 range. It is slightly below the 2.82% auto-blend because historical_erp is excluded: it is backward-looking over a secular bond rally and redundant with the yield anchor. The estimate is essentially carry, plus a small allowance for positive roll-down and recession-driven easing, tempered by reinvestment risk over three years.

Downstream flag (consideration 2): against the 1.64% T-bill and 1.85% volatility, this implies an excess return of about 1.1pp and an ex-ante Sharpe near 0.6. That is likely the highest in the universe, because the term premium is small but volatility is tiny. It is arithmetically correct, but return-optimised portfolio-construction methods will crowd into this sleeve.

This sleeve is also a near-substitute for cash (consideration 3). Large combined weights in both are effectively one position with little independent diversification.

Confidence is medium-high: carry makes this one of the most reliable CMAs, but the recession easing path, and therefore reinvestment yields, is uncertain. Governing policy is config/ips.yaml, which is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 2.66% | the most pessimistic available candidate is `yield_building_block` at 2.66%, -0.11pp against the judged estimate. 2.64% starting yield - 0.00% expected credit loss + 0.02% variance add-back (mean of DGS1, DGS2, DGS3). |
| **base** | 2.77% | The judge's estimate, 2.77%, by custom blend across 4 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 3.23% | the most optimistic available candidate is `historical_erp` at 3.23%, +0.46pp against the judged estimate. +1.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Carry is the return.** With duration near two years, price change is a small share of total return over a three-year horizon. The starting yield plus roll-down is close to the whole estimate, which makes this one of the most reliable CMAs in the universe.
2. **Watch the Sharpe ratio it implies.** On our inputs this asset has the highest ex-ante Sharpe of all eighteen - about 0.52 against 0.39 for the next best - because a small term premium divided by 1.7% volatility is a large ratio. That is arithmetically correct and it makes every return-optimised PC method crowd into it. Flag it in your rationale so the downstream agents are not surprised.
3. **It is a near-substitute for cash.** High correlation with `cash` and little independent diversification value. A portfolio holding large weights in both is holding one position.
4. **Roll-down matters when the curve slopes up.** A 3-year bond held for a year becomes a 2-year bond and is repriced at a lower yield, adding return beyond the coupon. An inverted curve reverses that, so the sign of the roll depends on the curve shape today.
5. **Reinvestment risk, not price risk, is the exposure.** Falling short rates hurt this sleeve over a 3-year horizon even though they raise its price today.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2008-05-31, 70 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
