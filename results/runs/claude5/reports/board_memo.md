# Board memo — strategic asset allocation

Run `claude5`, as of 2026-12-03. Recommended by the CIO agent; ensemble
**regime conditional**.

## Recommendation
Adopt the regime-conditional blend of the 15 candidate portfolios as the fund's allocation for the coming quarter. It combines the strategies proposed by our analyst agents and gives more weight to those suited to the current late-cycle economic environment. Weight is spread across 13 strategies, and no single strategy accounts for more than 16% of the decision.

## Expected performance against the benchmark
Our forecasts imply an expected nominal return of about 6.8% a year, with volatility of 8.0% (the bottom of our permitted 8-12% range). The expected risk-adjusted return (Sharpe ratio) is 0.39. Tracking error against the 60% US stocks / 30% Treasuries / 10% corporate bonds benchmark is expected at 3.7%. In a typical year, results should therefore land within roughly 4 percentage points of the benchmark, above or below. Applied to market history since 1993 with quarterly rebalancing, the blend delivered a Sharpe ratio of 0.62. Its worst peak-to-trough fall was -23.3%, inside the -25% limit the policy allows. It holds a larger share in bonds, gold and other diversifiers than the benchmark. It should lag in strong equity rallies and hold up better when equities fall but bonds rally.

## Macro rationale
Our economic analysis places us late in the business cycle, though with only moderate confidence (0.50). Late-cycle periods tend to bring uncertain returns, stretched valuations and a rising risk of turning points. In that setting we prefer a portfolio that spreads its bets across many investment approaches over one that depends on a single strategy or forecast. A blend with somewhat higher forecast return was available. It depended mostly on one strategy and on long-dated government bonds, which are vulnerable if inflation returns.

## Largest positions
The largest holdings are intermediate-term US Treasuries (about 17%), US large-company stocks (about 16%) and long-term US Treasuries (about 8%). The rest is spread across about 14 effective asset classes, including corporate and international bonds, other equity styles, gold and real assets. By strategy, the largest contributors are CVaR minimisation (about 16%, the top-voted strategy, which focuses on limiting severe losses) and inverse volatility (the second-voted).

## Changes since the last review
This is the first recommendation made under IPS v0.2 as ratified, and no previous recommended allocation is on file in this run to compare against. In this cycle, the five shortlisted strategies revised their proposals after peer review. The blend uses those revised versions. To bring overall risk up to the policy's 8% volatility minimum without borrowing, about 16% of the blend's weighting was shifted. It moved toward the two most highly voted strategies and away from two that broke policy limits on their own. In total about 10% of the portfolio's holdings moved as a result.

## Key risks to monitor
- Stocks and bonds falling together. The portfolio relies on Treasuries to cushion equity losses. In an inflation or interest-rate shock, as in 2022, both can fall at once.
- Thin margins to policy limits. Volatility sits exactly at the 8% minimum, and the historical worst fall (-23.3%) is less than 2 points inside the -25% limit.
- Uncertainty about the economic regime. The late-cycle call has only moderate confidence, and the blend tilts toward strategies suited to it.
- Forecast risk. If expected returns for Treasuries or US equities are revised down, the expected return could approach the CPI+3% real-return requirement.
- Some ingredients are not fully re-checked. Three revised strategies have not had their historical drawdowns re-tested, and two still sit slightly below the volatility minimum on their own. The blend as a whole passes.

## Rebalancing plan
Rebalance quarterly, back to the recommended weights. At each quarter-end, re-run the strategies and the IPS checks on refreshed forecasts and risk estimates. If volatility has fallen below 8%, tracking error has risen above 5%, or the economic regime has been reclassified, the allocation will be re-selected, not simply restored. Between rebalances, a drawdown beyond -20% triggers an interim review.

## IPS compliance
The recommended allocation complies with every hard limit of the Investment Policy Statement, version 0.2. That version has been ratified, so it is in force and no longer a draft awaiting faculty sign-off. The checks are as follows. Expected real return meets the CPI+3% minimum. Ex-ante volatility of 8.00% is within the 8%-12% band, at its floor. The backtest maximum drawdown of -23.3% is within the -25% limit. Tracking error of 3.74% is within the 6% limit. The portfolio is long only, with no leverage and no derivatives. To reach the volatility floor, the blend was adjusted by reweighting among the candidate strategies; no new exposures were introduced. No IPS escalation rule is triggered in this run. At least one candidate cleared every hard rule after revisions. Regime confidence of 0.50 is above the 0.40 flag threshold. The chosen blend's composite score of 0.761 is above the 0.30 threshold.

