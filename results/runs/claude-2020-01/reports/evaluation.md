# Out-of-sample evaluation, as of 2020-01-31

Returns after the as-of date through 2026-10-31, each portfolio held at its weights and rebalanced every 3 months. The CIO chose the `meta_optimization` ensemble. Percent, annualised; drawdown is the worst peak-to-trough inside the window.

## 12 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 5.33 | 10.01 | 8.00 | 12.61 | -7.2 | 0.79 | 8.52 | NO | yes | yes |
| benchmark | 5.43 | 13.03 | 8.70 | 15.00 | -10.1 | 0.86 | 11.50 | NO | yes | yes |
| equal_weight_18 | 4.56 | 10.98 | 7.90 | 14.29 | -11.2 | 0.77 | 9.48 | NO | yes | yes |
| adversarial_diversifier | 8.14 | -4.07 | 17.09 | 26.78 | -25.1 | -0.03 | -5.37 | NO | NO | NO |
| black_litterman | 6.48 | 11.49 | 10.19 | 18.95 | -14.2 | 0.64 | 9.98 | NO | yes | yes |
| cvar_minimization | 5.38 | 10.83 | 8.23 | 12.77 | -6.8 | 0.84 | 9.33 | NO | yes | yes |
| equal_weight | 4.56 | 10.98 | 7.90 | 14.29 | -11.2 | 0.77 | 9.48 | NO | yes | yes |
| hierarchical_risk_parity | 3.42 | 8.70 | 6.01 | 9.81 | -6.1 | 0.86 | 7.22 | yes | yes | yes |
| inverse_variance | 3.52 | 8.86 | 6.14 | 10.16 | -6.7 | 0.84 | 7.38 | yes | yes | yes |
| inverse_volatility | 4.22 | 10.40 | 7.29 | 13.06 | -9.6 | 0.79 | 8.90 | NO | yes | yes |
| market_cap_weight | 6.47 | 15.15 | 11.32 | 21.01 | -16.3 | 0.75 | 13.59 | NO | yes | yes |
| max_sharpe | 6.52 | 6.06 | 9.69 | 17.46 | -13.4 | 0.40 | 4.63 | NO | yes | yes |
| maximum_diversification | 3.92 | 13.04 | 7.20 | 9.78 | -4.2 | 1.26 | 11.51 | yes | yes | yes |
| pc_researcher | 2.74 | 6.68 | 4.95 | 4.52 | -1.5 | 1.36 | 5.23 | NO | yes | yes |
| resampled_efficient_frontier | 5.14 | 9.33 | 8.00 | 14.49 | -11.1 | 0.66 | 7.85 | NO | yes | yes |
| risk_parity | 4.19 | 10.56 | 7.15 | 12.42 | -9.0 | 0.83 | 9.06 | NO | yes | yes |
| tail_risk_parity | 4.14 | 10.36 | 7.10 | 12.43 | -9.0 | 0.82 | 8.87 | NO | yes | yes |
| volatility_targeting | 4.74 | 11.57 | 8.36 | 15.16 | -11.9 | 0.77 | 10.06 | NO | yes | yes |

