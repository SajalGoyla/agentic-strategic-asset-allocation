# Investment-Grade Corporates (LQD) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -1.8% | 4.8% | -0.37 | -5.5% | -1.8% | 0% |
| 3y | 36 | 8.5% | 7.5% | 1.03 | -6.3% | -1.8% | 0% |
| 5y | 60 | 5.7% | 6.3% | 0.74 | -6.3% | -1.8% | 0% |
| 10y | 120 | 4.9% | 5.8% | 0.75 | -6.4% | -1.8% | 0% |
| since_1990 | 384 | 6.3% | 6.3% | 0.60 | -15.1% | -1.8% | 39% |
| full | 504 | 7.4% | 7.0% | 0.48 | -15.1% | -1.8% | 54% |

## Return history sources

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2021-12-31, 233 months

Recent ETF daily volatility: 3-month 7.2%, 1-year 6.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
