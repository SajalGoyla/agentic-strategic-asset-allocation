# Cash — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 1.50%** over 3 years, nominal, against expected volatility of 0.62%. Judge confidence **medium_high**, selection by **custom blend** (`yield_building_block` 60%, `historical_erp` 20%, `regime_adjusted` 20%). The 6 available candidates span 1.45%–2.75% (1.30pp), described as **tight** dispersion.

## 2. The asset class

**Cash** (cash), tracked by `BIL` against Bloomberg 1-3 Month US Treasury Bill.

- **Macro sensitivity:** Growth (0), Rates (+), Inflation (0), Dollar (0)
- **Primary valuation lens:** the policy path: `DTB3`, `DGS1MO` and `DFF`
- **Return history from** 1980-01-31 to 2019-12-31

## 3. Macro view

**Expansion** — mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live. Confidence medium (0.50); recession probability 20–30%. Dimension scores: growth +0.248 · inflation +0.519 · monetary_policy +0.106 · financial_conditions +0.238.

The judge's reading of what that implies for this asset:

> The regime is a mature expansion extended by the Fed's three 2019 insurance cuts (funds target 1.50-1.75%), with a flat curve, a goods-sector soft patch and a 20-30% recession probability. Over a 3-year horizon the risk to the overnight-rate path is asymmetric to the downside. A resumed hiking cycle is unlikely with policy just eased and inflation near target. A slowdown would bring further cuts, and in a recession they would be fast and deep. Cash has a positive rates sensitivity and no growth or inflation exposure, so the regime matters only through the expected policy path. That path argues for averaging slightly below today's 1.54% bill yield, not above it. The regime-adjusted candidate (1.45%) agrees: after past expansion months, bills slightly lagged their starting yield. This is a policy-path effect, not a risk premium.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 2.03% | 0.11% | -1.87 | -1.81 | 0.0% | 0.1% | 100% |
| 3y (36m) | 1.48% | 0.20% | -1.98 | -1.83 | -0.0% | -0.0% | 97% |
| 5y (60m) | 0.88% | 0.27% | -2.11 | -1.90 | -0.1% | -0.0% | 70% |
| 10y (120m) | 0.41% | 0.24% | -2.06 | -1.88 | -0.4% | -0.0% | 44% |
| since_1990 (360m) | 2.65% | 0.66% | -0.68 | -0.90 | -0.4% | -0.2% | 79% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| short_treasuries | +0.27 | us_small_cap | -0.10 |
| gold | +0.09 | us_value | -0.09 |
| intermediate_treasuries | +0.07 | reits | -0.07 |

## 6. Valuation and fundamentals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| yield_level | +1.5400 | -0.020 | DTB3: starting yield against its own history: the dominant predictor of bond return |

The judge's valuation assessment:

