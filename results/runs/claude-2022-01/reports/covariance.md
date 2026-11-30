# Covariance as of 2022-01-31

Chosen estimator: **ledoit_wolf**, 343 months (1993-06-30 to 2021-12-31), shrinkage 0.06.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 343 | 0.29 | 10,810 | yes |
| ledoit_wolf | 343 | 0.29 | 8,360 | yes |
| exponential | 343 | 0.31 | 20,782 | yes |
| recent_volatility | 343 | 0.29 | 83,158 | yes |
| regime_conditional | 111 | 0.29 | 6,533 | yes |
| regime_blend | 324 | 0.30 | 9,109 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.6 | 14.6 | 14.8 | 14.7 | 13.4 | 16.8 |
| us_small_cap | 19.2 | 19.2 | 19.8 | 18.5 | 18.3 | 21.8 |
| us_value | 14.9 | 14.8 | 15.6 | 16.4 | 13.5 | 16.9 |
| us_growth | 16.5 | 16.5 | 16.0 | 16.6 | 15.7 | 19.3 |
| intl_developed | 16.1 | 16.1 | 15.8 | 14.6 | 14.3 | 18.0 |
| emerging_markets | 22.8 | 22.8 | 19.5 | 14.5 | 20.5 | 24.4 |
| short_treasuries | 1.6 | 1.6 | 1.2 | 0.8 | 1.6 | 1.7 |
| intermediate_treasuries | 6.2 | 6.2 | 5.7 | 4.7 | 5.8 | 6.5 |
| long_treasuries | 11.9 | 11.9 | 12.6 | 11.6 | 11.8 | 12.9 |
| ig_corporates | 6.5 | 6.5 | 6.6 | 5.7 | 5.6 | 7.8 |
| hy_corporates | 8.6 | 8.5 | 8.4 | 6.2 | 6.3 | 10.9 |
| intl_sovereigns | 7.9 | 7.9 | 7.2 | 5.6 | 7.7 | 8.6 |
| intl_corporates | 8.6 | 8.6 | 8.8 | 8.1 | 8.6 | 9.5 |
| usd_em_debt | 14.5 | 14.5 | 10.8 | 9.0 | 10.1 | 14.6 |
| reits | 19.0 | 19.0 | 18.9 | 18.2 | 14.7 | 22.8 |
| gold | 17.9 | 17.9 | 16.0 | 14.4 | 15.7 | 17.3 |
| commodities | 19.5 | 19.5 | 19.0 | 20.0 | 19.3 | 21.6 |
| cash | 0.6 | 0.6 | 0.4 | 0.2 | 0.7 | 0.6 |

Ledoit-Wolf shrinks correlations toward their average while keeping each asset's own variance; exponential weighting reacts faster to a change in volatility regime; regime-conditional pools only the months the macro agent labelled with the current regime. See `src/saa/skills/covariance/SKILL.md`.

## Out-of-sample record (decision 63)

Fitted at each year-end on data to that date only. *Realised / forecast* is the median ratio for the IPS benchmark's volatility over the next 12 months (1.0 is unbiased; below 1 the estimator forecast too much risk). *Error* is the mean |log(realised / forecast)| over the benchmark and equal weight. *Stock-bond error* is the mean absolute error of the US large cap / intermediate Treasuries correlation over the next 36 months.

| Estimator | Years | Realised / forecast | Error | Stock-bond error |
|---|---|---|---|---|
| ledoit_wolf | 22 | 0.81 | 0.376 | 0.30 |
| exponential | 22 | 0.83 | 0.377 | 0.21 |
| regime_conditional | 18 | 0.87 | 0.356 | 0.34 |
| recent_volatility | 22 | 0.82 | 0.339 | 0.30 |
| regime_blend | 22 | 0.83 | 0.346 | 0.36 |

## Choice

**ledoit_wolf**. The out-of-sample record does not pick a winner. Errors run from 0.339 (recent_volatility) to 0.377 (exponential), with ledoit_wolf at 0.376, regime_blend at 0.346 and regime_conditional at 0.356. The best-to-worst spread is under 0.04, and every estimator over-forecast benchmark risk, with realised/forecast between 0.81 and 0.87. Under the guidance, stability is the tie-breaker, and Ledoit-Wolf is the default with a condition number of 8,360 against 83,158 for recent_volatility. The regime call is late_cycle at only 0.50 confidence. That is too low to condition on, so regime_conditional is out. It also rests on 111 months, sees lower risk (benchmark vol 8.12%, risk parity vol 6.18%) and has the worst stock-bond error (0.34) among the long-record estimators. The blend's 10.28% benchmark vol and 7.77% risk parity vol come largely from the 20% recession weight and the spread of regime mean returns. Its modest error edge (0.346 vs 0.376) is within noise, and its stock-bond error is the worst at 0.36. Exponential has the best stock-bond error (0.21) and a more negative stock-bond correlation (-0.32 vs -0.17). But its overall error is no better, its condition number is 20,782, and the other estimators sit near -0.16 to -0.17, so I do not read this as clear evidence of a correlation shift. Recent_volatility has the lowest error but gives the lowest risk parity vol (5.72%) and the worst conditioning, and its edge is small. Downstream, Ledoit-Wolf gives a risk parity vol of 6.82%, below the 8% floor, so the risk-only methods will need some repair by the CIO. I am not choosing the estimator to ease the IPS. The choice is made on stability and on the record not separating the estimators. Because past forecasts ran 19% too high on realised volatility, Ledoit-Wolf's risk estimate is, if anything, conservative.

*What would change it:* A regime call with confidence well above 0.5, backed by a clearly different regime matrix and enough months, would favour regime_conditional. A sustained gap between the exponential and long-run stock-bond correlations (it is already -0.32 vs -0.17), together with exponential's stock-bond error staying best, would favour exponential. If the recession probability rose materially, regime_blend would be the better way to carry that uncertainty. A widening error gap beyond a few hundredths in favour of recent_volatility or regime_blend, over more years, would also justify moving off Ledoit-Wolf. So would a volatility spike or regime break that long history is slow to register.
