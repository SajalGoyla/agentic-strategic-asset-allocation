# USD Emerging Market Debt (EMB) - historical analysis

As of 2020-01-31; monthly returns from 1993-06-30 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 15.5% | 6.1% | 2.06 | -1.5% | 0.0% | 0% |
| 3y | 36 | 6.4% | 5.8% | 0.82 | -7.2% | 0.0% | 0% |
| 5y | 60 | 5.9% | 6.0% | 0.81 | -7.2% | 0.0% | 0% |
| 10y | 120 | 6.1% | 7.0% | 0.80 | -11.3% | 0.0% | 0% |
| since_1990 | 319 | 9.8% | 14.5% | 0.56 | -39.6% | 0.0% | 55% |
| full | 319 | 9.8% | 14.5% | 0.56 | -39.6% | 0.0% | 55% |

## Return history sources

- `FNMIX` (active_fund): 1993-06-30 to 2007-12-31, 175 months
- `EMB` (etf): 2008-01-31 to 2019-12-31, 144 months

Recent ETF daily volatility: 3-month 4.2%, 1-year 5.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
