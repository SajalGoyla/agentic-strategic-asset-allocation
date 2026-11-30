# International Sovereign Bonds (BWX) - historical analysis

As of 2022-01-31; monthly returns from 1986-10-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -8.6% | 5.3% | -1.67 | -8.6% | -8.6% | 0% |
| 3y | 36 | 1.9% | 6.1% | 0.19 | -8.6% | -8.6% | 0% |
| 5y | 60 | 2.7% | 5.8% | 0.30 | -8.6% | -8.6% | 0% |
| 10y | 120 | 0.6% | 6.5% | 0.04 | -15.1% | -8.6% | 0% |
| since_1990 | 384 | 5.0% | 8.1% | 0.32 | -16.2% | -8.6% | 56% |
| full | 423 | 5.2% | 8.4% | 0.29 | -16.2% | -8.6% | 60% |

## Return history sources

- `RPIBX` (active_fund): 1986-10-31 to 2007-10-31, 253 months
- `BWX` (etf): 2007-11-30 to 2021-12-31, 170 months

Recent ETF daily volatility: 3-month 7.6%, 1-year 6.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
