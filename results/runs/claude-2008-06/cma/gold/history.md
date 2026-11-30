# Gold (GLD) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 33.4% | 19.1% | 1.45 | -9.9% | -9.1% | 0% |
| 3y | 36 | 28.1% | 16.3% | 1.37 | -9.9% | -9.1% | 0% |
| 5y | 60 | 19.1% | 15.5% | 1.02 | -9.9% | -9.1% | 30% |
| 10y | 120 | 10.8% | 16.7% | 0.50 | -28.5% | -9.1% | 65% |
| since_1990 | 221 | 4.0% | 18.6% | 0.08 | -43.6% | -9.1% | 81% |
| full | 341 | 2.4% | 22.3% | -0.04 | -60.8% | -9.1% | 88% |

## Return history sources

- `worldbank:Gold` (monthly_average_price): 1980-01-31 to 1986-04-30, 76 months
- `crsp:CEF(69251)` (bullion_fund): 1986-05-31 to 2000-08-31, 172 months
- `GC=F` (futures): 2000-09-30 to 2004-11-30, 51 months
- `GLD` (etf): 2004-12-31 to 2008-05-31, 42 months

Recent ETF daily volatility: 3-month 23.5%, 1-year 21.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
