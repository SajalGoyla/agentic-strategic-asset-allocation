# USD Emerging Market Debt (EMB) - historical analysis

As of 2008-06-30; monthly returns from 1993-06-30 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 4.5% | 5.4% | 0.24 | -3.4% | 0.0% | 58% |
| 3y | 36 | 9.2% | 5.0% | 0.99 | -3.5% | 0.0% | 86% |
| 5y | 60 | 10.7% | 6.5% | 1.13 | -7.3% | 0.0% | 92% |
| 10y | 120 | 11.3% | 15.9% | 0.56 | -37.0% | 0.0% | 96% |
| since_1990 | 180 | 12.7% | 16.5% | 0.59 | -39.6% | 0.0% | 97% |
| full | 180 | 12.7% | 16.5% | 0.59 | -39.6% | 0.0% | 97% |

## Return history sources

- `FNMIX` (active_fund): 1993-06-30 to 2007-12-31, 175 months
- `EMB` (etf): 2008-01-31 to 2008-05-31, 5 months

Recent ETF daily volatility: 3-month 3.5%, 1-year n/a.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
