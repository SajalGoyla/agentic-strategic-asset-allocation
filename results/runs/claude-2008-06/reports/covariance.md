# Covariance as of 2008-06-30

Chosen estimator: **recent_volatility**, 180 months (1993-06-30 to 2008-05-31), shrinkage 0.09.

| Estimator | Months | Avg correlation | Condition number | Positive definite |
|---|---|---|---|---|
| sample | 180 | 0.23 | 16,657 | yes |
| ledoit_wolf | 180 | 0.23 | 9,074 | yes |
| exponential | 180 | 0.20 | 10,385 | yes |
| recent_volatility | 180 | 0.23 | 4,361 | yes |
| regime_blend | 161 | 0.25 | 8,987 | yes |

## Annualised volatility by estimator (%)

| Asset | sample | ledoit_wolf | exponential | recent_volatility | regime_blend |
|---|---|---|---|---|---|
| us_large_cap | 13.7 | 13.6 | 12.9 | 10.8 | 13.1 |
| us_small_cap | 17.9 | 17.8 | 17.4 | 14.1 | 17.9 |
| us_value | 13.1 | 13.1 | 12.4 | 10.4 | 13.0 |
| us_growth | 16.7 | 16.6 | 15.7 | 12.6 | 15.5 |
| intl_developed | 13.9 | 13.9 | 13.5 | 12.8 | 12.9 |
| emerging_markets | 23.5 | 23.5 | 22.4 | 21.4 | 23.3 |
| short_treasuries | 1.9 | 1.9 | 1.9 | 2.5 | 1.7 |
| intermediate_treasuries | 6.1 | 6.1 | 6.1 | 6.6 | 5.9 |
| long_treasuries | 9.5 | 9.5 | 9.5 | 8.4 | 9.5 |
| ig_corporates | 5.2 | 5.2 | 5.2 | 5.0 | 5.2 |
| hy_corporates | 5.5 | 5.5 | 5.7 | 7.3 | 5.0 |
| intl_sovereigns | 7.6 | 7.6 | 7.5 | 7.0 | 7.3 |
| intl_corporates | 7.7 | 7.6 | 7.6 | 7.2 | 7.4 |
| usd_em_debt | 16.5 | 16.4 | 13.0 | 4.6 | 16.8 |
| reits | 14.0 | 14.0 | 15.2 | 18.4 | 14.8 |
| gold | 18.4 | 18.3 | 17.1 | 18.2 | 17.9 |
| commodities | 19.1 | 19.1 | 19.7 | 15.9 | 19.6 |
| cash | 0.5 | 0.5 | 0.5 | 0.6 | 0.4 |

Ledoit-Wolf shrinks correlations toward their average while keeping each asset's own variance; exponential weighting reacts faster to a change in volatility regime; regime-conditional pools only the months the macro agent labelled with the current regime. See `src/saa/skills/covariance/SKILL.md`.

## Out-of-sample record (decision 63)

Fitted at each year-end on data to that date only. *Realised / forecast* is the median ratio for the IPS benchmark's volatility over the next 12 months (1.0 is unbiased; below 1 the estimator forecast too much risk). *Error* is the mean |log(realised / forecast)| over the benchmark and equal weight. *Stock-bond error* is the mean absolute error of the US large cap / intermediate Treasuries correlation over the next 36 months.

| Estimator | Years | Realised / forecast | Error | Stock-bond error |
|---|---|---|---|---|
| ledoit_wolf | 8 | 0.69 | 0.285 | 0.43 |
| exponential | 8 | 0.69 | 0.274 | 0.40 |
| regime_conditional | 5 | 0.62 | 0.329 | 0.68 |
| recent_volatility | 8 | 0.81 | 0.192 | 0.43 |
| regime_blend | 8 | 0.70 | 0.276 | 0.50 |

## Choice

**recent_volatility**. The out-of-sample record is the main reason. Recent_volatility has the lowest error at 0.192, against 0.274-0.285 for the other three, a gap of roughly 0.08-0.09 that is well beyond the few hundredths the guide treats as a tie. It is also the least biased: realised/forecast is 0.81 versus 0.69-0.70 for the others, so it overforecasts benchmark risk least. Its stock-bond error of 0.43 matches Ledoit-Wolf and beats the regime blend's 0.50, so it gives up nothing on the correlation side. The regime call is weak: recession at confidence 0.50, with the blend's weights 52% expansion and 48% late_cycle. That gives no strong case for conditioning on the regime, and the blend's record (error 0.276, stock-bond error 0.50) shows no benefit from it. Exponential's stock-bond correlation of -0.27 against -0.07 for Ledoit-Wolf and +0.05 for the blend hints at a correlation shift, but its record is no better than Ledoit-Wolf's (0.274 vs 0.285, stock-bond error 0.40 vs 0.43), so I do not move to it. Recent_volatility keeps long-run Ledoit-Wolf correlations and has the best condition number (4,361). It lowers the benchmark volatility to 6.88% from 8.44% and risk parity volatility to 5.05% from 5.68%, mainly through US large cap at 10.8% versus 13.6%. Downstream, this tilts the risk-based portfolios slightly toward equity and other risk assets relative to Ledoit-Wolf and leaves them further below the 8% floor, so the CIO's repair will have to close a larger gap. I am not choosing it to ease the IPS; the choice rests on the record. The risk is that a recession with stagflationary pressure brings a volatility spike that this estimator, tuned to the recent calm, understates. The IPS is ratified.

*What would change it:* Return to ledoit_wolf if the error gap closes to within a few hundredths, or if recent_volatility's below-1 realised/forecast ratio flips to understating risk after a volatility spike. Move to regime_blend if the macro agent's recession probability and confidence rise materially and the blend's record improves. Move to exponential if the stock-bond correlation keeps diverging across estimators and exponential shows a clearly lower stock-bond error. The regime-conditional estimator would only be considered if a confident regime label with enough months emerged.
