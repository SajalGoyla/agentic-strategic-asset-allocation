# CIO ensembles

Every ensemble of the candidate portfolios, profiled as a candidate is (§3.6). Only IPS-compliant ensembles may be recommended. One that breached a limit was repaired: first by shifting the least ensemble weight between candidates (reweighted), and only if no such mix complies by moving the allocation to the nearest compliant one (asset projection; decision 62). The score is the candidates' six-dimension composite (§4.4).

| ensemble | IPS | vol % | TE % | DD % | backtest Sharpe | return % | eff. N | candidates held | largest share | IPS repair | score | chosen | note |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| simple_average | pass | 7.00 | 4.24 | -19.8 | 0.62 | 6.49 | 15.3 | 15 | risk_parity 7% | reweighted from 6.80% vol, -19.1% DD: 3.1% of the ensemble moved between candidates (+1pp risk_parity, -2pp adversarial_diversifier, -1pp pc_researcher), 2.6% of the portfolio | 0.772 |  | reweighted into the IPS; it breached objectives.volatility |
| inverse_tracking_error | pass | 7.09 | 4.41 | -19.7 | 0.60 | 6.51 | 15.6 | 15 | resampled_efficient_frontier 14% | - | 0.763 |  | - |
| backtest_sharpe_weighted | pass | 7.00 | 4.15 | -19.9 | 0.62 | 6.51 | 14.9 | 15 | cvar_minimization 8% | reweighted from 6.86% vol, -19.4% DD: 2.1% of the ensemble moved between candidates (-1pp adversarial_diversifier, -1pp pc_researcher), 1.7% of the portfolio | 0.775 |  | reweighted into the IPS; it breached objectives.volatility |
| meta_optimization | pass | 7.00 | 4.29 | -22.8 | 0.66 | 7.17 | 3.0 | 1 | max_sharpe 100% | - | 0.684 |  | - |
| regime_conditional | pass | 7.32 | 3.89 | -21.2 | 0.63 | 6.62 | 14.8 | 14 | cvar_minimization 10% | - | 0.786 | yes | - |
| composite_score | pass | 7.24 | 4.41 | -20.3 | 0.60 | 6.58 | 15.7 | 14 | risk_parity 15% | - | 0.764 |  | - |
| trimmed_mean | pass | 7.00 | 4.51 | -19.2 | 0.61 | 6.51 | 15.3 | 13 | volatility_targeting 8% | - | 0.764 |  | - |
| single_method | pass | 7.56 | 5.06 | -20.3 | 0.56 | 6.52 | 14.3 | 1 | risk_parity 100% | - | 0.702 |  | - |
