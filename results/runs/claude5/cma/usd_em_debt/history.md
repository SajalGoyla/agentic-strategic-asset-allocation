# USD Emerging Market Debt (EMB) - historical analysis

As of 2026-12-03; monthly returns from 1993-06-30 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -1.1% | 6.8% | -0.67 | -4.6% | -3.7% | 0% |
| 3y | 36 | 7.4% | 6.6% | 0.46 | -4.6% | -3.7% | 0% |
| 5y | 60 | 1.7% | 10.4% | -0.16 | -25.1% | -3.7% | 0% |
| 10y | 120 | 3.0% | 10.0% | 0.10 | -26.7% | -3.7% | 0% |
| since_1990 | 402 | 8.0% | 14.0% | 0.45 | -39.6% | -3.7% | 44% |
| full | 402 | 8.0% | 14.0% | 0.45 | -39.6% | -3.7% | 44% |

## Return history sources

- `FNMIX` (active_fund): 1993-06-30 to 2007-12-31, 175 months
- `EMB` (etf): 2008-01-31 to 2026-11-30, 227 months

Recent ETF daily volatility: 3-month 7.0%, 1-year 6.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
