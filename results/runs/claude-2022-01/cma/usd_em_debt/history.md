# USD Emerging Market Debt (EMB) - historical analysis

As of 2022-01-31; monthly returns from 1993-06-30 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -2.2% | 6.3% | -0.34 | -5.5% | -2.2% | 0% |
| 3y | 36 | 6.0% | 11.9% | 0.48 | -16.0% | -2.2% | 0% |
| 5y | 60 | 4.4% | 9.8% | 0.38 | -16.0% | -2.2% | 0% |
| 10y | 120 | 4.6% | 8.6% | 0.49 | -16.0% | -2.2% | 0% |
| since_1990 | 343 | 9.2% | 14.5% | 0.53 | -39.6% | -2.2% | 51% |
| full | 343 | 9.2% | 14.5% | 0.53 | -39.6% | -2.2% | 51% |

## Return history sources

- `FNMIX` (active_fund): 1993-06-30 to 2007-12-31, 175 months
- `EMB` (etf): 2008-01-31 to 2021-12-31, 168 months

Recent ETF daily volatility: 3-month 7.9%, 1-year 7.1%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
