# International Sovereign Bonds (BWX) - historical analysis

As of 2020-01-31; monthly returns from 1986-10-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 5.6% | 5.3% | 0.66 | -1.6% | -0.3% | 0% |
| 3y | 36 | 4.5% | 5.4% | 0.54 | -8.3% | -0.3% | 0% |
| 5y | 60 | 1.4% | 6.7% | 0.08 | -10.1% | -0.3% | 0% |
| 10y | 120 | 1.4% | 7.3% | 0.15 | -15.1% | -1.4% | 0% |
| since_1990 | 360 | 5.3% | 8.2% | 0.34 | -16.2% | -1.4% | 59% |
| full | 399 | 5.5% | 8.5% | 0.31 | -16.2% | -1.4% | 63% |

## Return history sources

- `RPIBX` (active_fund): 1986-10-31 to 2007-10-31, 253 months
- `BWX` (etf): 2007-11-30 to 2019-12-31, 146 months

Recent ETF daily volatility: 3-month 4.4%, 1-year 4.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
