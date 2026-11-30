# Gold (GLD) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -4.1% | 14.9% | -0.22 | -10.3% | -4.2% | 0% |
| 3y | 36 | 12.1% | 14.9% | 0.79 | -13.7% | -7.8% | 0% |
| 5y | 60 | 9.3% | 12.8% | 0.68 | -13.7% | -7.8% | 0% |
| 10y | 120 | 1.2% | 15.1% | 0.11 | -41.0% | -7.8% | 0% |
| since_1990 | 384 | 4.4% | 18.1% | 0.19 | -43.6% | -7.8% | 47% |
| full | 504 | 3.3% | 20.8% | 0.06 | -60.8% | -7.8% | 59% |

## Return history sources

- `worldbank:Gold` (monthly_average_price): 1980-01-31 to 1986-04-30, 76 months
- `crsp:CEF(69251)` (bullion_fund): 1986-05-31 to 2000-08-31, 172 months
- `GC=F` (futures): 2000-09-30 to 2004-11-30, 51 months
- `GLD` (etf): 2004-12-31 to 2021-12-31, 205 months

Recent ETF daily volatility: 3-month 12.0%, 1-year 13.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
