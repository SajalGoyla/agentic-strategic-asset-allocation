# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.67%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 65%, `survey_consensus` 35%). The 6 available candidates span 3.00%–4.03% (1.03pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> For cash the regime matters only through the policy path. There is no risk premium to tilt toward. The stage-1 read is marginal expansion at the late-cycle boundary, at low confidence (0.35), with a 20-30% recession probability and sticky above-trend inflation. That argues for some easing from today's 4.03% bill yield over three years, because late-cycle and recession-risk states historically end in cuts. Sticky inflation caps how far and how fast that easing can go. Exhibit 4's late-cycle and recession tilts (toward regime-adjusted and Black-Litterman) do not carry over here. For cash those two methods are the T-bill restated, so tilting toward them would simply anchor on today's yield. I express the regime view as a partial pull from the spot yield toward the long-run bill expectation instead: roughly two-thirds spot, one-third long-run anchor. That fits a 3-year horizon in which some, but not all, normalisation happens.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.66% | 0.10% | -0.85 | -1.07 | 0.0% | 0.3% | 100% |
| 3y (36m) | 4.45% | 0.21% | -0.27 | -0.37 | 0.0% | 0.3% | 100% |
| 5y (60m) | 3.65% | 0.51% | -1.28 | -1.33 | -0.1% | -0.0% | 90% |
| 10y (120m) | 2.30% | 0.56% | -1.41 | -1.49 | -0.2% | -0.0% | 82% |
| since_1990 (441m) | 2.67% | 0.65% | -0.75 | -0.96 | -0.4% | -0.2% | 78% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.35 | commodities | -0.15 |
| gold | +0.18 | us_small_cap | -0.06 |
| intermediate_treasuries | +0.12 | us_value | -0.04 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.0300 | +0.572 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF), and the yield_level signal (+0.57) shows the starting bill yield is high against its own history. Key consideration 2 rules out quoting that spot yield as the 3-year CMA. The CMA has to be the expected average overnight rate over the horizon. Three candidates are not independent evidence: historical_erp, regime_adjusted and bl_equilibrium each equal the 4.03% T-bill plus a near-zero 'excess return'. The -0.10% historical excess is ETF fee and tracking drag, not a premium, and BL's equilibrium excess is mechanically zero. Weighting them alongside yield_building_block would count the spot yield three or four times. That is why the auto-blend (3.78%) puts about 78% effective weight on 4.03%. I set all three to zero weight. The only forward-looking counterweight is the SPF BILL10 at 3.00%, which is a 10-year average, longer than our 3-year horizon. Because the near years sit closer to today's rate, it overstates the decline for a 3-year window, which is why it gets 35% rather than half. The tight 1.03pp spread is horizon mismatch between spot and long-run anchors, not a data error.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0332 | +0.497 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0132 | +0.480 | price against its 10-month moving average |
| mean_reversion | +0.1311 | -0.726 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0332 | -0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is +0.24. Its strongest positive inputs are yield_level (+0.57), momentum and trend, and these describe the current high carry rather than the forward path. Momentum and trend in a bill index are simply accrued yield, so they confirm that today's rate is high but say nothing about where it averages. Mean_reversion at -0.73 flags that the 36-month return (4.45%) is stretched relative to history, which is consistent with rates drifting lower. Regime_fit (-0.28) also points to below-average cash returns in expansion months. Monetary_policy_alignment (+0.14) is mildly supportive of cash holding up. Net, the signals support keeping the estimate close to the spot yield but not at it. That matches a blend tilted toward yield_building_block with a minority weight on the long-run survey anchor. I hedge against the carry signals rather than extrapolating them.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0003 | -0.280 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.3837 | -0.020 | correlation with the growth score (-0.38) times its level today (+0.05) |
| inflation_alignment | -0.2293 | +0.062 | correlation with the inflation score (-0.23) times its level today (-0.27) |
| monetary_policy_alignment | -0.6323 | +0.137 | correlation with the monetary_policy score (-0.63) times its level today (-0.22) |
| financial_conditions_alignment | +0.1761 | +0.062 | correlation with the financial_conditions score (+0.18) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 3.93% | 0.30 | — | -0.10% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 3.93% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 4.03% | 0.40 | — | Equilibrium excess return +0.00% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 3.00% | 0.50 | 35% | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.03% | 0.80 | 65% | 4.03% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.78% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 65%, `survey_consensus` 35%. Final estimate 3.67%, inside the hard [3.00, 4.03] range Exhibit 4 requires.

