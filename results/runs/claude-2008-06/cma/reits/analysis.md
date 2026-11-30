# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.30%** over 3 years, nominal, against expected volatility of 13.97%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 35%, `inverse_gordon` 50%, `regime_adjusted` 15%). The 5 available candidates span 5.29%–13.34% (8.04pp), described as **wide** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50). Exhibit 4 tilts recessions toward regime-adjusted and Black-Litterman, but Black-Litterman is unavailable before 2010. The regime-adjusted 13.34% rests on just 14 past recession months, with a credibility weight of 0.19. Those months are dominated by the 2001 episode, when REITs rallied as a defensive, high-yield refuge while technology equities collapsed. This recession is different: it is credit- and property-led, with financial conditions at -0.56. A levered real-asset equity that depends on secured debt and equity issuance to refinance is near the epicentre, not a refuge. The analogue's sample is thin and its mechanism probably does not transfer, so I cut regime_adjusted to 15%, half its auto-blend weight. I kept some weight for the genuine point that 3-year returns starting inside recessions have tended to be above average once prices have reset.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -12.09% | 21.34% | -0.65 | -0.80 | -22.2% | -9.5% | 42% |
| 3y (36m) | 10.58% | 16.75% | 0.45 | 0.67 | -26.3% | -9.5% | 56% |
| 5y (60m) | 17.04% | 16.79% | 0.85 | 1.23 | -26.3% | -14.6% | 67% |
| 10y (120m) | 11.69% | 15.19% | 0.58 | 0.86 | -26.3% | -14.6% | 62% |
| since_1990 (221m) | 12.60% | 13.82% | 0.63 | 1.00 | -26.3% | -14.6% | 62% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.46 | short_treasuries | -0.18 |
| us_small_cap | +0.46 | cash | -0.13 |
| hy_corporates | +0.42 | commodities | -0.07 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> Key consideration 2 governs the valuation methods. implied_erp_cape uses an aggregate GAAP earnings yield, and depreciation on long-lived property makes that structurally meaningless for REITs (the candidate's own rationale says it understates). It gets zero weight.

inverse_gordon is the closest thing to the dividend-plus-NOI-growth build this file prescribes, but it needs reading carefully:
- The 4.35% dividend yield is the right anchor. Payout is pinned by the REIT distribution requirement, and the yield has risen after a 22% drawdown.
- The -5.28% net buyback term reflects REITs' structural reliance on equity issuance to grow. Pairing that dilution with only aggregate GDP growth (2.75% real plus 2.5% inflation) understates per-share returns somewhat, because issuance funds acquisitions.
- A plain build of 4.35% yield, NOI growth of roughly inflation plus a little, and the 0.98% add-back lands around 8-9%.
- So the 5.29% headline is a floor rather than a central estimate, and I give it half the weight rather than all of it.

On cap rates against DFII10: the 10-year real yield was moderate in mid-2008, so the spread is not alarming on its own. But appraisal-based private values had not yet marked down, and listed REITs trading below NAV signal that further private repricing is expected. That argues against the long-run historical premium being a clean guide.

Key consideration 4 adds a further discount. The since-1990 history, which feeds historical_erp at 10.45%, describes a 1990s recovery from deeply cheap levels and a different property mix. I hold that method at 35% rather than leaning on it.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.1050 | -0.687 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0295 | -0.131 | price against its 10-month moving average |
| mean_reversion | +0.3442 | +0.120 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.1050 | -0.667 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is -0.26 and it confirms a below-blend estimate. Twelve-month momentum (-0.69) and relative momentum (-0.67) are among the weakest in the universe, and price is below its 10-month average. The only offset is mild mean reversion (+0.12) from the drawdown. The measured macro alignments are near zero, so the bearish tilt comes from price action, not from the macro mapping. That is consistent with the market beginning to price property-credit stress. I hedge the methods' direction downward: the final figure sits 0.8pp below the 9.10% auto-blend rather than at or above it, as a recession-analogue reading would suggest.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.0359 | -0.021 | correlation with the growth score (+0.04) times its level today (-0.59) |
| inflation_alignment | -0.0051 | +0.000 | correlation with the inflation score (-0.01) times its level today (-0.10) |
| monetary_policy_alignment | +0.0419 | +0.011 | correlation with the monetary_policy score (+0.04) times its level today (+0.27) |
| financial_conditions_alignment | +0.1624 | -0.090 | correlation with the financial_conditions score (+0.16) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.97%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 10.45% | 0.31 | 35% | +8.81% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 13.34% | 0.40 | 15% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +16.66% a year (all months +10.54%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 5.29% | 0.42 | 50% | 4.35% dividends -5.28% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.98% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.68% | 0.21 | — | 3.20% real earnings yield (aggregate earnings yield from WRDS 2008-05; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 0.98% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 9.10% | 0.36 | — | Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 31%, implied_erp_cape 16%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 35%, `inverse_gordon` 50%, `regime_adjusted` 15%. Final estimate 8.30%, inside the hard [5.29, 13.34] range Exhibit 4 requires.

> Final estimate is 8.30%, a custom blend: inverse_gordon 50%, historical_erp 35%, regime_adjusted 15%, implied_erp_cape 0%. It lies inside the 5.29-13.34% range and is about 0.8pp below the auto-blend, similar in direction to our judge's past REIT markdown.

The treatment of each candidate:
- **implied_erp_cape:** excluded as structurally inapplicable, since GAAP earnings are distorted by depreciation (key consideration 2).
- **inverse_gordon:** the anchor, as the closest proxy for dividend yield plus NOI growth. I do not take its 5.29% at face value, because the full issuance haircut against GDP-only growth understates a sector that issues equity to buy assets.
- **historical_erp:** retained at a reduced weight. The long sample reflects a cheaper starting point and a different property mix (key consideration 4).
- **regime_adjusted:** trimmed to a small weight. Its 14-month, credibility-0.19 analogue reflects a recession in which REITs were a refuge, whereas this one is property- and credit-driven.

REITs are treated as levered real-asset equity, not a bond substitute (key consideration 1). That supports keeping a real equity premium over the 1.64% T-bill of roughly 6.7pp, but not the double-digit figures. Weak momentum and stressed financial conditions confirm the downward tilt. Confidence is low given 8pp of dispersion and only four applicable candidates.

The estimate is governed by config/ips.yaml, which is ratified. The narrative should therefore show header.ips_status as ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 5.29% | the most pessimistic available candidate is `inverse_gordon` at 5.29%, -3.01pp against the judged estimate. 4.35% dividends -5.28% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.98% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| **base** | 8.30% | The judge's estimate, 8.30%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 13.34% | the most optimistic available candidate is `regime_adjusted` at 13.34%, +5.04pp against the judged estimate. After the 14 past months labelled recession, excess returns over the next 3 years averaged +16.66% a year (all months +10.54%); credibility weight 0.19, plus 1.64% T-bill. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **A levered real-asset equity, not a bond substitute.** Correlation of 0.65 with US large cap on our matrix. REITs are equities whose underlying assets happen to be buildings, and balance-sheet leverage amplifies both the rate sensitivity and the equity beta.
2. **Use FFO or AFFO, not GAAP earnings.** Depreciation on long-lived property makes reported earnings and therefore P/E and CAPE close to meaningless for this sector. Dividend yield plus net-operating-income growth is the right build, and the payout is constrained by the REIT distribution requirement.
3. **Cap rates trade against real yields,** which is why `DFII10` is in this asset's `cma_series`. The valuation question is the spread between property cap rates and the real 10-year yield, not the nominal level of rates.
4. **The property mix has changed fundamentally.** Weight has moved away from office and regional retail toward industrial, data centres and communication towers, so sector betas and yields estimated on the long history describe a different asset class from today's index. The paper's judge marked REITs down only -0.2%; ours marked them -0.68%.
5. **Public and private valuations diverge for long stretches.** Listed REITs reprice daily and can trade at a sustained discount or premium to appraised NAV. A discount is information about the forward return, and it is also a reason the listed series is more volatile than the underlying property.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2008-05-31, 44 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
