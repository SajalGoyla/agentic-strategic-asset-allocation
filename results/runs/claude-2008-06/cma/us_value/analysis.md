# US Value — investment case

_13-section investment case (Ang, Azimbayev & Kim 2026, Exhibit 3). Horizon 3 years, nominal. Section contents are our reconstruction; the paper names the report without listing its sections._

## 1. Recommendation

**Expected return 9.90%** over 3 years, nominal, against expected volatility of 13.05%. Judge confidence **low**, selection by **custom blend** (`historical_erp` 30%, `regime_adjusted` 35%, `inverse_gordon` 20%, `implied_erp_cape` 15%). The 5 available candidates span 8.93%–11.55% (2.62pp), described as **tight** dispersion.

## 2. The asset class

**US Value** (equity), tracked by `IWD` against Russell 1000 Value.

- **Macro sensitivity:** Growth (+), Rates (+), Inflation (+), Dollar (0)
- **Primary valuation lens:** the value-growth spread; dividend yield carries more of the total return
- **Return history from** 1980-01-31 to 2008-05-31

## 3. Macro view

**Recession** — with stagflationary pressure: energy-driven headline inflation limits further policy easing. Confidence medium (0.50); recession probability 55–75%. Dimension scores: growth -0.587 · inflation -0.096 · monetary_policy +0.274 · financial_conditions -0.556.

The judge's reading of what that implies for this asset:

> Stage 1 calls a recession with stagflationary pressure: growth is deeply negative (-0.59), financial conditions are tight (-0.56), and recession odds are 55-75%. Energy-driven headline inflation limits further Fed easing. For US Value this regime hits through its sector mix, not through a style premium in the abstract. Financials are the largest weight and sit at the centre of the credit stress. Industrials are cyclical. Energy is the only sleeve the stagflationary tilt helps. Exhibit 4 tilts recession toward regime-adjusted and Black-Litterman. Black-Litterman is unavailable (no full ETF market sizes in 2008), so regime_adjusted carries the largest single weight (0.35). Its credibility weight is only 0.19 on 14 recession months, so it is mostly the unconditional premium, and I do not treat it as a strong regime signal. The rates sensitivity matters here too. Value is the short-duration equity sleeve that gains from higher rates. An easing cycle compresses bank net interest margins only partly, because the curve has steepened, so the rates channel offers no offset to the growth and credit damage.

## 4. Return and risk history

| Window | Return | Volatility | Sharpe | Sortino | Max drawdown | Worst month | Hit rate |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1y (12m) | -12.44% | 10.67% | -1.48 | -1.58 | -15.7% | -5.0% | 33% |
| 3y (36m) | 7.27% | 8.96% | 0.39 | 0.54 | -15.7% | -5.0% | 67% |
| 5y (60m) | 11.28% | 8.86% | 0.92 | 1.51 | -15.7% | -5.0% | 68% |
| 10y (120m) | 6.34% | 13.94% | 0.27 | 0.38 | -27.9% | -16.1% | 60% |
| since_1990 (221m) | 10.99% | 13.29% | 0.55 | 0.81 | -27.9% | -16.1% | 65% |

## 5. Correlations and portfolio role

Over the 10y window, against the other 17 asset classes:

| Most correlated | | Least correlated | |
|---|---:|---|---:|
| us_large_cap | +0.90 | short_treasuries | -0.39 |
| intl_developed | +0.75 | intermediate_treasuries | -0.31 |
| us_growth | +0.73 | long_treasuries | -0.26 |

## 6. Valuation and fundamentals

_No valuation signal was emitted for this asset._

The judge's valuation assessment:

