# Board memo — strategic asset allocation

Run `december-2026-modified-ips`, as of 2026-12-31. Recommended by the CIO agent; ensemble
**regime conditional**.

## Recommendation
We recommend adopting the regime-conditional blend of the 15 candidate portfolios. It combines 14 of the 15 investment approaches our analysts proposed, weighting each by how well it suits today's late-cycle economic environment. No single approach accounts for more than about a tenth of the portfolio. The blend meets every hard limit in the Investment Policy Statement without needing any adjustment.

## Expected performance against the benchmark
The benchmark is 60% US large-cap stocks, 30% intermediate Treasuries and 10% investment-grade corporate bonds.

Projected figures for the recommended portfolio:
- expected annual return of about 6.6%, which clears the CPI + 3% real-return requirement;
- expected volatility of about 7.3% a year, within the 7% to 11% band;
- expected tracking error of about 3.9% a year against the benchmark, well inside the 6% limit. In a typical year we would expect results within roughly 4 percentage points of the benchmark.

Historical test since 1993:
- with quarterly rebalancing, the portfolio's worst peak-to-trough loss was about 21%, against a 25% limit;
- its risk-adjusted return (Sharpe ratio) was about 0.63.

Because the portfolio holds fewer US large-cap stocks than the benchmark and spreads more widely across bonds, international assets and real assets, it should lag in a strong US stock rally. It should hold up better in an equity-led sell-off.

## Macro rationale
Our macro analysis places the economy in the late stage of the business cycle, but with modest confidence (40%). Late-cycle periods tend to bring weaker and less predictable returns. We therefore chose a blend that spreads the decision across many methods rather than betting on one forecast. We passed over a higher-returning alternative because it put almost half the money into a single stock category on the strength of one return estimate.

## Largest positions
The three largest holdings are intermediate-term US Treasuries (about 16%), US large-cap stocks (about 12%) and short-term US Treasuries (about 10%). The rest is spread widely across other US and international stocks, corporate and international bonds, and real assets. The portfolio behaves like roughly 15 equally sized holdings.

## Changes since the last review
This is the first recommendation under IPS v0.3. There is no prior recommended allocation from this process to compare against. Compared with the benchmark, the main differences are a smaller US large-cap stock position and wider diversification into short-term Treasuries, international and corporate bonds, and real assets.

## Key risks to monitor
- Stocks and bonds falling together, as in 2022 or an inflation or interest-rate shock. Much of the portfolio relies on government bonds to cushion stock losses.
- Misjudging the economic environment. Our late-cycle assessment carries only 40% confidence, and the blend's tilt depends on it.
- Lagging the benchmark in a strong US large-cap stock rally, because the portfolio holds fewer of those stocks.
- Volatility drifting below the 7% IPS floor if bond markets become very calm. The current margin is about 0.3 percentage points.
- A drawdown deeper than the historical test shows. The test period (1993 onward) was unusually kind to bonds, so the 21% figure may understate stress losses.

## Rebalancing plan
We will rebalance quarterly back to the recommended weights, as the IPS requires. At each quarter-end we will re-check:
- volatility against the 7% to 11% band;
- tracking error against the 6% limit;
- drawdown against the -25% limit;
- expected real return against CPI + 3%.

The blend will be refreshed at each quarterly review when the economic assessment or return assumptions change. If an early-warning threshold is crossed between reviews, the Investment Committee will be informed promptly. Those thresholds are volatility below 7.1%, a loss of 18% from peak, or tracking error above 5%.

## IPS compliance
The recommended portfolio complies with every hard limit of the governing Investment Policy Statement, IPS v0.3, which has been ratified (status: ratified):
- expected real return at least CPI + 3%: met;
- ex-ante volatility of 7.32% within the 7% floor and 11% ceiling;
- historical-test maximum drawdown of -21.2%, no worse than the -25% limit;
- tracking error of 3.89% against the 6% limit;
- long only, with no leverage or derivatives.

