# Covariance as of 2020-01-31

Chosen estimator: **ledoit_wolf**, 319 months (1993-06-30 to 2019-12-31), shrinkage 0.07.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 319 | 0.28 | 10,169 | yes |
| ledoit_wolf | 319 | 0.28 | 7,771 | yes |
| exponential | 319 | 0.30 | 15,177 | yes |
| recent_volatility | 319 | 0.28 | 75,414 | yes |
| regime_conditional | 159 | 0.27 | 7,172 | yes |
| regime_blend | 300 | 0.29 | 8,918 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.2 | 14.2 | 13.2 | 12.9 | 12.5 | 16.4 |
| us_small_cap | 18.6 | 18.6 | 17.8 | 17.3 | 17.6 | 20.9 |
| us_value | 14.2 | 14.2 | 13.5 | 13.1 | 12.9 | 16.2 |
| us_growth | 16.1 | 16.1 | 14.3 | 13.6 | 13.5 | 18.8 |
| intl_developed | 15.9 | 15.9 | 14.9 | 11.7 | 13.9 | 18.1 |
| emerging_markets | 23.1 | 23.0 | 19.9 | 16.7 | 21.4 | 25.3 |
| short_treasuries | 1.6 | 1.6 | 1.2 | 1.1 | 1.3 | 1.7 |
| intermediate_treasuries | 6.2 | 6.2 | 5.9 | 5.6 | 5.6 | 6.6 |
| long_treasuries | 11.8 | 11.8 | 12.5 | 14.1 | 11.5 | 13.2 |
| ig_corporates | 6.4 | 6.4 | 6.2 | 5.3 | 5.1 | 7.7 |
| hy_corporates | 8.5 | 8.5 | 8.1 | 5.0 | 5.7 | 11.1 |
| intl_sovereigns | 8.0 | 8.0 | 7.5 | 5.5 | 7.0 | 8.5 |
| intl_corporates | 8.5 | 8.5 | 8.2 | 6.0 | 7.8 | 8.9 |
| usd_em_debt | 14.5 | 14.5 | 9.9 | 6.2 | 14.5 | 16.0 |
| reits | 18.8 | 18.8 | 18.2 | 11.3 | 15.3 | 23.6 |
| gold | 18.1 | 18.1 | 16.1 | 12.8 | 18.2 | 18.5 |
| commodities | 19.2 | 19.1 | 17.4 | 13.8 | 18.0 | 21.5 |
| cash | 0.6 | 0.6 | 0.5 | 0.1 | 0.6 | 0.6 |

Ledoit-Wolf shrinks correlations toward their average while keeping each asset's own variance; exponential weighting reacts faster to a change in volatility regime; regime-conditional pools only the months the macro agent labelled with the current regime. See `src/saa/skills/covariance/SKILL.md`.

## Out-of-sample record (decision 63)

Fitted at each year-end on data to that date only. *Realised / forecast* is the median ratio for the IPS benchmark's volatility over the next 12 months (1.0 is unbiased; below 1 the estimator forecast too much risk). *Error* is the mean |log(realised / forecast)| over the benchmark and equal weight. *Stock-bond error* is the mean absolute error of the US large cap / intermediate Treasuries correlation over the next 36 months.

| Estimator | Years | Realised / forecast | Error | Stock-bond error |
|---|---|---|---|---|
| ledoit_wolf | 20 | 0.81 | 0.369 | 0.30 |
| exponential | 20 | 0.82 | 0.364 | 0.22 |
| regime_conditional | 16 | 0.81 | 0.358 | 0.33 |
| recent_volatility | 20 | 0.82 | 0.304 | 0.30 |
| regime_blend | 20 | 0.82 | 0.342 | 0.36 |

## Choice

**ledoit_wolf**. The out-of-sample record only weakly separates the estimators. Errors run from 0.304 (recent_volatility) through 0.342 (regime_blend), 0.358 (regime_conditional) and 0.364 (exponential) to 0.369 (ledoit_wolf). Only recent_volatility is more than a few hundredths better. Its 0.065 edge over Ledoit-Wolf is real but not decisive, and its realised/forecast ratio of 0.82 is the same as the others, so it is no less biased toward over-forecasting risk. Its current risk parity vol of 5.21% rests on a condition number of 75,414 (against 7,771 for Ledoit-Wolf), and it cuts emerging markets, gold and commodities volatility by 25-30% (emerging markets 16.7% vs 23.0%). That makes it the most fragile matrix to hand to every portfolio-construction agent, and it reads recent calm as lasting. The regime call has only 0.50 confidence, with late-cycle and recession risk still live, so conditioning on expansion is not warranted. Regime_conditional rests on 159 months, scores 0.358, and gives 5.72% risk parity vol, the low-risk bias decision 64 warns about. Regime_blend has an acceptable error of 0.342, but its stock-bond error is the worst at 0.36, and its 10.12% benchmark vol and 7.75% risk parity vol come from placing a 25% recession weight on a matrix that the record shows already over-forecasts risk. Exponential has the best stock-bond error (0.22) and does show a shift in the stock-bond correlation (-0.31 vs -0.15), but its overall error of 0.364 is no better than Ledoit-Wolf's. Since the record does not clearly pick a winner, stability is the tie-breaker. Ledoit-Wolf gives a well-conditioned matrix on 319 months, a benchmark vol of 8.70% and a risk parity vol of 6.76%. Relative to the lower-vol alternatives it keeps more weight in bonds for the risk-based methods and leaves a larger gap to the 8% floor. That is a consequence of the estimate, not a reason for choosing it.

*What would change it:* Recent_volatility would become the better choice if its error advantage (0.304 vs 0.369) persisted or widened across more year-ends, and if its ill-conditioned matrix proved harmless downstream. Exponential would be favoured if the stock-bond correlation moved further from the long-run -0.15, supported by its stock-bond error of 0.22 against 0.30. Regime_conditional would be favoured if the macro agent's confidence in expansion rose well above 0.50, with the 159-month sample giving a stable matrix. Regime_blend would be favoured if recession probability rose materially or if the late-cycle signals (flat curve, goods-sector softness) turned into a clear downturn, which would justify putting more stress-period co-movement in the matrix.
