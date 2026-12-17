# Board memo — strategic asset allocation

Run `december-2026`, as of 2026-12-31. Recommended by the CIO agent; ensemble
**composite score**.

## Recommendation
Adopt the composite-score ensemble. This blends the 15 candidate portfolios our method agents produced, giving more weight to the methods our peer reviewers and quantitative scores rated best. CVaR minimisation, risk parity and inverse volatility lead. No single method dominates: about 12 contribute meaningfully and the largest accounts for about 17%. A small adjustment (about 3% of the portfolio) was needed to lift volatility to the policy floor of 8%. That shifted weight away from two low-rated methods toward two highly rated ones.

## Expected performance against the benchmark
Expected annual return is about 6.8% with volatility of 8.0%, a Sharpe ratio of about 0.39. Expected tracking error against the 60% US large cap / 30% intermediate Treasury / 10% investment-grade corporate benchmark is about 3.8% a year, well inside the 6% policy limit.

The portfolio holds considerably less US large-cap equity than the benchmark and is spread across more asset classes, including Treasuries of various maturities, value equities and real assets. We therefore expect it to lag the benchmark in strong equity rallies and to hold up better in broad equity sell-offs.

In a quarterly-rebalanced historical test, the blend had a Sharpe ratio of about 0.61 and a worst peak-to-trough loss of about 23.3%, against the policy limit of 25%.

## Macro rationale
Our macro agent judges the economy to be late cycle: growth is mature, and future returns are less certain than usual. Its confidence in that call is modest (0.40). Given that uncertainty, we chose a broad blend of methods rather than any single optimiser's best guess. The blend still tilts toward methods built to limit losses in bad markets, which suits a late-cycle environment.

## Largest positions
The largest holdings are intermediate-term US Treasuries (about 17%), US large-cap equities (about 13%) and US value equities (about 8%). The rest is spread across long Treasuries, corporate and international bonds, other equity sleeves and real assets such as gold. The portfolio is equivalent to holding roughly 15 equally sized positions.

## Changes since the last review
No prior recommended allocation was supplied to this review, so this is the first recommendation under IPS v0.2. Relative to the 60/30/10 benchmark, the main differences are:
- substantially less US large-cap equity
- more spread across bond types
- the addition of value equities and real assets

From the next quarter, changes will be reported against this allocation.

## Key risks to monitor
- Stocks and bonds falling together. Much of the portfolio's diversification depends on bonds rising when stocks fall. An inflation or interest-rate shock, as in 2022, could make both lose money at once.
- Little room on the loss limit. The historical worst loss of about 23.3% sits only about 1.7 points inside the 25% policy limit.
- Volatility at the policy floor. The portfolio sits exactly at the 8% minimum volatility, so modest changes in market behaviour could take it out of the band and require adjustment.
- Uncertain economic outlook. The late-cycle view is held with only 0.40 confidence, and a change in regime could favour a different mix.
- Bond and credit concentration. Several of the leading methods hold around 60% in bonds that share sensitivity to interest rates and credit spreads, so the blend's apparent breadth overstates its true diversification.

## Rebalancing plan
Each quarter, as the IPS requires:
1. Refresh the capital market assumptions and recompute the ensemble.
2. Re-check every IPS limit: return objective, the 8-12% volatility band, the 25% drawdown limit, the 6% tracking-error limit, and long-only with no leverage.
3. Trade back to target weights.

If volatility falls below the floor again, the same minimal shift toward the highest-rated methods will be applied and disclosed. If that shift would move more than 10% of the portfolio, or any limit cannot be met, the matter comes back to the board. Each quarterly report will also check the invalidation conditions: the stock-bond correlation, drawdown, the regime call and changes in the market assumptions.

## IPS compliance
The recommended portfolio complies with every hard limit of IPS v0.2:
- expected real return of at least CPI + 3%
- ex-ante volatility of 8.00%, within the 8% floor and 12% ceiling
- historical maximum drawdown of -23.3%, inside the -25% limit
- tracking error of 3.82%, inside the 6% limit
- long-only, with no leverage or derivatives

Compliance required a disclosed adjustment. Before it, the blend's volatility of 7.69% was below the floor, so about 3.2% of the portfolio was shifted toward higher-rated methods.

The governing IPS (config/ips.yaml, v0.2) is ratified; it is not a draft or awaiting faculty sign-off.

