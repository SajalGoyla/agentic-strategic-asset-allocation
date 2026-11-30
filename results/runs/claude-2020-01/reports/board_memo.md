# Board memo — strategic asset allocation

Run `claude-2020-01`, as of 2020-01-31. Recommended by the CIO agent; ensemble
**meta optimization**.

## Recommendation
Adopt the 'meta-optimisation' allocation. It is a blend built mostly (about 81%) on the committee's top-ranked strategy, CVaR minimisation, which is designed to limit losses in bad markets, with a smaller contribution from two other strategies. It was chosen over the single-strategy version because it slightly reduces reliance on long-dated government bonds, tracks the benchmark more closely and scored higher on the committee's six-part assessment. Broader blends of many strategies were considered and set aside: their overall risk fell below the policy's minimum, and fixing that would have changed too much of the portfolio.

## Expected performance against the benchmark
Expected annual return is about 5.3% (nominal), with expected volatility of 8.0%, at the bottom of the policy's 8-12% band. The expected return clears the policy requirement of inflation plus 3%. Relative to the 60% US large-cap / 30% intermediate Treasury / 10% investment-grade corporate benchmark, the expected tracking error is 4.4%. In a typical year, returns could plausibly differ from the benchmark by around 4 percentage points either way. The portfolio should lag in a strong, broad equity rally and hold up better in sharp equity sell-offs, while longer bonds and gold do their job. In a historical simulation with quarterly rebalancing, the worst peak-to-trough loss was about -23%, against the policy limit of -25%, and the risk-adjusted return (Sharpe ratio about 0.8) was solid.

## Macro rationale
The macro team's view is that the economy is in expansion, with moderate confidence (0.50). That supports holding meaningful equity, including value stocks, which tend to do well in expansions. Because confidence is only moderate and starting interest rates are low, the portfolio is built to limit losses in a bad tail rather than to maximise return, using long-dated Treasuries and gold as shock absorbers.

## Largest positions
The three largest holdings are long-dated US Treasuries (about 28%), US large-company stocks (about 25%) and US value stocks (about 18%). Gold is also a significant holding. The rest is spread across other assets, for roughly six effective positions in total. The long-Treasury position is the one to watch most closely: it is the portfolio's main protection against equity declines.

## Changes since the last review
This is the first recommendation under IPS v0.2, now ratified, so no prior approved allocation is being replaced. During this cycle the lead strategy was revised after peer review. Long Treasuries were cut from about 41% to about 30% and US large-cap stocks from about 37% to about 30%, with gold introduced as an additional diversifier. This responds to reviewers' concerns about over-reliance on long bonds. The blend recommended here trims long Treasuries a little further, to about 28%.

## Key risks to monitor
- Stocks and bonds falling together: if inflation or rising interest rates hit both at once, the long-Treasury position would add to losses rather than offset them. This is the single most important risk.
- Low starting bond yields leave long Treasuries little room to gain and meaningful room to lose if rates rise.
- Volatility at the policy floor: expected volatility is exactly 8.0%, so small changes in market conditions could push the portfolio below the policy minimum. It will be re-checked every quarter.
- Drawdown margin: the simulated worst loss of about -23% is close to the -25% limit, and a more severe or different crisis than in the historical data could exceed it.
- Concentration in one strategy's logic: most of the portfolio comes from a single method, so errors in its assumptions are not diluted by other approaches.
- Regime uncertainty: the expansion call has only moderate confidence. A turn toward recession or late-cycle conditions would weaken the case for the equity tilt.

## Rebalancing plan
Rebalance quarterly, as the policy requires. At each rebalance, the allocation is re-estimated on updated assumptions and checked against every hard limit: volatility between 8% and 12%, tracking error at most 6%, real return at least inflation plus 3%, simulated drawdown no worse than -25%, long-only with no leverage. If re-estimated volatility falls below 8%, the blend is re-solved, or the pure CVaR-minimisation allocation (which has more room above the floor) is used. Between scheduled rebalances, an interim review is triggered if any of the following occurs: the portfolio falls 18% from its peak; stocks and long Treasuries move together for a full quarter; 10-year yields rise by 100bp or more within a quarter; or the macro team changes its regime view.

