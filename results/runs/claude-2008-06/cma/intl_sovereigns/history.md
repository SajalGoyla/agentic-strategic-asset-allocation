# International Sovereign Bonds (BWX) - historical analysis

As of 2008-06-30; monthly returns from 1986-10-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 15.0% | 6.5% | 1.74 | -3.8% | -3.8% | 42% |
| 3y | 36 | 6.2% | 6.2% | 0.36 | -5.2% | -3.8% | 81% |
| 5y | 60 | 6.5% | 7.3% | 0.49 | -9.3% | -3.8% | 88% |
| 10y | 120 | 5.9% | 8.1% | 0.33 | -16.2% | -3.8% | 94% |
| since_1990 | 221 | 7.6% | 8.0% | 0.45 | -16.2% | -3.8% | 97% |
| full | 260 | 7.6% | 8.5% | 0.38 | -16.2% | -3.8% | 97% |

## Return history sources

- `RPIBX` (active_fund): 1986-10-31 to 2007-10-31, 253 months
- `BWX` (etf): 2007-11-30 to 2008-05-31, 7 months

Recent ETF daily volatility: 3-month 11.3%, 1-year n/a.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
