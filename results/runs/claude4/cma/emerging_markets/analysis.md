# Emerging Markets — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.44%** over 3 years, nominal, against expected volatility of 22.13%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 15%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%). The 6 available candidates span 7.57%–11.76% (4.19pp), described as **moderate** dispersion.

## 2. The asset class

**Emerging Markets** (equity), tracked by `EEM` against MSCI Emerging Markets.

- **Macro sensitivity:** Growth (+), Rates (-), Inflation (-), Dollar (--)
- **Primary valuation lens:** CAPE, which is the cheapest in the universe and has been for years
- **Return history from** 1989-07-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> Stage 1 calls a marginal expansion at the late-cycle boundary, at low confidence (0.35), with sticky inflation, a mildly restrictive policy score and a 20-30% recession probability. For EM equity that mix calls for caution rather than a default to the blend. EM is the most dollar- and liquidity-sensitive equity in the universe. A late-cycle turn, or a hawkish hold driven by sticky US inflation, usually comes with a firmer dollar, which tightens local funding and compresses multiples at once. The regime-adjusted candidate captures this history: after past expansion months, EM's forward 3-year excess return averaged only +2.59%, against +6.00% unconditionally, which fits EM's tendency to do poorly when expansions mature. With a credibility weight of 0.72 over 155 months, it is the most regime-relevant input. Because the regime call is low-confidence, I raise its weight from 21% to 25% rather than letting it dominate. I trim the regime-blind historical premium, whose 441-month sample includes the 2003-07 EM supercycle, a weak-dollar and China-led episode unlikely to repeat with China at roughly a quarter of the index under policy and geopolitical constraints.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 27.52% | 21.39% | 1.07 | 1.94 | -9.3% | -9.3% | 67% |
| 3y (36m) | 23.64% | 15.23% | 1.19 | 2.20 | -9.3% | -9.3% | 72% |
| 5y (60m) | 8.32% | 17.68% | 0.33 | 0.53 | -31.3% | -11.5% | 57% |
| 10y (120m) | 8.30% | 17.22% | 0.41 | 0.63 | -36.5% | -15.8% | 57% |
| since_1990 (441m) | 8.04% | 21.76% | 0.34 | 0.50 | -60.4% | -26.1% | 56% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| intl_developed | +0.80 | cash | +0.04 |
| usd_em_debt | +0.74 | short_treasuries | +0.21 |
| intl_corporates | +0.72 | intermediate_treasuries | +0.24 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> EM is the cheapest equity market in the universe, and the implied_erp_cape candidate reads it at face value: a 7.01% trailing EEM earnings yield gives 11.76%, the top of the range. I give it less than its confidence weight (15% vs 18%) for three asset-specific reasons. (1) Key consideration 4: the paper's judge treated most of the EM discount as compensation for governance, state ownership and capital-controls risk, marking EM down only 0.2pp, and I have no argument for why that discount should close within three years. (2) The earnings yield is trailing, measured after a 27.5% one-year and 23.6% annualised three-year run in which Taiwan and Korea semiconductor profits (key consideration 2) are probably near a cyclical high. A semiconductor downcycle would cut the E in E/P. (3) EM companies are persistent net issuers. The Gordon candidate records zero net buybacks for lack of data, but true dilution is negative, so both cash-flow methods overstate per-share growth. The 9.04% Gordon figure, built on a 2.19% dividend yield plus nominal growth, is the more conservative cash-flow anchor, and I keep it near its confidence weight (20% vs 15%) to balance the earnings-yield read. Neither method applies a valuation drift, which is right here: no long CAPE history anchors a reversion.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.2700 | +0.434 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0694 | +0.178 | price against its 10-month moving average |
| mean_reversion | +0.6776 | -0.642 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.2700 | +0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is mildly bullish (+0.21), but it splits internally and the split is informative. Momentum is strong: relative momentum +0.89, the 12-1 momentum +0.43, and a positive trend. Mean reversion is firmly negative (-0.64) after the strong three-year run, and the macro alignment signals are near zero, apart from a small positive from easy financial conditions. Momentum argues against a deep markdown over the next few quarters. Mean reversion and the late-cycle regime argue against the top of the range over a full 3-year horizon. The signals therefore support a central estimate rather than a tilt in either direction. I hedge slightly below the blend instead of following momentum upward, because easy financial conditions (+0.35) are the main support and are also what reverses first if the dollar firms.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0029 | +0.091 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.1070 | -0.006 | correlation with the growth score (-0.11) times its level today (+0.05) |
| inflation_alignment | +0.1925 | -0.052 | correlation with the inflation score (+0.19) times its level today (-0.27) |
| monetary_policy_alignment | +0.0821 | -0.018 | correlation with the monetary_policy score (+0.08) times its level today (-0.22) |
| financial_conditions_alignment | +0.2866 | +0.101 | correlation with the financial_conditions score (+0.29) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (22.13%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.45% | 0.50 | 15% | +7.42% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 7.57% | 0.40 | 25% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +6.00%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 9.02% | 0.40 | 25% | Equilibrium excess return +4.99% at a 1.9% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | 9.04% | 0.29 | 20% | 2.19% dividends +0.00% net buybacks + 2.1% real growth + 2.3% inflation +0.00% valuation change + 2.45% variance add-back (dividends from WRDS 2026-09; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 11.76% | 0.35 | 15% | 7.01% real earnings yield (EEM trailing earnings yield) + 2.3% expected inflation + 2.45% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 9.84% | 0.40 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 15%, `regime_adjusted` 25%, `bl_equilibrium` 25%, `inverse_gordon` 20%, `implied_erp_cape` 15%. Final estimate 9.44%, inside the hard [7.57, 11.76] range Exhibit 4 requires.

> I take a custom blend close to the auto-blend (9.84%) and mark it down by 0.4pp to 9.44%, in line with the paper's small markdown for EM. The weights are historical_erp 15%, regime_adjusted 25%, bl_equilibrium 25%, inverse_gordon 20% and implied_erp_cape 15%. Dispersion is moderate (4.19pp), and the spread runs between the two most optimistic inputs, the long-run premium and the trailing earnings yield, and the more conservative regime, equilibrium and dividend-based estimates. I reduce historical_erp because its sample includes a non-repeatable weak-dollar, China-led boom. I reduce implied_erp_cape because the trailing earnings yield is flattered by peak-cycle semiconductor earnings and ignores EM dilution, and because the CAPE discount is largely structural compensation (key consideration 4), not mispricing. I raise bl_equilibrium as a regime-neutral anchor, regime_adjusted for its relevance to the late-cycle boundary, and inverse_gordon as the cash-flow method least exposed to the earnings cycle. The result implies an excess return of about 5.4% over the 4.03% T-bill. At 22.13% volatility, the highest in the universe (key consideration 1), that is a Sharpe of about 0.24, below US large cap. That is appropriate for an asset that is effectively a China policy position plus a semiconductor cycle position plus a short-dollar position (key considerations 2 and 3). Risk-based PC methods will give it a small weight regardless. I imported no carry or local-rate reasoning from usd_em_debt (key consideration 5), and no survey candidate was available. The governing IPS (config/ips.yaml) is marked ratified for this run. Confidence is medium: the dispersion is moderate, but the regime call is low-confidence and the asset's volatility is high.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.57% | the most pessimistic available candidate is `regime_adjusted` at 7.57%, -1.87pp against the judged estimate. After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +6.00%); credibility weight 0.72, plus 4.03% T-bill. |
| **base** | 9.44% | The judge's estimate, 9.44%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.76% | the most optimistic available candidate is `implied_erp_cape` at 11.76%, +2.32pp against the judged estimate. 7.01% real earnings yield (EEM trailing earnings yield) + 2.3% expected inflation + 2.45% variance add-back. |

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
- `EEM` (etf): 2003-05-31 to 2026-09-30, 281 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
