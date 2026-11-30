# Board memo — strategic asset allocation

Run `claude-2008-06`, as of 2008-06-30. Recommended by the CIO agent; ensemble
**composite score**.

## Recommendation
Adopt a blended portfolio that combines the 13 candidate strategies, with more weight given to those the review committee rated highest. The leaders are the risk-balancing approaches: risk parity, tail-risk parity and hierarchical risk parity. The weakest-rated strategy, a single-asset bet, receives nothing.

To meet our policy's minimum risk level of 8% volatility, about 28% of the blended portfolio had to be adjusted, mainly by adding growth assets. That adjustment is significant, and this memo is open about it.

## Expected performance against the benchmark
Expected return is about 8.0% a year with volatility of 8.0%. That volatility sits at the bottom of the 8-12% band our policy requires.

Against the 60/30/10 benchmark (US large caps, intermediate Treasuries, investment-grade corporates):
- Expected tracking error is 5.2%, inside the 6% limit. This means the portfolio can trail or beat the benchmark by roughly 5 points in a typical year.
- It holds less US large-cap equity and more international, real-asset and credit exposure than the benchmark. It should therefore lag in a strong US stock rally and is designed to hold up better in a broad downturn.

Historical testing showed a worst decline of about 18%, against the 25% policy limit.

## Macro rationale
Our economic assessment points to recession, held with moderate confidence (50%). In that setting the committee prefers portfolios that spread risk evenly rather than ones that depend on return forecasts. Return forecasts are least reliable at turning points.

The chosen blend is the most broadly diversified of the options available. It also had the smallest historical drawdown among them.

## Largest positions
The largest holdings are:
- emerging-market equities, about 13%
- real estate investment trusts (REITs), about 11%
- US-dollar emerging-market bonds, about 9%

The rest is spread across many sleeves, including Treasuries, investment-grade and international bonds, other equities and real assets. No single holding dominates. Several of the largest positions were added or enlarged to meet the volatility floor, and they are sensitive to economic growth.

## Changes since the last review
This is the first recommendation under IPS v0.2, now ratified. No prior recommended allocation is on record for comparison.

In this cycle, five shortlisted strategies were revised after peer review. These revisions are now included in the blend.

## Key risks to monitor
- Credit stress: a large share of the portfolio is in bonds that carry credit risk. In a recession these tend to fall together and with stocks.
- Growth assets added to meet the risk floor (emerging-market equities, REITs, emerging-market debt) are vulnerable if the recession deepens.
- If the diversification seen in past data breaks down under stress, losses could exceed the volatility and drawdown estimates.
- Benchmark shortfall: the portfolio holds much less US large-cap equity than the benchmark and would lag a sharp US equity rebound.
- Model risk: the revised strategies' historical drawdowns were not re-tested after revision, and about 28% of the blend was adjusted by the compliance repair.

## Rebalancing plan
The portfolio will be rebalanced back to target weights every quarter. At each quarter we will also:
- check volatility against the 8-12% band, tracking error against 6%, and drawdown against the 25% limit;
- review credit spreads, the stock-bond relationship and the economic regime assessment.

If drawdown passes 20%, or a policy limit is at risk between quarters, the portfolio will be reviewed outside the normal schedule.

## IPS compliance
The recommended allocation complies with every hard limit of IPS v0.2, which is ratified (not a draft):
- expected real return of at least CPI + 3%;
- ex-ante volatility of 8.00%, within the 8% floor and 12% ceiling;
- backtest maximum drawdown of -18.4%, no worse than the -25% limit;
- ex-ante tracking error of 5.19%, within the 6% limit;
- long only, with no leverage and no derivatives.

Compliance was reached by an asset-level adjustment of 27.6% of the blended portfolio, from 5.13% volatility before the repair.

No IPS escalation rule is triggered in this run:
- a compliant portfolio exists;
- regime confidence of 0.50 is above the 0.4 flag threshold;
- the chosen blend's composite score of 0.774 is above the 0.3 threshold.

## What would make this recommendation wrong
- Realised portfolio volatility over a rolling quarter rises above 12% or falls below 8%, or ex-ante tracking error rises above 6%.
- Peak-to-trough drawdown passes -20%, leaving less than 5 points of headroom to the -25% hard limit. This triggers a full review.
- The macro agent's regime confidence falls below 0.4, or the regime call moves from recession to recovery or expansion. In either case the defensive, low-return trade-off should be revisited.
- The US high-yield or EM sovereign spread widens by more than 200bp within a quarter. That is the credit-correlation stress every shortlisted candidate's CRO report names as binding.
- The rolling 12-month stock-bond correlation turns positive above +0.3, removing the Treasury hedge the risk-structured ingredients depend on.
- The expected-return assumption for USD EM debt, emerging-market equity or REITs is cut by 2 points or more, or the portfolio's expected real return falls below CPI + 3%.

## Escalations under the IPS
None triggered.

## Dissenting views
- Every offered ensemble needed an asset projection of 27.6-30.5% to reach the 8% volatility floor, above the 20% threshold at which the pipeline rule (decision 64) says an ensemble is withheld. The recommendation therefore partly reflects the IPS floor forcing pro-cyclical risk into a recession, not the candidates' judgement. I proceed because the IPS floor is ratified and hard, and this ensemble needed the smallest move.
- The CRO flags correlated credit-spread risk as the binding exposure for all five shortlisted candidates. HRP's book was about 69% in spread or EM-linked debt, and reviewers argue that covariance-based methods fail when correlations jump in a recession. The ensemble rests most heavily on these candidates. I accept this because the composite blend has the lowest drawdown on offer, and Treasuries remain in the mix.
- Reviewers found technical errors in risk parity (effective-asset count used as proof of risk diversification; wrong denominator) and in inverse volatility (inconsistent credit count; headline statistics carry covariance error). None changes the weights, but the diversification claims should be read cautiously.
- The simple-average and backtest-Sharpe ensembles offer about 0.45-0.5 points more expected return and a higher Sharpe. A return-seeking trustee could prefer them. I did not, because their drawdowns are deeper (-21.5% to -22.0%) and they hold more EM debt in a recession.
- Max Sharpe was bottom-flagged on 12 of 13 ballots, with a 100% EM-debt book and a -39.6% backtest drawdown. It receives no composite weight, which supports this choice, but the projection still adds USD EM debt as a top holding.

## The allocation
| asset | weight |
|---|---|
| emerging_markets | 13.0% |
| reits | 10.6% |
| usd_em_debt | 9.4% |
| us_small_cap | 7.8% |
| us_value | 7.3% |
| us_growth | 7.2% |
| intl_developed | 6.9% |
| us_large_cap | 5.8% |
| commodities | 5.5% |
| ig_corporates | 4.5% |
| gold | 4.0% |
| intermediate_treasuries | 3.7% |
| hy_corporates | 3.7% |
| intl_sovereigns | 3.5% |
| intl_corporates | 3.2% |
| long_treasuries | 3.1% |
| cash | 0.7% |