## IPS compliance
The governing policy is IPS v0.2, which is ratified. The recommended allocation complies with every hard limit. Expected volatility is 8.00%, within the 8-12% band and at its floor. Tracking error is 4.39% against a 6% maximum. The simulated maximum drawdown is -22.9% against a -25% limit. The expected real return meets the inflation-plus-3% requirement. The portfolio is long-only, with no leverage or derivatives. The allocation needed no adjustment to comply. No IPS escalation rule is triggered. A compliant candidate exists, so there is no unresolved hard violation. The macro team's regime confidence (0.50) is above the 0.40 flag threshold. The chosen blend's composite score (0.711) is well above the 0.30 threshold. The board should note that volatility sits exactly at the policy floor and will be monitored every quarter.

## What would make this recommendation wrong
- Ex-ante volatility of the allocation, re-estimated at any quarterly rebalance or CMA update, falls below 8.0% or rises above 12.0%. At the floor, any downward drift is a hard IPS breach and the allocation must be re-solved or switched to the single-method ensemble.
- The rolling 12-month correlation between US large-cap equity and long Treasury returns turns positive (above +0.2) for a full quarter, invalidating the hedge assumption behind the CVaR construction.
- Realised peak-to-trough drawdown reaches -18%. This is the early-warning level for review; -25% is the hard limit, and the backtest figure of -22.9% leaves little margin.
- The 10-year Treasury yield rises by 100bp or more within a quarter, or year-on-year CPI exceeds 3.5%. Either signals the inflation or rate-shock regime the reviewers warned about.
- The macro agent's regime call moves away from expansion (to late-cycle, slowdown or recession), or its confidence drops below 0.40, triggering the IPS escalation flag.
- The CMA for long Treasuries, US large-cap or US value equity is revised by 1 percentage point or more, or the expected real return falls below CPI + 3%.
- Ex-ante tracking error to the 60/30/10 benchmark exceeds 5.5%, within 0.5 points of the 6% hard limit.

## Escalations under the IPS
None triggered.

## Dissenting views
- Both CVaR reviewers (risk_parity, volatility_targeting) and the CRO identify long Treasuries as the binding exposure. The tail protection comes from a falling-rate sample, and with long yields near 2% an inflation or rate shock could hit equities and bonds together, turning the hedge into a second source of loss. The meta-optimisation trims long Treasuries only from 30% to 28%, so this risk is largely inherited. I proceed because neither offered ensemble avoids it, gold (a meaningful holding in the core candidate) provides a partial non-duration hedge, and the stock-bond correlation is an explicit invalidation trigger below.
- Breadth view: the paper's CIO preferred inverse tracking-error weighting across many methods in an uncertain regime. That ensemble and every other averaging ensemble were withheld because their repairs would have moved 23-39% of the portfolio. The recommendation is therefore more concentrated in one method's logic than a committee consensus would be. That is a real cost, accepted because those blends are not compliant with the ratified IPS without substantial alteration.
- Single-method alternative: pure cvar_minimization has 0.23 points of headroom above the 8% volatility floor, slightly higher expected return and a slightly shallower backtest drawdown. A reasonable CIO could prefer it for the buffer. I chose the meta-optimisation for its lower tracking error, lower long-Treasury weight and higher composite score, and I address the floor risk through the rebalancing plan.
- The CRO report on cvar_minimization covers its original version (41% long Treasuries, -19.8% drawdown), and the candidate's own drawdown was not re-checked after revision. The ensemble-level backtest of -22.9% is the figure relied on here, leaving about 2 points of room to the -25% limit, less than the original suggested.
- The 19% of the meta-optimisation that is not CVaR comes from other candidates, several of which breached the drawdown limit on their own or drew technical-error findings: resampled_efficient_frontier (fidelity to Michaud's method), volatility_targeting (the volatility target never bound), and max_sharpe's value bet on the CMA spread. These are minority weights inside a portfolio whose combined backtest drawdown complies, but they are a reason not to scale up their share.
- adversarial_diversifier was bottom-flagged on 12 of 15 ballots (-65.6% drawdown, 83% REITs). It is noted for completeness and does not bear materially on this recommendation.

## The allocation
| asset | weight |
|---|---|
| long_treasuries | 27.6% |
| us_large_cap | 24.7% |
| us_value | 17.6% |
| gold | 13.6% |
| intermediate_treasuries | 7.4% |
| reits | 7.2% |
| hy_corporates | 1.5% |
| intl_corporates | 0.2% |
| commodities | 0.2% |
| us_small_cap | 0.1% |
| intl_sovereigns | 0.0% |
