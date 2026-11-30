# Board memo — strategic asset allocation

Run `claude4`, as of 2026-10-01. Recommended by the CIO agent; ensemble
**regime conditional**.

## Recommendation
We recommend adopting the 'regime-conditional' blend of the investment team's candidate portfolios. It combines 13 of the 15 proposed strategies, and no single strategy accounts for more than about 11% of the result. We chose a broad blend over the single best-scoring strategy for two reasons. First, the economic outlook (a growing economy) is uncertain: our macro analyst's confidence is only 35%. Second, spreading the decision across many independently built strategies reduces the chance that one wrong forecast drives the portfolio. The blend needed a small adjustment to meet the minimum risk level the policy requires. About 5% of the portfolio was shifted, toward the two best-reviewed, policy-compliant strategies and away from two strategies that did not meet the policy on their own.

## Expected performance against the benchmark
The benchmark is 60% US large-company stocks, 30% intermediate Treasury bonds and 10% investment-grade corporate bonds. Against it, the recommended portfolio is expected to deliver the following:
- Expected return: about 6.8% a year, which meets the policy's target of inflation plus 3%.
- Volatility (the typical yearly swing in value): about 8%.
- Return per unit of risk: about 0.39 on forward-looking estimates and 0.63 in the historical test.
- Distance from the benchmark (tracking error): about 3.7%. In a typical year, returns may differ from the benchmark's by roughly 3 to 4 percentage points in either direction.

Because the portfolio holds far less US large-company stock than the benchmark, it will likely trail in strong US stock rallies and hold up better when US stocks fall sharply. In the 1993-2026 historical test, its worst peak-to-trough decline was about 23%, inside the policy limit of 25%.

## Macro rationale
Our macro analyst judges the economy to be in an expansion, but with low confidence (35%). In an expansion we want enough exposure to growth assets (stocks, credit and real estate) to earn the required return. Low confidence argues against betting heavily on that view. The recommended blend therefore holds a broad mix of growth assets balanced by government bonds and smaller real-asset holdings such as gold and commodities. It does not concentrate in the asset classes any single forecast favours. Its tilt toward the expansion view is mild by design.

## Largest positions
The largest holdings are:
- Intermediate-term US Treasury bonds: about 14%.
- US large-company stocks: about 13%.
- Long-term US Treasury bonds: about 10%.

The rest is spread widely across roughly 15 effective asset classes. These include US value and small-company stocks, international and emerging-market stocks, corporate and international bonds, real estate, gold and commodities. The most notable difference from the benchmark is a much smaller holding in US large-company stocks (about 13% against 60%), offset by a wider spread of other stock, bond and real-asset exposures.

## Changes since the last review
No prior recommended allocation was supplied to this review, so this is presented as the initial recommendation under the ratified Investment Policy Statement (version 0.2). Within this review cycle, the five strategies shortlisted by the team's vote revised their proposals after peer review, and the revised versions are the ones blended here. The blend was then adjusted to meet the 8% minimum volatility: weight moved toward the top-ranked resampled-frontier and inverse-volatility strategies and away from the maximum-entropy and hierarchical-risk-parity strategies, which did not comply with the policy on their own. When future reviews compare against this allocation, they will report changes position by position.

## Key risks to monitor
- Stocks and bonds falling together: if inflation or rising interest rates make stocks and bonds fall at the same time, as in 2022, the bond holdings would stop cushioning stock losses. This is the risk most often flagged by our risk officer.
- A drawdown close to the policy limit: the historical worst loss of about 23% is within 2 points of the 25% limit, and the future could be worse than the one historical path we tested.
- A risk level at the policy floor: the portfolio sits exactly at the 8% minimum volatility, so normal market changes could push it below the floor and require an adjustment.
- Uncertain outlook: the economic call has low confidence (35%). If the economy slows or contracts, the return estimates behind this portfolio may be too optimistic.
- Forecast error: every strategy shares the same capital market return estimates, so a systematic error in those estimates would affect all of them at once, despite the diversification across methods.
- Lagging a strong US stock market: with far less US large-company stock than the benchmark, the portfolio will trail in a sustained US stock rally.

## Rebalancing plan
The portfolio will be rebalanced quarterly back to its target weights. At each quarterly review the team will:
- Confirm that volatility remains within the 8% to 12% band, and re-adjust if it has slipped below the floor.
- Re-run the historical drawdown test against the 25% limit.
- Confirm tracking error remains below 6% (with internal review at 5%).
- Check whether the economic outlook or return estimates have changed materially.

If the economic regime is reclassified, or confidence stays below 40% for a second quarter, the team will reconsider the blending method, with an inverse tracking-error blend as the leading alternative. If realised losses reach 20%, the risk officer will review the portfolio before any further trades.