> The two valuation methods (11.5-11.6%) look cheap on the surface, but both rest on trailing 2008-05 WRDS data that this environment is about to invalidate. The 8.18% aggregate earnings yield uses trailing earnings for a financials-heavy index before most of the credit write-downs were booked, so forward earnings are likely well below it. The inverse-Gordon build includes a 2.91% net buyback yield. Banks and brokers have halted buybacks and are issuing equity to recapitalise, which makes net issuance dilutive and likely turns that component negative over the horizon. The 2.54% dividend yield is also at risk from bank dividend cuts. Key consideration 4 says the dividend-heavy Gordon build is more reliable for value than for growth, and in normal conditions I would weight it most. Here its buyback and payout inputs are stale in a predictable direction, so I cut inverse_gordon to 0.20 and implied_erp_cape to 0.15. On book value (consideration 3), I read the wide book-based value spread as partly an artefact. Intangible-light screens are one reason. The more pressing one in mid-2008 is that bank book values are overstated pending marks, so value looks cheaper on book than it really is. I do not treat the spread as an opportunity signal.

## 7. Technical signals

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| momentum_12_1 | -0.1244 | -0.763 | 11-month return skipping the last 1, vs. its own history |
| trend | -0.0298 | -0.555 | price against its 10-month moving average |
| mean_reversion | +0.2232 | +0.390 | 36-month return, inverted: a stretched run tends to revert |
| relative_momentum | -0.1244 | -0.778 | momentum rank against the other 17 asset classes |

The judge on how the signals line up against the methods:

> The composite is bearish (-0.34). Momentum (-0.76), relative momentum (-0.78) and trend (-0.55) are all strongly negative, consistent with the financials sell-off; the trailing 1-year return is -12.4%. The macro alignment signals are only mildly negative because value's measured correlations with the dimension scores are small. The only positive signal is mean reversion (+0.39). That points to an eventual rebound, but over a 3-year horizon beginning in an unresolved credit crisis it does not override the weak trend. The signals point to the lower half of the candidate range, so I hedge the high-confidence-weighted valuation methods rather than follow them. I stop short of the historical floor because entry valuations are lower than average and mean reversion supports some recovery within three years.

## 8. Macro sensitivity and regime fit

| Signal | Value | Score | Reading |
|---|---:|---:|---|
| growth_alignment | +0.1369 | -0.080 | correlation with the growth score (+0.14) times its level today (-0.59) |
| inflation_alignment | +0.0375 | -0.004 | correlation with the inflation score (+0.04) times its level today (-0.10) |
| monetary_policy_alignment | -0.0598 | -0.016 | correlation with the monetary_policy score (-0.06) times its level today (+0.27) |
| financial_conditions_alignment | +0.2215 | -0.123 | correlation with the financial_conditions score (+0.22) times its level today (-0.56) |

_`by_regime` is empty in this run: the historical-analysis skill fills it only when a regime history is supplied, so the measured dimension alignments above are the whole of the regime evidence for this asset._

## 9. Capital market assumption: the candidates

Eight candidates are computed by script with no model involved (§3.3). Volatility (13.05%) comes from the covariance matrix, not from a candidate.

