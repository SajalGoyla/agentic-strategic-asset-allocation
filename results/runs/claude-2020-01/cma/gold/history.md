# Gold (GLD) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 17.9% | 13.1% | 1.16 | -4.1% | -0.6% | 0% |
| 3y | 36 | 9.2% | 10.4% | 0.74 | -11.7% | -0.6% | 0% |
| 5y | 60 | 4.7% | 13.9% | 0.32 | -17.8% | -0.6% | 0% |
| 10y | 120 | 2.9% | 16.2% | 0.22 | -42.9% | -19.6% | 0% |
| since_1990 | 360 | 4.1% | 18.3% | 0.16 | -43.6% | -19.6% | 50% |
| full | 480 | 3.0% | 21.0% | 0.04 | -60.8% | -19.6% | 62% |

## Return history sources

- `worldbank:Gold` (monthly_average_price): 1980-01-31 to 1986-04-30, 76 months
- `crsp:CEF(69251)` (bullion_fund): 1986-05-31 to 2000-08-31, 172 months
- `GC=F` (futures): 2000-09-30 to 2004-11-30, 51 months
- `GLD` (etf): 2004-12-31 to 2019-12-31, 181 months

Recent ETF daily volatility: 3-month 9.2%, 1-year 11.7%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
