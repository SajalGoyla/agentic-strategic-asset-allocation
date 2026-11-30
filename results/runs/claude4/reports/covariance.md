# Covariance as of 2026-10-01

Chosen estimator: **ledoit_wolf**, 400 months (1993-06-30 to 2026-09-30), shrinkage 0.05.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 400 | 0.33 | 10,029 | yes |
| ledoit_wolf | 400 | 0.33 | 7,969 | yes |
| exponential | 400 | 0.43 | 11,206 | yes |
| recent_volatility | 400 | 0.33 | 76,105 | yes |
| regime_conditional | 160 | 0.27 | 6,537 | yes |
| regime_blend | 380 | 0.32 | 9,853 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_conditional | regime_blend |
|---|---|---|---|---|---|---|
| us_large_cap | 14.8 | 14.8 | 14.9 | 12.7 | 12.7 | 17.4 |
| us_small_cap | 19.5 | 19.5 | 20.2 | 17.7 | 17.2 | 22.3 |
| us_value | 14.9 | 14.8 | 15.0 | 12.0 | 13.0 | 17.5 |
| us_growth | 16.9 | 16.9 | 17.4 | 17.4 | 13.8 | 19.8 |
| intl_developed | 16.0 | 16.0 | 15.3 | 12.1 | 13.8 | 18.6 |
| emerging_markets | 22.2 | 22.1 | 18.7 | 19.2 | 20.8 | 25.1 |
| short_treasuries | 1.7 | 1.7 | 1.6 | 1.4 | 1.3 | 1.7 |
| intermediate_treasuries | 6.5 | 6.5 | 6.7 | 5.9 | 5.6 | 6.8 |
| long_treasuries | 12.4 | 12.4 | 13.6 | 11.1 | 11.1 | 13.3 |
| ig_corporates | 7.1 | 7.1 | 8.1 | 6.2 | 5.1 | 8.4 |
| hy_corporates | 8.5 | 8.4 | 7.8 | 4.6 | 5.5 | 11.5 |
| intl_sovereigns | 8.5 | 8.5 | 9.0 | 7.6 | 7.0 | 8.8 |
| intl_corporates | 9.2 | 9.2 | 10.1 | 8.2 | 7.8 | 9.7 |
| usd_em_debt | 14.0 | 14.0 | 10.3 | 7.3 | 14.3 | 16.2 |
| reits | 19.0 | 19.0 | 18.6 | 15.3 | 15.3 | 24.4 |
| gold | 17.9 | 17.9 | 17.3 | 25.5 | 18.4 | 18.4 |
| commodities | 19.1 | 19.1 | 18.2 | 22.1 | 17.9 | 22.0 |
| cash | 0.6 | 0.6 | 0.6 | 0.2 | 0.6 | 0.6 |

Ledoit-Wolf shrinks correlations toward their average while keeping each asset's own variance; exponential weighting reacts faster to a change in volatility regime; regime-conditional pools only the months the macro agent labelled with the current regime. See `src/saa/skills/covariance/SKILL.md`.

## Out-of-sample record (decision 63)

Fitted at each year-end on data to that date only. *Realised / forecast* is the median ratio for the IPS benchmark's volatility over the next 12 months (1.0 is unbiased; below 1 the estimator forecast too much risk). *Error* is the mean |log(realised / forecast)| over the benchmark and equal weight. *Stock-bond error* is the mean absolute error of the US large cap / intermediate Treasuries correlation over the next 36 months.

| Estimator | Years | Realised / forecast | Error | Stock-bond error |
|---|---|---|---|---|
| ledoit_wolf | 26 | 0.83 | 0.380 | 0.36 |
| exponential | 26 | 0.83 | 0.385 | 0.30 |
| regime_conditional | 22 | 0.90 | 0.374 | 0.39 |
| recent_volatility | 26 | 0.82 | 0.346 | 0.36 |
| regime_blend | 26 | 0.86 | 0.359 | 0.40 |

## Choice

**ledoit_wolf**. The out-of-sample record does not pick a clear winner. Errors run from 0.346 (recent_volatility) to 0.385 (exponential), and Ledoit-Wolf sits at 0.380. The best-to-default gap is 0.034, a few hundredths, and recent_volatility and regime_blend are the only ones that beat the default by more than 0.02. Realised/forecast is 0.82-0.90 for every estimator, so all of them over-forecast benchmark risk and none corrects the bias. On the regime, confidence is only 0.35 and the call is a marginal expansion at the late-cycle boundary. That is a reason not to condition on it, so regime_conditional is out. It also rests on 160 months, has the worst stock-bond error among the non-blend estimators (0.39), and gives a risk parity vol of 5.72%, well below the 8% floor, because it sees too little risk in a calm regime. Exponential is the case for a correlation shift: its stock-bond correlation is +0.15 against -0.04 for Ledoit-Wolf. But its stock-bond error (0.30) is the best of the five while its overall error (0.385) is the worst, and the shift rests on noisier estimates. Recent_volatility has the lowest error, but its condition number of 76,105 is roughly ten times Ledoit-Wolf's 7,969, and its gold volatility of 25.5% against 17.9% reflects a recent spike that may not persist. It keeps long-run correlations, so it does nothing on the stock-bond question. Regime_blend (error 0.359) pushes benchmark vol to 10.86% with a 25% recession weight, a risk-aversion premium that is not clearly earned. Ledoit-Wolf is the best-conditioned and most stable matrix, with benchmark vol of 9.37% and a risk parity vol of 7.56%. That choice is not made to ease the IPS: risk-only portfolios land slightly below the 8% floor, so the CIO's repair gap is small. Compared with exponential or regime_blend (8.43% and 8.34%), it tilts risk-based methods a little less toward bonds and leaves a modest repair. Compared with recent_volatility or regime_conditional (6.39% and 5.72%), it tilts them more toward bonds. The IPS is ratified and was not a factor in the choice.

*What would change it:* Recent_volatility would become the better choice if its error advantage (0.346 vs 0.380) persisted or widened across further year-ends and its condition number fell, or if the recent calm or turbulence were clearly confirmed to be persistent. Exponential would win if the stock-bond correlation stayed positive (+0.15 vs -0.04) as more months arrived and the realised 36-month correlation confirmed the sign change, which would hurt bond diversification. Regime_conditional would become preferable if macro confidence in expansion rose well above 0.35, the label held steady, and its risk parity vol rose toward the 8% floor. Regime_blend would be preferred if the recession probability rose above 25% or the regimes' matrices diverged more, and the record kept favouring it (0.359). A sharp market drawdown or a regime shift toward recession or late cycle would also move the choice off Ledoit-Wolf.
