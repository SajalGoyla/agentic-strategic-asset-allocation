# Covariance as of 2026-12-03

Chosen estimator: **ledoit_wolf**, 402 months (1993-06-30 to 2026-11-30), shrinkage 0.05.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 402 | 0.33 | 9,979 | yes |
| ledoit_wolf | 402 | 0.33 | 7,949 | yes |
| exponential | 402 | 0.42 | 10,948 | yes |
| recent_volatility | 402 | 0.33 | 90,692 | yes |
| regime_conditional | 163 | 0.40 | 6,595 | yes |
| regime_blend | 382 | 0.35 | 9,636 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.8 | 14.7 | 14.8 | 12.5 | 14.0 | 17.7 |
| us_small_cap | 19.5 | 19.4 | 20.0 | 16.2 | 19.1 | 22.8 |
| us_value | 14.8 | 14.8 | 14.9 | 11.4 | 13.8 | 17.7 |
| us_growth | 17.0 | 16.9 | 17.6 | 18.6 | 16.9 | 20.5 |
| intl_developed | 16.0 | 16.0 | 15.2 | 11.7 | 14.6 | 18.8 |
| emerging_markets | 22.2 | 22.1 | 18.8 | 20.7 | 19.7 | 24.8 |
| short_treasuries | 1.7 | 1.7 | 1.6 | 1.5 | 1.8 | 1.9 |
| intermediate_treasuries | 6.5 | 6.5 | 6.7 | 6.3 | 6.7 | 7.1 |
| long_treasuries | 12.4 | 12.4 | 13.6 | 12.0 | 13.1 | 13.9 |
| ig_corporates | 7.1 | 7.1 | 8.0 | 6.3 | 7.5 | 9.0 |
| hy_corporates | 8.4 | 8.4 | 7.7 | 4.2 | 6.9 | 11.8 |
| intl_sovereigns | 8.4 | 8.4 | 8.9 | 7.1 | 9.0 | 9.4 |
| intl_corporates | 9.2 | 9.2 | 10.0 | 7.6 | 9.8 | 10.3 |
| usd_em_debt | 14.0 | 14.0 | 10.2 | 6.9 | 10.4 | 15.2 |
| reits | 19.0 | 19.0 | 18.4 | 14.6 | 16.2 | 24.5 |
| gold | 17.9 | 17.9 | 17.6 | 25.1 | 16.3 | 17.8 |
| commodities | 19.2 | 19.2 | 18.7 | 26.3 | 17.9 | 22.0 |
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

**ledoit_wolf**. The out-of-sample record does not clearly pick a winner. Errors run from 0.346 (recent_volatility) to 0.385 (exponential), with ledoit_wolf at 0.380, regime_conditional at 0.365 and regime_blend at 0.356. The best-to-default gap is about 0.034, only a few hundredths, and every estimator over-forecast benchmark risk (realised/forecast 0.82-0.90), so none is better calibrated in a way that matters. Under the guidance, stability is then the tie-breaker. Regime evidence does not argue for departing either. The late_cycle call has only 0.50 confidence, which is a reason not to condition on it, so regime_conditional (163 months, stock-bond correlation +0.15) is out. The regime_blend's probability mix, including 25% recession, lifts benchmark vol to 11.22% and risk parity vol to 9.01%, which looks like stress-tilted risk rather than a better forecast, given its 0.86 realised/forecast ratio. Recent_volatility has the lowest error but gives a condition number of 90,692, a benchmark vol of 8.00% and a risk parity vol of 6.36%. That is built on a calm recent stretch, while gold and commodities vol jumps to 25-26%, so the matrix is internally uneven. Exponential shows a stock-bond correlation of +0.13 against -0.04 for Ledoit-Wolf and had the lowest stock-bond error (0.30 vs 0.36), which hints at a correlation shift. But its overall error is the worst and the stock-bond advantage is modest. Ledoit-Wolf keeps a well-conditioned matrix (7,949) with 402 months. Downstream, it gives risk parity vol of 7.56%, just under the 8% floor, so the CIO's repair is modest. This is not chosen to ease the IPS: it sits between the lower recent_volatility matrix and the higher exponential and blend matrices, so it neither pushes risk-based portfolios heavily toward bonds nor away from them.

*What would change it:* A regime call with confidence well above 0.50, especially one that differs from the long-run average and rests on enough months, would favour regime_conditional. Persistent evidence that stock-bond correlation has turned positive, with realised correlations near +0.13 to +0.15 and the exponential estimator's stock-bond error staying below the others, would favour exponential. A rise in the macro agent's recession probability above the current 25%, or a clear widening of the gap between regimes, would favour regime_blend. A widening gap in recent_volatility's forecast error (beyond a few hundredths) together with a better-conditioned matrix would favour recent_volatility. Failing any of these, the record stays within a few hundredths and Ledoit-Wolf stays the default.
