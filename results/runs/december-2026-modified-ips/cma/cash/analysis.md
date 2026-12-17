# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 3.77%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium**, selection by **custom blend** (`yield_building_block` 60%, `survey_consensus` 40%). The 6 available candidates span 3.00%–4.28% (1.28pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2026-11-30

## 3. Macro view

**Late-cycle** — late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads. Confidence low (0.40); recession probability 25–40%. Dimension scores: growth +0.071 · inflation -0.174 · monetary_policy -0.319 · financial_conditions -0.021.

The judge's reading of what that implies for this asset:

> Stage 1 calls late-cycle at low confidence (0.40), with a monetary-policy score of -0.32 (restrictive) and a 25-40% recession probability. For cash this does not change a risk premium, because there is none. It changes the expected policy path. Restrictive real rates late in the cycle, with recession odds that high, point to easing over a 3-year horizon. So the average overnight rate should sit below today's 4.28% DTB3 rather than at it. I do not lean on regime_adjusted. For cash its 'regime excess' is only bill-index tracking noise (-0.10%) added to the same 4.28% bill yield. It is also conditioned on 'expansion' months while stage 1 labels the regime late_cycle. That label mismatch is a data inconsistency, not information, so the method gets zero weight.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 3.68% | 0.10% | -1.09 | -1.29 | 0.0% | 0.3% | 100% |
| 3y (36m) | 4.37% | 0.20% | -0.37 | -0.49 | 0.0% | 0.3% | 100% |
| 5y (60m) | 3.80% | 0.46% | -1.21 | -1.27 | -0.0% | -0.0% | 93% |
| 10y (120m) | 2.36% | 0.55% | -1.37 | -1.46 | -0.2% | -0.0% | 82% |
| since_1990 (443m) | 2.67% | 0.65% | -0.75 | -0.96 | -0.4% | -0.2% | 79% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.35 | commodities | -0.16 |
| gold | +0.13 | us_small_cap | -0.05 |
| intermediate_treasuries | +0.10 | reits | -0.04 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +4.2800 | +0.621 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF), not a price multiple. The starting bill yield of 4.28% is high against its own history (yield_level +0.62). It is the right anchor for the first part of the horizon, but quoting it for all three years assumes policy stays on hold. Key consideration 2 rules that out: the CMA must average the expected path. SPF BILL10 at 3.00% is a 10-year average and roughly marks where forecasters see the neutral bill rate. A 3-year average should lie between today's yield and that long-run level, nearer the start because easing is gradual. Three candidates are structurally the starting yield restated and are not independent evidence: historical_erp (4.28 less -0.10 tracking noise), regime_adjusted (same) and bl_equilibrium (4.28 plus a mechanically zero equilibrium premium for the risk-free asset). Weighting them would triple-count the no-change path, which is what the auto-blend's 3.97% effectively does. I give them zero weight.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0332 | +0.501 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0138 | +0.517 | price against its 10-month moving average |
| mean_reversion | +0.1286 | -0.707 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0332 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The monetary_policy_alignment signal (+0.20) reflects cash's positive return exposure to restrictive policy today. That supports a starting point near the current yield. The strong 12-1 momentum (+0.50) and trend (+0.52) signals only record that bill yields have been high over the past year, which is backward-looking for a mechanical asset. The mean_reversion signal (-0.71) is the forward-relevant one: it says the elevated 36-month cash return is unlikely to persist. That agrees with an easing path. Technical signals carry little weight for an asset whose return is set by the policy rate. On balance the signals justify keeping the estimate in the upper-middle of the range rather than at the SPF floor, and the 60/40 blend does that.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0003 | -0.275 | mean return in 161 past 'expansion' months vs. its unconditional mean |
| growth_alignment | -0.3935 | -0.028 | correlation with the growth score (-0.39) times its level today (+0.07) |
| inflation_alignment | -0.2135 | +0.037 | correlation with the inflation score (-0.21) times its level today (-0.17) |
| monetary_policy_alignment | -0.6383 | +0.204 | correlation with the monetary_policy score (-0.64) times its level today (-0.32) |
| financial_conditions_alignment | +0.1603 | -0.003 | correlation with the financial_conditions score (+0.16) times its level today (-0.02) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 4.18% | 0.30 | — | -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.18% | 0.25 | — | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 4.28% | 0.40 | — | Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 3.00% | 0.50 | 40% | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.28% | 0.80 | 60% | 4.28% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.97% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `survey_consensus` 40%. Final estimate 3.77%, inside the hard [3.00, 4.28] range Exhibit 4 requires.

> I set the cash CMA at 3.77%: 60% yield_building_block (4.28%, current DTB3) and 40% survey_consensus (3.00%, SPF 10-year bill average). Key considerations 1 and 2 drive this. Cash has no risk premium, and its 3-year return is the average expected overnight rate. With policy restrictive, recession odds at 25-40% and the stage-1 regime late-cycle, the path more likely drifts down toward the SPF neutral level than holds at 4.28%. Dispersion is tight (1.28pp). The guidance reads dispersion in cash as a data signal, and here it reflects the horizon mismatch between a spot yield and a 10-year survey. I resolve that by blending toward a 3-year path average. historical_erp, regime_adjusted and bl_equilibrium get zero weight because each is the spot bill yield restated, and regime_adjusted also uses an 'expansion' conditioning that conflicts with stage 1. The auto-blend's 3.97% overweights the no-change path for the same reason. Consequences: under decision 38 this 3.77% is the risk-free rate for every Sharpe ratio in the pipeline. A lower rf than spot raises all eighteen assets' implied Sharpe ratios slightly versus using 4.28%, and it keeps cash at a Sharpe of zero, so it is neither dominated nor dominant. The historical negative Sharpe ratios in the table come from the rf mismatch this decision corrects. Cash's 0.62% volatility remains the universe floor, so variance-minimising PC methods will still gravitate to it without IPS floors; that is a property of its risk, not of this CMA. At 3.77% nominal, cash cannot meet the IPS CPI + 3% objective under any ordinary inflation assumption. That is true by construction, and its role is funding and liquidity optionality, which no expected-return number captures. The governing IPS (config/ips.yaml) is ratified. Confidence is medium: the starting yield is near-mechanical, but the path average depends on an easing view that stage 1 holds at only low confidence.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 3.00% | the most pessimistic available candidate is `survey_consensus` at 3.00%, -0.77pp against the judged estimate. SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| **base** | 3.77% | The judge's estimate, 3.77%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 4.28% | the most optimistic available candidate is `bl_equilibrium` at 4.28%, +0.51pp against the judged estimate. Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |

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
- `BIL` (etf): 2007-06-30 to 2026-11-30, 234 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.3) is ratified.**