The blend needed no repair or reweighting to comply. No IPS escalation rules are triggered in this run. In particular, the 40% regime confidence sits at, not below, the 0.40 flag threshold, and the chosen blend's composite score (0.786) is well above the 0.3 threshold. We nonetheless draw the board's attention to the modest confidence in the economic assessment.

## What would make this recommendation wrong
- The macro agent reclassifies the regime away from late cycle (to recession, stagflation or early recovery), or its regime confidence falls below 0.40. Either would trigger the IPS flag and removes the basis for the regime tilt.
- Ex-ante volatility of the held portfolio falls below 7.1%, within 0.1pp of the 7% hard floor, or rises above 10.5%, nearing the 11% ceiling.
- Realised peak-to-trough drawdown reaches -18%, or a re-run backtest shows a drawdown worse than -23%, within 2pp of the -25% hard limit.
- Ex-ante tracking error to the 60/30/10 benchmark rises above 5.0% (budget 6%).
- The rolling 12-month correlation between US large-cap equities and intermediate Treasuries turns positive above +0.3. That would signal that the duration hedge many ingredients rely on has failed.
- The equity risk premium CMA for US large cap or US value, or the intermediate Treasury CMA, moves by 1.0pp or more at the next CMA update. Alternatively, expected real return falls to within 0.5pp of the CPI+3% floor.
- The post-revision drawdown re-check for cvar_minimization or resampled_efficient_frontier shows either breaching -25%.

## Escalations under the IPS
None triggered.

## Dissenting views
- Regime confidence is only 0.40, exactly at the IPS escalation threshold. A regime-conditional blend leans on that call, so an ensemble that does not depend on the regime label (inverse tracking-error or simple average) is a reasonable alternative. I still chose regime-conditional because its tilt is modest, it remains broad (13.5 effective candidates), and it scores best on every averaged dimension.
- The meta-optimisation has the best ex-ante Sharpe (0.49) and regime score (0.98). A return-maximising view would take it. I declined because it rests entirely on max_sharpe, whose reviewers found its objective mislabelled and its 45% US value position a single unhedged CMA bet.
- Several ingredients carry the stock-bond co-decline risk the CRO flagged: risk_parity, tail_risk_parity, cvar_minimization and black_litterman all hold heavy duration. The inverse_variance reviewer warned that the -20.9% tail-risk-parity drawdown is a best case drawn from a 30-year falling-rate sample. The ensemble inherits this, and its -21.2% backtest drawdown should be read in the same light.
- resampled_efficient_frontier, the second-ranked shortlisted method, carries an unresolved technical error. Its method description and notes contradict each other on whether covariance is re-estimated per draw. Neither it nor cvar_minimization has had its backtest drawdown re-checked after revision. I accept that exposure because no single candidate exceeds about 10% of the ensemble.
- market_cap_weight was bottom-flagged on 14 of 15 ballots. Its 11.73% volatility and -40.9% drawdown breach the IPS. It carries little or no weight in this blend, and I consider that appropriate.
- Some candidate write-ups (black_litterman, max_sharpe, inverse_volatility) refer to an 8% volatility floor. The ratified IPS v0.3 floor is 7%. Those statements are stale and do not affect compliance.

## How this memo was checked
- 102 of 104 figures quoted above trace to the computed evidence the CIO was given; not traced: "acking-error (-19.7%), though 3.8pp inside the -25"; "7% hard floor, or rises above 10.5%, nearing the 1"
- The deterministic rule (best composite score) would also choose `regime_conditional`.

## The allocation
| asset | weight |
|---|---|
| intermediate_treasuries | 16.0% |
| us_large_cap | 11.5% |
| short_treasuries | 9.7% |
| us_value | 9.6% |
| long_treasuries | 8.0% |
| gold | 5.5% |
| ig_corporates | 4.8% |
| hy_corporates | 4.0% |
| us_growth | 4.0% |
| commodities | 3.9% |
| us_small_cap | 3.5% |
| intl_sovereigns | 3.4% |
| intl_corporates | 3.3% |
| reits | 3.2% |
| intl_developed | 2.7% |
| usd_em_debt | 2.6% |
| emerging_markets | 2.3% |
| cash | 1.9% |
