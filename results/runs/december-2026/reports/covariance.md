# Covariance as of 2026-12-31

Chosen estimator: **ledoit_wolf**, 402 months (1993-06-30 to 2026-11-30), shrinkage 0.05.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 402 | 0.33 | 9,979 | yes |
| ledoit_wolf | 402 | 0.33 | 7,949 | yes |
| exponential | 402 | 0.42 | 10,949 | yes |
| recent_volatility | 402 | 0.33 | 90,699 | yes |
| regime_conditional | 163 | 0.40 | 6,595 | yes |
| regime_blend | 383 | 0.34 | 10,432 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.8 | 14.7 | 14.8 | 12.5 | 14.0 | 18.3 |
| us_small_cap | 19.5 | 19.4 | 20.0 | 16.2 | 19.1 | 23.5 |
| us_value | 14.8 | 14.8 | 14.9 | 11.4 | 13.8 | 18.3 |
| us_growth | 17.0 | 16.9 | 17.6 | 18.6 | 16.9 | 21.2 |
| intl_developed | 16.0 | 16.0 | 15.2 | 11.7 | 14.6 | 19.4 |
| emerging_markets | 22.2 | 22.1 | 18.8 | 20.7 | 19.7 | 25.6 |
| short_treasuries | 1.7 | 1.7 | 1.6 | 1.5 | 1.8 | 1.9 |
| intermediate_treasuries | 6.5 | 6.5 | 6.7 | 6.3 | 6.7 | 7.2 |
| long_treasuries | 12.4 | 12.4 | 13.6 | 12.0 | 13.1 | 14.1 |
| ig_corporates | 7.1 | 7.1 | 8.0 | 6.3 | 7.5 | 9.3 |
| hy_corporates | 8.4 | 8.4 | 7.7 | 4.2 | 6.9 | 12.5 |
| intl_sovereigns | 8.4 | 8.4 | 8.9 | 7.1 | 9.0 | 9.5 |
| intl_corporates | 9.2 | 9.2 | 10.0 | 7.6 | 9.8 | 10.4 |
| usd_em_debt | 14.0 | 14.0 | 10.2 | 6.9 | 10.4 | 15.9 |
| reits | 19.0 | 19.0 | 18.4 | 14.6 | 16.2 | 25.9 |
| gold | 17.9 | 17.9 | 17.6 | 25.1 | 16.3 | 18.0 |
| commodities | 19.2 | 19.2 | 18.7 | 26.3 | 17.9 | 22.7 |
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

**ledoit_wolf**. The out-of-sample record does not pick a clear winner, so stability is the tie-breaker. Errors run from 0.346 (recent_volatility) to 0.385 (exponential), with ledoit_wolf at 0.380, regime_conditional at 0.365 and regime_blend at 0.356. The best-to-default gap is only about 0.03, within the few-hundredths band where the record is indecisive. Every estimator over-forecast benchmark risk, with realised/forecast between 0.82 and 0.90, so none is clearly better calibrated. The regime call is weak: late_cycle at 0.40 confidence is a reason not to condition on it, so regime_conditional (163 months, avg corr 0.40) is not warranted, and regime_blend leans on a 30% recession weight that lifts benchmark vol to 11.55% and risk parity vol to 9.17%. Recent_volatility has the lowest error, but its 90,699 condition number is the worst by far and it cuts risk parity vol to 6.36%, partly because it reads recent calm in equities while gold and commodities vol jump to 25-26%. Exponential is the only one with a better stock-bond record (0.30 vs 0.36) and it does show a shifted stock-bond correlation (+0.13 vs -0.04), but that edge comes with the highest overall error and more noise. Ledoit-Wolf is the best-conditioned, most stable choice (condition number 7,949) and gives a benchmark vol of 9.36% and risk parity vol of 7.56%. That sits just below the 8% floor, so the risk-based portfolios will lean toward bonds and the CIO's repair gap is modest. I chose it for stability and a record that is no worse than the alternatives, not to ease the IPS.

*What would change it:* Exponential would become the better choice if the stock-bond correlation stays positive (exponential +0.13, regime_conditional +0.15, against Ledoit-Wolf -0.04) and its stock-bond error advantage widens. A higher-confidence late_cycle call (well above 0.40) would favour regime_conditional, since it would rest on 163 months of a regime that looks different from the long-run average. A recession probability that rises materially would favour regime_blend. A larger gap in forecast error, with recent_volatility's 0.346 persisting alongside a better-conditioned matrix, would favour recent_volatility.
