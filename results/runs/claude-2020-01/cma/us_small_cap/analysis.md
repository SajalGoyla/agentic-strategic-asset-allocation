# US Small Cap — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 7.52%** over 3 years, nominal, against expected volatility of 18.59%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 25%, `regime_adjusted` 20%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 10%). The 6 available candidates span 5.75%–9.82% (4.08pp), described as **moderate** dispersion.

## 2. The asset class

**US Small Cap** (equity), tracked by `IWM` against Russell 2000.

- **Macro sensitivity:** Growth (++), Rates (--), Inflation (-), Dollar (+)
- **Primary valuation lens:** relative valuation against large cap; price/book and EV/sales are more usable than P/E
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The regime is a mature expansion at only medium confidence (0.50), with a flat curve, a goods-sector soft patch and a 20-30% recession probability. That sits between Exhibit 4's expansion default (auto-blend) and its late-cycle tilt toward regime-adjusted and valuation methods. The regime-adjusted candidate (9.26%) uses forward 3-year returns after expansion months. It is only 0.85pp below the unconditional premium, at 0.69 credibility, so the expansion label adds little information beyond history. Small caps are the most rate- and cycle-sensitive equity sleeve (Growth ++, Rates --). They carry floating-rate, shorter-maturity debt, so a late-cycle turn or a re-tightening would hit interest coverage directly. I therefore did not tilt toward the backward-looking pair. Historical and regime together get 45% against their 43% blend share. Equilibrium gets slightly more, as a cycle-neutral anchor.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 25.39% | 17.87% | 1.24 | 2.26 | -7.9% | -7.9% | 75% |
| 3y (36m) | 8.49% | 16.01% | 0.49 | 0.68 | -22.1% | -12.0% | 72% |
| 5y (60m) | 8.20% | 16.04% | 0.51 | 0.74 | -22.1% | -12.0% | 67% |
| 10y (120m) | 11.83% | 17.02% | 0.71 | 1.12 | -25.1% | -12.0% | 64% |
| since_1990 (360m) | 9.65% | 18.62% | 0.44 | 0.64 | -52.5% | -21.0% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.91 | long_treasuries | -0.52 |
| us_large_cap | +0.89 | intermediate_treasuries | -0.48 |
| us_growth | +0.87 | short_treasuries | -0.33 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 2 applies. Roughly 40% of Russell 2000 constituents have negative trailing earnings. The implied_erp_cape candidate uses the WRDS aggregate earnings yield (1.82% real), because no IWM fund snapshot exists yet at this date. That aggregate nets in loss-makers, so it understates the earnings power of the profitable subset and is not a usable index-level valuation signal. I cut its weight from 17% to 10% rather than dropping it, because loss-making firms are still in the holding. The Gordon candidate is low because net issuance runs at -1.43% against 1.27% dividends. That dilution is a real cost to index holders, partly offset by small-cap growth running above GDP, so it keeps near its blend weight. I have no price/book or EV/sales input. My relative-value read, which is not sourced from these inputs, is that early-2020 small caps traded at a wide discount to large cap on book value. That argues against treating the low valuation candidates as a ceiling. Against corporate debt (key consideration 1), the high-yield yield was roughly 5-5.5% in early 2020, my estimate rather than a pipeline input. A small-cap estimate near 7.5% leaves only about 2pp of equity premium over HY for ~18.6% volatility. That makes an estimate much below 7% hard to justify as an equity holding, and one near 10% hard to justify given the earnings quality.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2151 | +0.353 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0755 | +0.217 | price against its 10-month moving average |
| mean_reversion | +0.2835 | +0.021 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2151 | +0.556 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is mildly bullish at +0.22, and almost all of it comes from technicals. Relative momentum is +0.56 and 12-1 momentum is +0.35, after a 25% trailing year. Macro alignment is essentially nil: growth, inflation and policy alignment are all within ±0.06, with only the regime-fit signal at +0.14. Momentum at a 3-year horizon decays quickly, and mean reversion is neutral (+0.02). So the signals mildly support sitting above the low valuation cluster, but they do not justify moving toward the historical 9.8%. No fund-flow or positioning view is available (decision 26), and I do not claim one.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0038 | +0.139 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.0141 | -0.004 | correlation with the growth score (-0.01) times its level today (+0.25) |
| inflation_alignment | +0.0238 | +0.012 | correlation with the inflation score (+0.02) times its level today (+0.52) |
| monetary_policy_alignment | +0.0655 | +0.007 | correlation with the monetary_policy score (+0.07) times its level today (+0.11) |
| financial_conditions_alignment | +0.2648 | +0.063 | correlation with the financial_conditions score (+0.26) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.59%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 9.82% | 0.50 | 25% | +8.28% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 9.26% | 0.40 | 20% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.54% a year (all months +8.11%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 5.96% | 0.40 | 25% | Equilibrium excess return +4.42% at a 6.4% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 5.76% | 0.42 | 20% | 1.27% dividends -1.43% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.73% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0). |
| `implied_erp_cape` | 5.75% | 0.35 | 10% | 1.82% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.73% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 7.46% | 0.42 | — | Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 25%, `regime_adjusted` 20%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 10%. Final estimate 7.52%, inside the hard [5.75, 9.82] range Exhibit 4 requires.

> I used a custom blend, landing at 7.52%, in the middle of the 5.75-9.82% range and close to the 7.46% auto-blend. Dispersion is moderate (4.08pp). It splits a backward-looking cluster, historical 9.82% and regime 9.26%, which are inflated by a 1990-2019 sample of falling rates, from a forward cluster near 5.8-6.0% (BL, Gordon and earnings yield). The one deliberate departure from the confidence weights is the earnings-yield method, cut to 10% (from 17%). Its aggregate WRDS E/P is distorted by the large loss-making share of the Russell 2000 (key consideration 2). The freed weight goes to BL equilibrium (25%) and historical (25%). Gordon stays at 20%: net dilution is a genuine holder cost but probably overstated against above-GDP small-cap growth. Read against large cap and against HY (key consideration 1), 7.5% gives a modest premium over HY yields. That is consistent with small caps' higher volatility (18.59%) and their late-cycle rate sensitivity (key consideration 3). The asset's mostly domestic revenue (key consideration 4) makes it a clean bet on the US cycle at a time when the macro view rates recession risk at 20-30%. Using the IWM-tracked index total-return series rather than a reconstructed one avoids reconstitution artefacts (key consideration 5). Governing IPS status is ratified. Confidence is medium: the range is moderate, but small-cap expected returns are intrinsically noisy and the valuation inputs are weak.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.75% | the most pessimistic available candidate is `implied_erp_cape` at 5.75%, -1.77pp against the judged estimate. 1.82% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.73% variance add-back. |
| **base** | 7.52% | The judge's estimate, 7.52%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 9.82% | the most optimistic available candidate is `historical_erp` at 9.82%, +2.30pp against the judged estimate. +8.28% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |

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
- `IWM` (etf): 2000-06-30 to 2019-12-31, 235 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