## 36 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 5.33 | 3.09 | 8.00 | 13.01 | -22.2 | 0.25 | -1.87 | NO | yes | NO |
| benchmark | 5.43 | 4.78 | 8.70 | 14.25 | -21.2 | 0.35 | -0.26 | NO | yes | NO |
| equal_weight_18 | 4.56 | 2.79 | 7.90 | 12.43 | -19.4 | 0.23 | -2.15 | NO | yes | NO |
| adversarial_diversifier | 8.14 | 3.62 | 17.09 | 22.94 | -27.4 | 0.24 | -1.37 | NO | NO | NO |
| black_litterman | 6.48 | 4.83 | 10.19 | 16.84 | -24.2 | 0.32 | -0.21 | NO | yes | NO |
| cvar_minimization | 5.38 | 3.24 | 8.23 | 13.34 | -22.8 | 0.26 | -1.72 | NO | yes | NO |
| equal_weight | 4.56 | 2.79 | 7.90 | 12.43 | -19.4 | 0.23 | -2.15 | NO | yes | NO |
| hierarchical_risk_parity | 3.42 | -0.94 | 6.01 | 10.61 | -21.5 | -0.10 | -5.70 | yes | yes | NO |
| inverse_variance | 3.52 | -0.83 | 6.14 | 10.87 | -21.9 | -0.08 | -5.60 | yes | yes | NO |
| inverse_volatility | 4.22 | 1.00 | 7.29 | 12.32 | -21.6 | 0.09 | -3.86 | NO | yes | NO |
| market_cap_weight | 6.47 | 6.46 | 11.32 | 17.48 | -22.9 | 0.41 | 1.34 | NO | yes | NO |
| max_sharpe | 6.52 | 4.11 | 9.69 | 15.30 | -21.5 | 0.30 | -0.90 | NO | yes | NO |
| maximum_diversification | 3.92 | 3.28 | 7.20 | 10.91 | -18.7 | 0.29 | -1.69 | yes | yes | NO |
| pc_researcher | 2.74 | -0.82 | 4.95 | 7.45 | -16.1 | -0.16 | -5.59 | NO | yes | NO |
| resampled_efficient_frontier | 5.14 | 2.99 | 8.00 | 13.04 | -20.5 | 0.24 | -1.96 | NO | yes | NO |
| risk_parity | 4.19 | 1.61 | 7.15 | 11.77 | -20.4 | 0.14 | -3.28 | yes | yes | NO |
| tail_risk_parity | 4.14 | 1.29 | 7.10 | 11.79 | -20.6 | 0.11 | -3.58 | yes | yes | NO |
| volatility_targeting | 4.74 | 2.87 | 8.36 | 13.17 | -20.5 | 0.23 | -2.07 | NO | yes | NO |

## 60 months

| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | real return | IPS vol | IPS DD | IPS return |
|---|---|---|---|---|---|---|---|---|---|---|
| recommendation | 5.33 | 5.52 | 8.00 | 12.50 | -22.2 | 0.30 | 1.22 | NO | yes | NO |
| benchmark | 5.43 | 8.37 | 8.70 | 12.72 | -21.2 | 0.51 | 3.96 | NO | yes | yes |
| equal_weight_18 | 4.56 | 4.69 | 7.90 | 11.17 | -19.4 | 0.25 | 0.43 | yes | yes | NO |
| adversarial_diversifier | 8.14 | 4.34 | 17.09 | 21.05 | -29.0 | 0.19 | 0.09 | NO | NO | NO |
| black_litterman | 6.48 | 7.83 | 10.19 | 15.27 | -24.2 | 0.42 | 3.44 | NO | yes | yes |
| cvar_minimization | 5.38 | 5.93 | 8.23 | 12.77 | -22.8 | 0.33 | 1.62 | NO | yes | NO |
| equal_weight | 4.56 | 4.69 | 7.90 | 11.17 | -19.4 | 0.25 | 0.43 | yes | yes | NO |
| hierarchical_risk_parity | 3.42 | 1.04 | 6.01 | 10.06 | -21.5 | -0.08 | -3.07 | yes | yes | NO |
| inverse_variance | 3.52 | 1.25 | 6.14 | 10.26 | -21.9 | -0.06 | -2.87 | yes | yes | NO |
| inverse_volatility | 4.22 | 3.06 | 7.29 | 11.31 | -21.6 | 0.11 | -1.14 | yes | yes | NO |
| market_cap_weight | 6.47 | 10.06 | 11.32 | 15.21 | -22.9 | 0.55 | 5.58 | NO | yes | yes |
| max_sharpe | 6.52 | 5.35 | 9.69 | 14.62 | -21.5 | 0.27 | 1.06 | NO | yes | NO |
| maximum_diversification | 3.92 | 4.13 | 7.20 | 10.64 | -18.7 | 0.21 | -0.11 | yes | yes | NO |
| pc_researcher | 2.74 | 0.74 | 4.95 | 7.42 | -16.1 | -0.18 | -3.36 | NO | yes | NO |
| resampled_efficient_frontier | 5.14 | 4.99 | 8.00 | 12.02 | -20.5 | 0.27 | 0.71 | NO | yes | NO |
| risk_parity | 4.19 | 3.44 | 7.15 | 10.86 | -20.4 | 0.15 | -0.77 | yes | yes | NO |
| tail_risk_parity | 4.14 | 3.21 | 7.10 | 10.86 | -20.6 | 0.13 | -0.99 | yes | yes | NO |
| volatility_targeting | 4.74 | 4.79 | 8.36 | 11.83 | -20.5 | 0.25 | 0.52 | yes | yes | NO |

