# Covariance as of 2026-12-31

Chosen estimator: **ledoit_wolf**, 402 months (1993-06-30 to 2026-11-30), shrinkage 0.05.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 402 | 0.33 | 9,979 | yes |
| ledoit_wolf | 402 | 0.33 | 7,949 | yes |
| exponential | 402 | 0.42 | 10,948 | yes |
| recent_volatility | 402 | 0.33 | 90,696 | yes |
| regime_conditional | 163 | 0.40 | 6,595 | yes |
| regime_blend | 383 | 0.34 | 10,850 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.8 | 14.7 | 14.8 | 12.5 | 14.0 | 18.6 |
| us_small_cap | 19.5 | 19.4 | 20.0 | 16.2 | 19.1 | 23.8 |
| us_value | 14.8 | 14.8 | 14.9 | 11.4 | 13.8 | 18.6 |
| us_growth | 17.0 | 16.9 | 17.6 | 18.6 | 16.9 | 21.5 |
| intl_developed | 16.0 | 16.0 | 15.2 | 11.7 | 14.6 | 19.8 |
| emerging_markets | 22.2 | 22.1 | 18.8 | 20.7 | 19.7 | 26.0 |
| short_treasuries | 1.7 | 1.7 | 1.6 | 1.5 | 1.8 | 1.9 |
| intermediate_treasuries | 6.5 | 6.5 | 6.7 | 6.3 | 6.7 | 7.2 |
| long_treasuries | 12.4 | 12.4 | 13.6 | 12.0 | 13.1 | 14.2 |
| ig_corporates | 7.1 | 7.1 | 8.0 | 6.3 | 7.5 | 9.4 |
| hy_corporates | 8.4 | 8.4 | 7.7 | 4.2 | 6.9 | 12.9 |
| intl_sovereigns | 8.4 | 8.4 | 8.9 | 7.1 | 9.0 | 9.6 |
| intl_corporates | 9.2 | 9.2 | 10.0 | 7.6 | 9.8 | 10.5 |
| usd_em_debt | 14.0 | 14.0 | 10.2 | 6.9 | 10.4 | 16.2 |
| reits | 19.0 | 19.0 | 18.4 | 14.6 | 16.2 | 26.5 |
| gold | 17.9 | 17.9 | 17.6 | 25.1 | 16.3 | 18.1 |
| commodities | 19.2 | 19.2 | 18.7 | 26.3 | 17.9 | 23.1 |
| cash | 0.6 | 0.6 | 0.6 | 0.2 | 0.6 | 0.6 |

Ledoit-Wolf shrinks correlations toward their average while keeping each asset's own variance; exponential weighting reacts faster to a change in volatility regime; regime-conditional pools only the months the macro agent labelled with the current regime. See `src/saa/skills/covariance/SKILL.md`.

## Out-of-sample record (decision 63)

Fitted at each year-end on data to that date only. *Realised / forecast* is the median ratio for the IPS benchmark's volatility over the next 12 months (1.0 is unbiased; below 1 the estimator forecast too much risk). *Error* is the mean |log(realised / forecast)| over the benchmark and equal weight. *Stock-bond error* is the mean absolute error of the US large cap / intermediate Treasuries correlation over the next 36 months.

| Estimator | Years | Realised / forecast | Error | Stock-bond error |
|---|---|---|---|---|
| ledoit_wolf | 26 | 0.83 | 0.380 | 0.36 |
| exponential | 26 | 0.83 | 0.385 | 0.30 |
| regime_conditional | 22 | 0.90 | 0.365 | 0.39 |
| recent_volatility | 26 | 0.82 | 0.346 | 0.36 |
| regime_blend | 26 | 0.86 | 0.356 | 0.40 |

## Choice

**ledoit_wolf**. The out-of-sample record does not pick a clear winner, so I fall back on stability. Errors run from 0.346 (recent_volatility) to 0.385 (exponential), with ledoit_wolf at 0.380, regime_conditional at 0.365 and regime_blend at 0.356. Only recent_volatility is meaningfully better, by about 0.03-0.04, and it is the worst-conditioned matrix (condition number 90,696 against 7,949) and rests on a 6-month half-life that currently gives a benchmark vol of 8.00% and a risk parity vol of 6.36%. That is well below the 8% floor and would force a large CIO repair, which risks disqualifying the ensemble (decision 64). Its realised/forecast ratio of 0.82 is no better than Ledoit-Wolf's 0.83, so it does not forecast risk any more accurately in level terms. Regime confidence is only 0.40, so conditioning on late_cycle (regime_conditional, 163 months, 0.90 ratio but a stock-bond error of 0.39) treats a weak label as certain. The regime blend (error 0.356) gives a benchmark vol of 11.72% and risk parity vol of 9.28%, which comes from stacking recession stress on a 32% probability. Its edge over Ledoit-Wolf is small and its stock-bond error is the worst at 0.40. Exponential does show a stock-bond correlation of +0.13 against -0.04 for Ledoit-Wolf, and the estimators do disagree, but its stock-bond error (0.30) is only modestly better and its overall error is the highest, so I do not take it as decisive. Ledoit-Wolf gives a benchmark vol of 9.36% and a risk parity vol of 7.56%, which is the most stable, best-documented middle ground. It leaves the risk-based portfolios slightly below the 8% floor, so the CIO repair is modest. I did not choose it to make the IPS easier to meet. Compared with the blend or exponential it tilts risk-based weights slightly less toward bonds.

*What would change it:* Exponential would become the better choice if the stock-bond correlation stays positive and the estimators' disagreement widens, or if its stock-bond error advantage grows into a lower overall error. Regime_conditional would be preferred if the macro agent's confidence in late_cycle rose well above 0.40 and the matrix kept stable volatility levels. Regime_blend would be preferred if the recession probability rose materially or high-yield spreads kept widening, making stress co-movement the dominant risk. Recent_volatility would win if its error advantage over Ledoit-Wolf persisted or grew and its conditioning improved, so that it no longer implied a risk parity vol far below the floor.
