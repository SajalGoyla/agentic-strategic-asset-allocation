# CIO ensembles

Every ensemble of the candidate portfolios, profiled as a candidate is (§3.6). Only IPS-compliant ensembles may be recommended. One that breached a limit was repaired: first by shifting the least ensemble weight between candidates (reweighted), and only if no such mix complies by moving the allocation to the nearest compliant one (asset projection; decision 62). The score is the candidates' six-dimension composite (§4.4).

| ensemble | IPS | vol % | TE % | DD % | backtest Sharpe | return % | eff. N | candidates held | largest share | IPS repair | score | chosen | note |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| simple_average | pass | 8.00 | 5.36 | -22.0 | 0.67 | 8.45 | 13.0 | 13 | volatility_targeting 8% | asset projection from 4.82% vol, -14.6% DD: 29.4% of the portfolio moved | 0.744 |  | projected into the IPS (no compliant reweighting); it breached objectives.volatility |
| inverse_tracking_error | pass | 8.00 | 5.11 | -19.4 | 0.66 | 8.15 | 14.3 | 13 | inverse_volatility 14% | asset projection from 5.00% vol, -12.3% DD: 28.5% of the portfolio moved | 0.763 |  | projected into the IPS (no compliant reweighting); it breached objectives.volatility |
| backtest_sharpe_weighted | pass | 8.00 | 5.35 | -21.5 | 0.68 | 8.41 | 13.4 | 13 | cvar_minimization 9% | asset projection from 4.92% vol, -14.2% DD: 28.7% of the portfolio moved | 0.752 |  | projected into the IPS (no compliant reweighting); it breached objectives.volatility |
| regime_conditional | pass | 8.00 | 5.34 | -20.1 | 0.67 | 8.11 | 14.0 | 13 | tail_risk_parity 10% | asset projection from 4.77% vol, -12.4% DD: 30.5% of the portfolio moved | 0.758 |  | projected into the IPS (no compliant reweighting); it breached objectives.volatility |
| composite_score | pass | 8.00 | 5.19 | -18.4 | 0.68 | 7.96 | 14.9 | 12 | risk_parity 14% | asset projection from 5.13% vol, -11.4% DD: 27.6% of the portfolio moved | 0.774 | yes | projected into the IPS (no compliant reweighting); it breached objectives.volatility |
| trimmed_mean | pass | 8.00 | 5.24 | -21.8 | 0.65 | 8.39 | 13.1 | 12 | volatility_targeting 8% | asset projection from 4.69% vol, -14.3% DD: 30.3% of the portfolio moved | 0.737 |  | projected into the IPS (no compliant reweighting); it breached objectives.volatility |

## Could not be built

- **meta_optimization**: no mix of the candidates satisfies the IPS's ex-ante and drawdown limits
- **single_method**: no candidate is IPS-compliant on its own