## IPS compliance
The governing Investment Policy Statement is version 0.2, and its status is ratified. The recommended portfolio complies with every hard limit:
- Expected real return: at or above inflation plus 3%.
- Ex-ante volatility: 8.00%, within the 8% floor and 12% ceiling.
- Historical-test maximum drawdown: about -23.3%, within the -25% limit.
- Tracking error: about 3.7%, within the 6% limit.
- Long-only, with no leverage and no derivatives.

Compliance was achieved after a small adjustment of the blend, which moved about 5% of the portfolio. Before the adjustment the blend's volatility was 7.53%, below the floor.

One escalation rule is triggered and is flagged here, as the policy requires: the macro analyst's regime confidence is 0.35, below the 0.40 threshold. Our return estimates inherit that uncertainty. No other escalation rule is triggered. Compliant candidate portfolios exist, so no unresolved hard violation requires escalation to the committee. The chosen blend's composite score (0.785) is well above the 0.30 threshold.

## What would make this recommendation wrong
- The macro agent reclassifies the regime away from expansion (to slowdown, contraction or stagflation). Alternatively, regime confidence stays below 0.4 for two consecutive quarterly reviews. In either case, re-run the CIO choice, favouring inverse tracking-error weighting.
- At any quarterly rebalance, ex-ante volatility of the target weights falls below the 8% IPS floor. It currently sits exactly at 8.00%, so modest covariance drift can push it below. The allocation must then be re-repaired or replaced.
- Realised peak-to-trough loss on the portfolio reaches -20%, leaving 5 points of headroom to the -25% hard limit. Alternatively, a refreshed backtest shows a drawdown worse than -24%. Either should trigger a CRO review before any further rebalancing.
- The rolling 12-month correlation between US large cap and intermediate Treasuries turns positive and exceeds +0.3, so the bond sleeves stop hedging equity and credit.
- Any CMA for a top-ten holding or a major ensemble ingredient's driver moves by more than 1 percentage point in expected return at the next CMA refresh. This applies especially to us_value, long Treasuries, intermediate Treasuries and US large cap.
- Ex-ante tracking error to the 60/30/10 benchmark rises above 5%, against 3.74% now and a 6% hard limit.

## Escalations under the IPS
- regime_confidence_below: the macro agent's regime confidence is 0.35, below 0.4; action: flag_in_board_memo. Macro agent's regime confidence is low; downstream CMAs inherit that uncertainty.

## Dissenting views
- Inverse tracking-error weighting is the choice §4.4's CIO made in an uncertain late-cycle regime, and with confidence at 0.35 it arguably fits better than conditioning on a regime we are unsure of. I did not choose it for three reasons. It scores lower (0.775) and has somewhat higher tracking error (4.05%). Its repair moved more of the ensemble (16.6% against 10.4%) and slightly more of the portfolio (5.2% against 4.9%). The regime-conditional weights are diffuse enough that the regime bet is mild.
- The meta-optimisation offers the best Sharpe (0.43 ex-ante, 0.68 backtest) with no repair at all. I rejected it because 45% rests on max_sharpe, which breached the drawdown limit standalone and received zero vote points. Reviewers judged it a single-CMA-gap bet. The averaging ensembles keep about 12 effective candidates against its 3.3.
- The vote winner, resampled_efficient_frontier, could be adopted alone with no repair. Its reviewers (cvar_minimization and inverse_variance) argued that it inherits any systematic bias in the judged CMAs. Its -24.5% drawdown leaves about 0.5 points of headroom, against 1.7 for the recommended ensemble. Its weight in the ensemble was nonetheless raised by the repair.
- market_cap_weight was bottom-flagged on 14 of 15 ballots and breached the drawdown limit at -40.6%. It may still carry a small share of this broad blend. Its weight is far below the 11% top share, and the ensemble's own drawdown complies, so I accept the residual exposure.
- The CRO reports for cvar_minimization, risk_parity, tail_risk_parity and inverse_volatility all flag a common vulnerability: a positive stock-bond correlation, as in 2022, would remove the Treasury hedge. Averaging these candidates does not diversify away that shared factor risk. It is the main risk to monitor, not a reason to choose differently among the ensembles offered.

## The allocation
| asset | weight |
|---|---|
| intermediate_treasuries | 13.7% |
| us_large_cap | 12.9% |
| long_treasuries | 10.4% |
| us_value | 10.2% |
| gold | 6.5% |
| ig_corporates | 5.3% |
| short_treasuries | 4.6% |
| hy_corporates | 4.2% |
| us_growth | 4.1% |
| us_small_cap | 4.0% |
| commodities | 3.9% |
| intl_sovereigns | 3.9% |
| intl_corporates | 3.7% |
| reits | 3.7% |
| usd_em_debt | 2.9% |
| intl_developed | 2.9% |
| emerging_markets | 2.6% |
| cash | 0.6% |
