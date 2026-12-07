# Gold (GLD) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -14.4% | 27.9% | -0.56 | -31.3% | -31.3% | 0% |
| 3y | 36 | 20.7% | 20.0% | 0.83 | -31.3% | -31.3% | 0% |
| 5y | 60 | 14.9% | 17.9% | 0.66 | -31.3% | -31.3% | 0% |
| 10y | 120 | 11.5% | 15.5% | 0.62 | -31.3% | -31.3% | 0% |
| since_1990 | 443 | 5.7% | 18.1% | 0.25 | -43.6% | -31.3% | 40% |
| full | 563 | 4.4% | 20.5% | 0.11 | -60.8% | -31.3% | 53% |

## Return history sources

- `worldbank:Gold` (monthly_average_price): 1980-01-31 to 1986-04-30, 76 months
- `crsp:CEF(69251)` (bullion_fund): 1986-05-31 to 2000-08-31, 172 months
- `GC=F` (futures): 2000-09-30 to 2004-11-30, 51 months
- `GLD` (etf): 2004-12-31 to 2026-11-30, 264 months

Recent ETF daily volatility: 3-month 25.5%, 1-year 29.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