| Method | Estimate | Confidence | Judge weight | Note |
|---|---:|---:|---:|---|
| `historical_erp` | 8.93% | 0.31 | 30% | +7.29% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 9.08% | 0.40 | 35% | After the 14 past months labelled recession, excess returns over the next 3 years averaged +7.06% a year (all months +7.53%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | — | — | — | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 11.55% | 0.42 | 20% | 2.54% dividends +2.91% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.85% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| `implied_erp_cape` | 11.53% | 0.35 | 15% | 8.18% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 0.85% variance add-back. |
| `survey_consensus` | — | — | — | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | — | — | — | unavailable: not applicable to equity |
| `auto_blend` | 10.33% | 0.37 | — | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%. |

## 10. The judgment

Selection: **custom blend** — `historical_erp` 30%, `regime_adjusted` 35%, `inverse_gordon` 20%, `implied_erp_cape` 15%. Final estimate 9.90%, inside the hard [8.93, 11.55] range Exhibit 4 requires.

> Dispersion is tight (2.62pp), so the choice moves the estimate by roughly 1pp at most. The candidates split into two pairs: the backward-looking pair (historical 8.93%, regime 9.08%) and the valuation pair (Gordon 11.55%, CAPE-style 11.53%). The auto-blend (10.33%) weights the valuation pair at 52% based on their self-stated confidence. That confidence does not account for one problem specific to this asset in June 2008: their inputs are trailing earnings, buybacks and dividends from a financials-dominated index entering a recapitalisation phase, and they are biased upward. I therefore use a custom blend: historical_erp 0.30, regime_adjusted 0.35, inverse_gordon 0.20, implied_erp_cape 0.15. This gives 9.90%, inside [8.93, 11.55] and about 0.4pp below the auto-blend. I kept meaningful weight on the valuation methods because entry prices after a 15.7% drawdown are genuinely lower, and value's dividend-heavy return makes the Gordon build structurally useful (consideration 4). That implies an excess return of about 8.3% over a 1.64% T-bill at 13.05% volatility, a Sharpe ratio near 0.63. That is not conservative in absolute terms, and the hard range does not let me go below 8.93%. This is why confidence is low. The return depends heavily on bank margins and the oil price (consideration 2), and the downside scenario should lean well below the floor of the range. For portfolio construction, note that Russell splits some names across the Value and Growth indices (consideration 5), so combined us_value and us_growth weights double-count those holdings. Governing policy is config/ips.yaml, which is ratified as of this run.

## 11. Scenarios

| Scenario | Return | Derivation |
|---|---:|---|
| **bear** | 8.93% | the most pessimistic available candidate is `historical_erp` at 8.93%, -0.97pp against the judged estimate. +7.29% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| **base** | 9.90% | The judge's estimate, 9.90%, by custom blend across 5 available candidates. This is the recommendation and the number every downstream agent consumes. |
| **bull** | 11.55% | the most optimistic available candidate is `inverse_gordon` at 11.55%, +1.65pp against the judged estimate. 2.54% dividends +2.91% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.85% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |

## 12. Key risks and what would invalidate the view

From this asset's own description file — the asset-class-specific instructions of Exhibit 3, which the judge was given before deciding:

1. **Short-duration equity.** Value's cash flows arrive sooner than growth's, so it is the one equity sleeve that can benefit from higher rates. Expect its sign on Rates to be the opposite of US Growth's, and treat an estimate that implies otherwise as suspect.
2. **Sector composition is the exposure.** Financials, energy and industrials dominate, so this is partly a bet on bank net interest margins and on the oil price rather than on a style premium in the abstract.
3. **Book value measures less than it used to.** Value screens built on book value penalise firms whose capital is intangible, and intangible investment has grown as a share of the economy. A wide book-based value spread may be a measurement artefact rather than an opportunity. Say which reading you take.
4. **Dividend yield is a larger share of expected return** than for the other equity sleeves, which makes the inverse-Gordon build more reliable here than it is for growth.
5. **Style indices overlap.** Russell splits some companies across both the Value and Growth indices, so this sleeve and `us_growth` are not mutually exclusive holdings and their combined weight double-counts those names.

The `cma` contract carries no free-text notes field, so anything the judge wanted to flag beyond these appears in section 10's rationale.

## 13. Provenance and limitations

Return history is spliced from the longest-lived proxies backwards from the ETF (decision 3):

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2008-05-31, 96 months

**Known limitations of this case.**

- **No sentiment, flows or positioning.** Exhibit 3 step 5 sources these from a runtime web search; this pipeline reads data only through `DataStore` (decision 26), so the category is omitted rather than proxied.
- **The scenario range is methodological disagreement, not a stress test.** Tail risk is computed at the portfolio level by the CRO.
- **Expected volatility is the covariance matrix's**, estimated over the full history with Ledoit–Wolf shrinkage, so it is not conditioned on the current regime.
- **The governing IPS (v0.2) is ratified.**
