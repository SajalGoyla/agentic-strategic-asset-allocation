# Out-of-sample evaluation, as of 2008-06-30

Returns after the as-of date through 2026-10-31, each portfolio held at its weights and rebalanced every 3 months. The CIO chose the `composite_score` ensemble. Percent, annualised; drawdown is the worst peak-to-trough inside the window.

## 12 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 7.96 | -18.42 | 8.00 | 29.18 | -34.5 | -0.58 | -17.40 | NO | NO | NO |
| benchmark | 6.53 | -12.55 | 6.88 | 18.80 | -25.0 | -0.66 | -11.47 | NO | NO | NO |
| equal_weight_18 | 6.59 | -12.01 | 5.71 | 21.46 | -24.7 | -0.53 | -10.92 | NO | yes | NO |
| adversarial_diversifier | 3.28 | 0.97 | 0.77 | 4.04 | -3.1 | 0.07 | 2.22 | NO | yes | NO |
| cvar_minimization | 8.40 | -27.26 | 8.00 | 33.17 | -40.2 | -0.81 | -26.36 | NO | NO | NO |
| equal_weight | 6.59 | -12.01 | 5.71 | 21.46 | -24.7 | -0.53 | -10.92 | NO | yes | NO |
| hierarchical_risk_parity | 6.76 | -7.36 | 4.99 | 21.41 | -19.8 | -0.29 | -6.21 | NO | yes | NO |
| inverse_variance | 7.02 | -3.26 | 4.42 | 20.94 | -16.5 | -0.10 | -2.06 | NO | yes | NO |
| inverse_volatility | 6.82 | -9.42 | 5.31 | 21.62 | -22.1 | -0.39 | -8.29 | NO | yes | NO |
| max_sharpe | 11.31 | 1.22 | 4.57 | 33.11 | -25.2 | 0.17 | 2.48 | NO | NO | NO |
| maximum_diversification | 6.40 | -12.27 | 5.81 | 20.85 | -22.7 | -0.56 | -11.18 | NO | yes | NO |
| pc_researcher | 7.42 | -3.33 | 3.50 | 20.28 | -16.3 | -0.11 | -2.13 | NO | yes | NO |
| resampled_efficient_frontier | 9.84 | -18.50 | 8.00 | 34.38 | -35.8 | -0.45 | -17.48 | NO | NO | NO |
| risk_parity | 6.21 | -10.07 | 5.42 | 19.96 | -21.7 | -0.47 | -8.96 | NO | yes | NO |
| tail_risk_parity | 6.33 | -9.12 | 5.31 | 19.86 | -20.4 | -0.43 | -7.99 | NO | yes | NO |
| volatility_targeting | 6.85 | -12.80 | 6.05 | 22.77 | -26.0 | -0.52 | -11.72 | NO | NO | NO |

## 36 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 7.96 | 6.20 | 8.00 | 19.53 | -34.5 | 0.39 | 5.04 | NO | NO | yes |
| benchmark | 6.53 | 5.92 | 6.88 | 13.18 | -25.0 | 0.48 | 4.75 | NO | NO | yes |
| equal_weight_18 | 6.59 | 6.06 | 5.71 | 14.34 | -24.7 | 0.46 | 4.89 | NO | yes | yes |
| adversarial_diversifier | 3.28 | 1.45 | 0.77 | 2.38 | -3.1 | 0.51 | 0.33 | NO | yes | NO |
| cvar_minimization | 8.40 | 3.44 | 8.00 | 21.66 | -40.2 | 0.26 | 2.30 | NO | NO | NO |
| equal_weight | 6.59 | 6.06 | 5.71 | 14.34 | -24.7 | 0.46 | 4.89 | NO | yes | yes |
| hierarchical_risk_parity | 6.76 | 7.02 | 4.99 | 13.79 | -19.8 | 0.54 | 5.84 | NO | yes | yes |
| inverse_variance | 7.02 | 7.46 | 4.42 | 13.03 | -16.5 | 0.60 | 6.28 | NO | yes | yes |
| inverse_volatility | 6.82 | 6.68 | 5.31 | 14.09 | -22.1 | 0.51 | 5.50 | NO | yes | yes |
| max_sharpe | 11.31 | 9.32 | 4.57 | 19.41 | -25.2 | 0.54 | 8.12 | NO | NO | yes |
| maximum_diversification | 6.40 | 6.68 | 5.81 | 13.76 | -22.7 | 0.52 | 5.50 | NO | yes | yes |
| pc_researcher | 7.42 | 6.40 | 3.50 | 12.29 | -16.3 | 0.54 | 5.22 | NO | yes | yes |
| resampled_efficient_frontier | 9.84 | 6.50 | 8.00 | 21.83 | -35.8 | 0.39 | 5.32 | NO | NO | yes |
| risk_parity | 6.21 | 6.37 | 5.42 | 13.31 | -21.7 | 0.51 | 5.20 | NO | yes | yes |
| tail_risk_parity | 6.33 | 6.56 | 5.31 | 13.16 | -20.4 | 0.53 | 5.39 | NO | yes | yes |
| volatility_targeting | 6.85 | 6.35 | 6.05 | 15.21 | -26.0 | 0.46 | 5.18 | NO | NO | yes |

## 60 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 7.96 | 5.62 | 8.00 | 16.80 | -34.5 | 0.40 | 4.23 | NO | NO | yes |
| benchmark | 6.53 | 7.69 | 6.88 | 11.11 | -25.0 | 0.71 | 6.27 | yes | NO | yes |
| equal_weight_18 | 6.59 | 5.43 | 5.71 | 12.29 | -24.7 | 0.48 | 4.03 | NO | yes | yes |
| adversarial_diversifier | 3.28 | 1.09 | 0.77 | 1.99 | -3.1 | 0.49 | -0.25 | NO | yes | NO |
| cvar_minimization | 8.40 | 4.63 | 8.00 | 18.00 | -40.2 | 0.34 | 3.25 | NO | NO | yes |
| equal_weight | 6.59 | 5.43 | 5.71 | 12.29 | -24.7 | 0.48 | 4.03 | NO | yes | yes |
| hierarchical_risk_parity | 6.76 | 6.14 | 4.99 | 11.70 | -19.8 | 0.56 | 4.73 | yes | yes | yes |
| inverse_variance | 7.02 | 6.68 | 4.42 | 10.92 | -16.5 | 0.63 | 5.27 | yes | yes | yes |
| inverse_volatility | 6.82 | 6.08 | 5.31 | 11.96 | -22.1 | 0.54 | 4.68 | yes | yes | yes |
| max_sharpe | 11.31 | 7.37 | 4.57 | 16.13 | -25.2 | 0.51 | 5.95 | NO | NO | yes |
| maximum_diversification | 6.40 | 6.14 | 5.81 | 11.67 | -22.7 | 0.56 | 4.74 | yes | yes | yes |
| pc_researcher | 7.42 | 5.58 | 3.50 | 10.29 | -16.3 | 0.57 | 4.18 | yes | yes | yes |
| resampled_efficient_frontier | 9.84 | 5.36 | 8.00 | 18.64 | -35.8 | 0.37 | 3.96 | NO | NO | yes |
| risk_parity | 6.21 | 5.86 | 5.42 | 11.31 | -21.7 | 0.55 | 4.46 | yes | yes | yes |
| tail_risk_parity | 6.33 | 5.86 | 5.31 | 11.19 | -20.4 | 0.55 | 4.46 | yes | yes | yes |
| volatility_targeting | 6.85 | 5.70 | 6.05 | 13.03 | -26.0 | 0.48 | 4.31 | NO | NO | yes |

