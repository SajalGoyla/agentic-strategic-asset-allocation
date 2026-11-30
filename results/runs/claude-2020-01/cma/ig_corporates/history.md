# Investment-Grade Corporates (LQD) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 17.4% | 5.5% | 2.59 | -0.8% | 0.0% | 0% |
| 3y | 36 | 6.5% | 4.8% | 1.02 | -5.5% | 0.0% | 0% |
| 5y | 60 | 4.9% | 5.2% | 0.74 | -5.5% | 0.0% | 0% |
| 10y | 120 | 5.9% | 5.3% | 1.02 | -6.4% | 0.0% | 0% |
| since_1990 | 360 | 6.5% | 6.2% | 0.61 | -15.1% | 0.0% | 42% |
| full | 480 | 7.5% | 7.0% | 0.47 | -15.1% | 0.0% | 56% |

## Return history sources

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2019-12-31, 209 months

Recent ETF daily volatility: 3-month 4.8%, 1-year 4.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
