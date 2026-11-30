# REITs — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 8.90%** over 3 years, nominal, against expected volatility of 18.99%. Judge confidence **medium**, selection by **custom blend** (`historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 40%). The 6 available candidates span 7.42%–11.94% (4.53pp), described as **moderate** dispersion.

## 2. The asset class

**REITs** (real assets), tracked by `VNQ` against MSCI US IMI Real Estate 25/50.

- **Macro sensitivity:** Growth (+), Rates (--), Inflation (+), Dollar (0)
- **Primary valuation lens:** the dividend yield plus NOI growth; cap rates against the real 10-year yield (`DFII10`)
- **Return history from** 1986-12-31 to 2026-09-30

## 3. Macro view

**Expansion** — marginal expansion at the late-cycle boundary, with sticky above-trend inflation. Confidence low (0.35); recession probability 20–30%. Dimension scores: growth +0.053 · inflation -0.270 · monetary_policy -0.217 · financial_conditions +0.353.

The judge's reading of what that implies for this asset:

> The regime is expansion only marginally, sitting at the late-cycle boundary with sticky above-trend inflation. Classification confidence is low (0.35) and recession probability is 20-30%. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods, while expansion defaults to the blend. With the label this uncertain, I did not let the expansion-conditioned regime_adjusted figure (11.40%) carry much weight. It is also already shrunk toward the unconditional premium at 0.72 credibility. For REITs the binding macro exposures are rates (strongly negative) and growth. The monetary_policy score of -0.22 and inflation score of -0.27 describe an environment where real yields stay elevated rather than fall. That removes the tailwind that drove much of the post-1990 history. As a levered real-asset equity with 0.65 correlation to US large cap, REITs would also take a full equity-beta hit if the late-cycle boundary tips into contraction. Together these argue for leaning on the forward-looking cash-flow and equilibrium anchors rather than the backward-looking ones.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | 1.75% | 15.54% | -0.05 | -0.08 | -8.6% | -6.3% | 50% |
| 3y (36m) | 10.05% | 16.61% | 0.40 | 0.62 | -9.1% | -8.4% | 64% |
| 5y (60m) | 1.36% | 19.19% | -0.03 | -0.04 | -32.8% | -12.9% | 55% |
| 10y (120m) | 4.40% | 17.70% | 0.20 | 0.28 | -32.8% | -19.4% | 60% |
| since_1990 (441m) | 9.26% | 18.54% | 0.43 | 0.62 | -68.3% | -31.7% | 61% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_value | +0.82 | cash | -0.03 |
| us_large_cap | +0.77 | gold | +0.21 |
| hy_corporates | +0.77 | short_treasuries | +0.24 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The right lens for this asset is dividend yield plus NOI growth, with cap rates read against the real 10-year yield, not nominal rates. Of the candidates, inverse_gordon is the closest to that build. It takes a 3.75% dividend yield, subtracts 2.27% of net issuance, adds 4.4% nominal aggregate growth and a 1.80% variance add-back, for 7.68%. The issuance drag is real and specific to REITs. The distribution requirement forces external equity financing of growth, so per-share growth lags aggregate growth. Pairing aggregate GDP growth with net payout is internally consistent. Acquisition-led sector growth can exceed GDP, though, so this figure is if anything slightly conservative. Valuation drift is set to zero because there is no long valuation history to anchor reversion, and I make no cap-rate-compression assumption. implied_erp_cape gets zero weight. Key consideration 2 rules out GAAP earnings for REITs because depreciation on long-lived property distorts P/E. The candidate itself notes that its 3.31% earnings yield understates. historical_erp (11.94%) embeds three decades of falling real yields and cap-rate compression on a property mix (office, regional retail) that no longer describes the index (consideration 4). I treat it as an upper bound rather than a central estimate. Any NAV discount on listed REITs is a possible source of upside, but I cannot source it here and do not claim it.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | +0.0909 | +0.032 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0229 | -0.258 | price against its 10-month moving average |
| mean_reversion | +0.3283 | -0.096 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | +0.0909 | +0.222 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite signal is essentially neutral at +0.02 and does not argue for moving away from the valuation-led anchors in either direction. Macro alignments are near zero apart from a small positive from easier financial conditions (+0.12). Regime_fit is mildly positive (+0.11), which is consistent with giving regime_adjusted some weight rather than none. Technicals are mixed. Relative momentum is positive (+0.22) against the other 17 classes. Price sits below its 10-month moving average (trend -0.26), and the 3-year run (10.05% a year) flags mild mean reversion (-0.10). The recent record is weak in absolute terms: 1.36% a year over 5 years with a 32.75% drawdown during the rate shock. That confirms the rate sensitivity rather than signalling a rebound. Overall the signals neither confirm the high historical figures nor argue for going to the floor of the range. A modest mark-down from the auto-blend is consistent with them.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| regime_fit | +0.0031 | +0.110 | mean return in 160 past 'expansion' months vs. its unconditional mean |
| growth_alignment | +0.0952 | +0.005 | correlation with the growth score (+0.10) times its level today (+0.05) |
| inflation_alignment | +0.0374 | -0.010 | correlation with the inflation score (+0.04) times its level today (-0.27) |
| monetary_policy_alignment | +0.0540 | -0.012 | correlation with the monetary_policy score (+0.05) times its level today (-0.22) |
| financial_conditions_alignment | +0.3320 | +0.117 | correlation with the financial_conditions score (+0.33) times its level today (+0.35) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (18.99%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 11.94% | 0.50 | 15% | +7.91% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 11.40% | 0.40 | 15% | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.02% a year (all months +8.28%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 7.77% | 0.40 | 30% | Equilibrium excess return +3.74% at a 4.3% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | 7.68% | 0.42 | 40% | 3.75% dividends -2.27% net buybacks + 2.1% real growth + 2.3% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2025-12, rolled forward by VNQ's price change; no long valuation history, drift 0). |
| `implied_erp_cape` | 7.42% | 0.21 | — | 3.31% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.3% expected inflation + 1.80% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: not applicable to real_assets |
| `yield_building_block` | — | — | — | unavailable: not applicable to real_assets |
| `auto_blend` | 9.54% | 0.41 | — | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 15%, `regime_adjusted` 15%, `bl_equilibrium` 30%, `inverse_gordon` 40%. Final estimate 8.90%, inside the hard [7.42, 11.94] range Exhibit 4 requires.

> Custom blend at 8.90%: inverse_gordon 40%, bl_equilibrium 30%, historical_erp 15%, regime_adjusted 15%, implied_erp_cape 0%. That sits 0.64pp below the 9.54% auto-blend, in line with our prior REIT mark-down of -0.68% and more than the paper's -0.2%. The two methods weighted most heavily are the closest to how REIT returns are actually built. The Gordon build captures distributions net of the dilution REITs incur funding growth under the payout requirement. BL equilibrium (7.77%) gives a covariance-based anchor that reflects REITs' equity beta and rate exposure without relying on a return history flattered by falling real yields. The historical and regime candidates keep a combined 30% weight. That acknowledges REITs' long-run 9% compound record and an expansion label that is still nominally in place. It also guards against Gordon understating sector growth that runs above GDP. The CAPE/earnings-yield method is excluded as structurally inapplicable because GAAP REIT earnings are depressed by depreciation, which Key consideration 2 rules out. The changed property mix (consideration 4) further discounts the long-history estimates. The result lies within the 7.42-11.94% range. At 18.99% volatility it implies a Sharpe ratio of about 0.26 over the 4.03% T-bill, plausible for a levered real-asset equity in a high real-yield environment. Confidence is medium: dispersion is moderate, but the regime call is low-confidence. Governing policy is config/ips.yaml, whose status is ratified.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 7.42% | the most pessimistic available candidate is `implied_erp_cape` at 7.42%, -1.48pp against the judged estimate. 3.31% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.3% expected inflation + 1.80% variance add-back. |
| **base** | 8.90% | The judge's estimate, 8.90%, by custom blend across 6 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.94% | the most optimistic available candidate is `historical_erp` at 11.94%, +3.04pp against the judged estimate. +7.91% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |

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
- `VNQ` (etf): 2004-10-31 to 2026-09-30, 264 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
