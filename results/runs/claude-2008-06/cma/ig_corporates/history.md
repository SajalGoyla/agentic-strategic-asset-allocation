# Investment-Grade Corporates (LQD) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 2.9% | 5.0% | -0.05 | -2.3% | -2.3% | 0% |
| 3y | 36 | 2.7% | 4.4% | -0.29 | -3.8% | -2.3% | 0% |
| 5y | 60 | 3.3% | 5.7% | 0.07 | -6.0% | -2.3% | 0% |
| 10y | 120 | 4.9% | 5.3% | 0.29 | -6.0% | -2.3% | 42% |
| since_1990 | 221 | 6.7% | 5.0% | 0.52 | -6.4% | -2.3% | 68% |
| full | 341 | 8.2% | 6.6% | 0.36 | -13.6% | -2.3% | 79% |

## Return history sources

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2008-05-31, 70 months

Recent ETF daily volatility: 3-month 6.9%, 1-year 7.7%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