> Cash has no valuation in the equity sense. Its lens is the policy path (DTB3 1.54%, DGS1MO and DFF near the 1.55-1.60% effective rate). Key consideration 2 says the CMA must be the expected average overnight rate over 3 years, not today's quote. In January 2020 the front end priced roughly one more cut, with 1-2 year yields around 1.3-1.5%. That implies a 3-year average modestly under the current bill yield. The yield_building_block (1.54%) is the anchor because it is the starting point of that path. The survey_consensus (2.75%) is SPF BILL10, a 10-year average that assumes eventual normalisation. Its horizon does not match ours, and it sits above both the forward curve and the current funds rate, so I give it zero weight. The yield_level signal (-0.02) confirms yields sit near the middle of their own post-1990 history once the zero-bound decade is included, so this is neither a stretched nor a depressed reading.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0190 | +0.120 | 11-month return skipping the last 1, vs. its own history |
| trend | +0.0067 | +0.052 | price against its 10-month moving average |
| mean_reversion | +0.0442 | +0.084 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0190 | -0.889 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite (-0.10) is mildly negative but mostly irrelevant to a T-bill. Relative momentum (-0.89) only says risk assets outran cash, which carries no information about the bill path. The informative pieces are the macro alignments. Monetary_policy_alignment (-0.08) and inflation_alignment (-0.21) lean against higher short rates, and regime_fit (-0.24) shows cash returns in expansions below their unconditional mean. All of these point to a flat-to-lower overnight path. That confirms tilting slightly below the starting yield and rejects the survey's higher normalisation path. Trend and 12-1 momentum are small positives that reflect the 2018-19 rate level already locked in, not the forward path.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | -0.0002 | -0.242 | mean return in 159 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.0280 | +0.007 | correlation with the growth score (+0.03) times its level today (+0.25) |
| inflation_alignment | -0.3960 | -0.205 | correlation with the inflation score (-0.40) times its level today (+0.52) |
| monetary_policy_alignment | -0.7202 | -0.076 | correlation with the monetary_policy score (-0.72) times its level today (+0.11) |
| financial_conditions_alignment | +0.4073 | +0.097 | correlation with the financial_conditions score (+0.41) times its level today (+0.24) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (0.62%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 1.45% | 0.30 | 20% | -0.09% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| `regime_adjusted` | 1.45% | 0.25 | 20% | After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.08%); credibility weight 0.69, plus 1.54% T-bill. |
| `bl_equilibrium` | 1.54% | 0.40 | — | Equilibrium excess return +0.00% at a 1.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size. |
| `inverse_gordon` | — | — | — | unavailable: not applicable to cash |
| `implied_erp_cape` | — | — | — | unavailable: not applicable to cash |
| `survey_consensus` | 2.75% | 0.50 | — | SPF median BILL10 2.75% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 1.54% | 0.80 | 60% | 1.54% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 1.79% | 0.53 | — | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## 10. The judgment

Selection: **custom blend** — `yield_building_block` 60%, `historical_erp` 20%, `regime_adjusted` 20%. Final estimate 1.50%, inside the hard [1.45, 2.75] range Exhibit 4 requires.

> Final estimate: 1.50%. It is 60% yield_building_block (1.54%), 20% historical_erp (1.45%) and 20% regime_adjusted (1.45%), sitting at the lower end of the tight 1.45-2.75% range.

Why this blend:
- Cash has no risk premium (consideration 2). The two historical methods are used only because each equals the current bill yield less a ~0.1pp drag. That drag approximates the forward curve's mild downward slope and the downside skew of late-cycle policy. I do not treat them as estimates of a premium.
- I set survey_consensus to zero despite its 0.50 confidence. It is a 10-year normalisation forecast, and its inclusion lifts the auto-blend to 1.79%. That would overstate the 3-year average rate by ~0.3pp.

Why getting this right matters:
- Per decision 38 (consideration 1), this number is the pipeline's risk-free rate. An inflated cash CMA would lower every other asset's Sharpe ratio and distort the return-optimised rankings. A rate consistent with the 1.54% bill yield keeps cash's Sharpe near zero rather than negative, so it is no longer mechanically dominated.

Consequences for portfolio construction:
- Volatility is 0.62%, the floor of the universe (consideration 3). Variance-minimising PC methods will gravitate toward cash unless the IPS imposes floors and caps. That is a property of the asset's risk, not of this CMA.
- At 1.50% nominal against roughly 2% expected CPI, cash's real return is slightly negative. It cannot meet the CPI + 3% objective of the ratified IPS (consideration 4). Its role is funding and liquidity optionality, which no expected-return figure captures (consideration 5).

Confidence is medium-high: the path is near-mechanical, and the residual uncertainty is how far the Fed cuts if the late-cycle risk materialises.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 1.45% | the most pessimistic available candidate is `historical_erp` at 1.45%, -0.05pp against the judged estimate. -0.09% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield. |
| **base** | 1.50% | The judge's estimate, 1.50%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 2.75% | the most optimistic available candidate is `survey_consensus` at 2.75%, +1.25pp against the judged estimate. SPF median BILL10 2.75% a year over 10 years + 0.00% variance add-back. |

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
- `BIL` (etf): 2007-06-30 to 2019-12-31, 151 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