## What would make this recommendation wrong
- The macro agent reclassifies the regime away from late cycle (for example to recession or expansion), or its regime confidence falls below 0.40. The regime-conditional weighting would then rest on a stale or unreliable call, and the ensemble should be re-run.
- Ex-ante volatility at any quarterly rebalance falls below 8.00%. The portfolio sits exactly on the floor, so any calming of the covariance estimate requires a re-repair or a different ensemble.
- The realised drawdown from the rebalance-date peak exceeds -20%. That would leave less than 5 points to the -25% hard limit, and the recommendation should be reviewed before the next quarter.
- The rolling 12-month correlation between US large-cap equities and intermediate Treasuries turns persistently positive (above +0.3 for two consecutive quarter-ends). That removes the main tail offset identified by the CRO for the largest ingredient.
- The judged CMA for intermediate or long Treasuries falls by 1 percentage point or more, or the US large-cap CMA falls by 1.5 points or more, at the next CMA refresh. Either would push the expected real return toward the CPI+3% floor.
- Ex-ante tracking error to the 60/30/10 benchmark rises above 5% (the limit is 6%) at a rebalance.
- A drawdown re-check of the revised risk_parity, tail_risk_parity or black_litterman portfolios shows a breach of -25%. The ensemble's ingredients would then include unvetted hard-limit breaches.

## Escalations under the IPS
None triggered.

## Dissenting views
- Meta-optimisation has the best ex-ante Sharpe (0.41) and needed no repair. I set it aside because it rests 52% on maximum_diversification, a candidate that ranked 9th in the vote, breaches the volatility and tracking-error limits on its own, and is concentrated in long Treasuries. That is the exposure most vulnerable to an inflation or term-premium shock in late cycle.
- cvar_minimization alone was the clear vote winner (67 points) and has the best backtest (Sharpe 0.72, drawdown -19.6%). I set it aside because it holds 2.7 effective assets. Both peer reviewers found its return target to be a trailing historical mean about 1.7 points above the judged CMA. The CRO flags that a positive stock-bond correlation would leave it close to a single equity-duration bet. It is nonetheless the largest contributor to the chosen ensemble.
- The repair can be read as overriding the averaging: 15.6% of the ensemble weight was moved to reach the 8% volatility floor. I accept it because the weight moved toward the two top-voted, fully compliant candidates and away from two that breach hard limits. The board should still know that the recommended blend is the ensemble as adjusted, not as first computed.
- market_cap_weight was bottom-flagged on 14 of 15 ballots, with a -40.9% backtest drawdown and a 1.23 benchmark beta. It remains a minor ingredient. The ensemble-level backtest drawdown of -23.3% complies, but this ingredient adds US equity beta.
- Peer reviewers found technical errors in black_litterman, tail_risk_parity and inverse_volatility. These concern narrative and labelling, not the reported weights, so I do not treat them as disqualifying. pc_researcher's errors are substantive, and its weight was reduced by the repair.
- Ingredient caveat: the revised risk_parity and tail_risk_parity still breach the volatility floor ex-ante, and three shortlisted revisions have not had their drawdowns re-checked. I rely on the ensemble-level backtest, not on those individual checks.

## How this memo was checked
- 95 of 96 figures quoted above trace to the computed evidence the CIO was given; not traced: "the US large-cap CMA falls by 1.5 points or more,"
- The deterministic rule (best composite score) would also choose `regime_conditional`.

## The allocation
| asset | weight |
|---|---|
| intermediate_treasuries | 17.2% |
| us_large_cap | 16.1% |
| long_treasuries | 7.9% |
| gold | 7.0% |
| us_value | 5.3% |
| ig_corporates | 5.0% |
| commodities | 4.4% |
| us_growth | 4.2% |
| us_small_cap | 4.1% |
| reits | 4.1% |
| hy_corporates | 4.1% |
| intl_sovereigns | 3.9% |
| intl_corporates | 3.7% |
| emerging_markets | 3.1% |
| short_treasuries | 3.0% |
| intl_developed | 3.0% |
| usd_em_debt | 2.8% |
| cash | 1.0% |