> Final estimate: 3.67%, from a custom blend of 65% yield_building_block (4.03%) and 35% survey_consensus (3.00%). It sits inside the [3.00, 4.03] range, below the auto-blend's 3.78%.

Why this blend:
- Cash's CMA is the expected average overnight rate over three years (key consideration 2), not today's bill yield and not a premium.
- The two genuinely distinct inputs are the spot yield and the long-run bill expectation. Historical, regime-adjusted and BL are T-bill restatements and were excluded to avoid triple-counting 4.03%.
- With late-cycle risk and some easing likely but bounded by sticky inflation, a roughly two-thirds/one-third pull from spot toward the 10-year anchor is a modest, defensible adjustment rather than a large call.

Consequences to flag:
- **Risk-free rate for the whole pipeline (key consideration 1).** Under decision 38 this 3.67% becomes the Sharpe denominator for all 18 assets. Moving it from 3.78% to 3.67% slightly raises every risky asset's implied Sharpe. The adjustment was kept small for that reason.
- **Volatility floor (key consideration 3).** Cash's 0.62% volatility is the universe floor. Variance-minimising PC methods will gravitate to it absent IPS floors, regardless of this CMA.
- **IPS return objective (key consideration 4).** At 3.67% nominal, cash cannot clear CPI + 3% in any ordinary state, so heavy cash allocations will miss the return objective by construction.
- **Role (key consideration 5).** Its case rests on liquidity and optionality as the funding account, which no expected-return figure captures.

The governing IPS (config/ips.yaml) is ratified per the run header. No flow or positioning view is claimed, because runtime web search is not available (decision 26).

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.00% | the most pessimistic available candidate is `survey_consensus` at 3.00%, -0.67pp against the judged estimate. SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| **base** | 3.67% | The judge's estimate, 3.67%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.03% | the most optimistic available candidate is `bl_equilibrium` at 4.03%, +0.36pp against the judged estimate. Equilibrium excess return +0.00% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **This asset's CMA *is* the risk-free rate the whole pipeline uses.** Decision 38 sets the Sharpe-ratio denominator's risk-free rate to this asset's own judged CMA, because cash is the risk-free asset of this universe. Two different numbers for one thing gave cash a negative Sharpe and made every return-optimised method treat it as strictly dominated. Your estimate therefore reprices the risk-adjusted ranking of all eighteen assets - the most consequential CMA in the set, and the one least likely to look that way.
2. **The build-up is the expected average overnight rate, not a premium over anything.** There is no risk premium to estimate. The forward curve and the macro agent's monetary-policy score are the inputs, and the horizon matters: a 3-year CMA has to average the expected path, not quote today's bill yield.
3. **It sets the volatility floor of the universe at 0.62%,** about a thirty-sixth of emerging markets'. That is why every variance-minimising PC method converges on it when the IPS sets no asset-class floors, and why four of our candidates hold 62-92% cash. The CMA is not the cause, but your rationale is the right place to note the consequence.
4. **It fails the IPS return objective by construction.** A bill yield minus expected inflation does not clear CPI + 3% in any ordinary state, so a portfolio that holds much of it cannot meet the objective. That is a true statement about the asset, not a defect in it.
5. **It is the funding and liquidity account, not a return-seeking holding.** The honest case for cash is optionality and the ability to meet obligations without selling, neither of which appears in an expected-return number.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2026-09-30, 232 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