No IPS escalation rule was triggered in this run:
- At least one candidate clears every hard limit.
- The chosen ensemble's composite score (0.753) is well above the 0.3 threshold.
- The macro agent's regime confidence of 0.40 sits exactly at the 0.4 threshold but not below it, so the low-confidence flag did not fire. The board should still treat the regime call as uncertain.

## What would make this recommendation wrong
- Re-estimated ex-ante volatility at a quarterly rebalance falls below the 8.0% IPS floor, or rises above 12%. The portfolio sits exactly at 8.00% today, so this must be checked every quarter.
- Realised peak-to-trough drawdown exceeds -20%, or a re-run backtest shows a drawdown worse than -24%, inside 1 point of the -25% hard limit (current backtest: -23.3%).
- The rolling 12-month correlation between US large cap and intermediate Treasuries turns positive above +0.3, or both fall more than 5% in the same quarter. This indicates a joint rates-and-inflation shock against the duration and credit cluster the blend inherits.
- The macro agent moves the regime away from late cycle (to recession or stagflation), or its regime confidence falls below the 0.40 escalation threshold.
- Ex-ante tracking error to the 60/30/10 benchmark rises above 5% (current 3.82%; limit 6%).
- The expected return falls by more than 0.5 percentage points from 6.80% at the next CMA refresh, or the expected real return comes within 0.25pp of the CPI + 3% objective.
- The IPS repair needed at the next rebalance moves more than 10% of the portfolio (3.2% today). That would mean the blend no longer sits naturally inside the IPS.

## Escalations under the IPS
None triggered.

## Dissenting views
- Meta-optimisation has the best Sharpe and needed no repair. I set it aside because 48% of it rests on maximum diversification. That candidate breaches the volatility floor and the tracking-error limit on its own, ranked 9th in the vote, and its reviewers flagged that it depends on a single stock-bond correlation regime and on hidden return assumptions. An effective 2.8 candidates is too narrow a base when regime confidence is only 0.40.
- The single CVaR-minimisation method won the vote decisively (69 points) and has the best backtest Sharpe (0.69). Reviewers noted that its 95% CVaR rests on roughly 20 tail observations with no robustness check. They also noted that its gold and Treasury hedge assumes the falling-rate sample continues. Its revised backtest drawdown was not re-checked. I hold it as the largest single ingredient, about 17%, rather than as the whole portfolio.
- The regime-conditional ensemble has the highest composite score (0.760) and the lowest tracking error among the blends (3.76%). I did not choose it because it leans on a regime call held with only 0.40 confidence, and its IPS repair moved nearly three times as much of the portfolio (9.2% against 3.2%).
- Several reviewers raised a common critique of risk parity, inverse volatility and tail-risk parity, the 2nd, 3rd and 5th ranked methods. About 61-62% of each sits in duration and credit sleeves that share one factor, so their diversification counts overstate risk diversification. The blend inherits this. It is the main reason the stock-bond correlation appears among the invalidation conditions.
- Reviewers found the same technical error in tail-risk parity's case: it stated 57% in bonds when its weights sum to 62.4%. Its revised portfolio also breaches the volatility floor on its own, at 7.84%. Its weight in the blend is modest, and the ensemble as a whole complies.
- Market-cap weight was bottom-flagged on 14 of 15 ballots, with a -40.9% backtest drawdown. Its very low composite score (0.106) gives it little weight in this ensemble, consistent with the dissent.
- Black-Litterman's reviewers noted it is pinned to the 8% volatility floor with zero margin. The whole ensemble shares that feature after repair, so small covariance or CMA shifts could push it below the floor.

## How this memo was checked
- 121 of 121 figures quoted above trace to the computed evidence the CIO was given.
- The deterministic rule would choose `regime_conditional`; the CIO departed from it for the reasons given in the recommendation.

## The allocation
| asset | weight |
|---|---|
| intermediate_treasuries | 17.2% |
| us_large_cap | 12.8% |
| us_value | 8.2% |
| long_treasuries | 7.6% |
| gold | 6.2% |
| ig_corporates | 5.5% |
| intl_sovereigns | 4.5% |
| intl_corporates | 4.4% |
| commodities | 4.1% |
| us_growth | 4.1% |
| reits | 4.0% |
| us_small_cap | 3.9% |
| usd_em_debt | 3.5% |
| hy_corporates | 3.4% |
| short_treasuries | 3.3% |
| intl_developed | 3.3% |
| emerging_markets | 3.3% |
| cash | 0.6% |
