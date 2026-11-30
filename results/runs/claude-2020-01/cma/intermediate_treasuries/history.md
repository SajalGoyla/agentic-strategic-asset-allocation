# Intermediate Treasuries (IEF) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 8.0% | 5.9% | 0.99 | -2.6% | -2.6% | 0% |
| 3y | 36 | 3.8% | 4.6% | 0.49 | -4.9% | -2.6% | 0% |
| 5y | 60 | 2.8% | 5.4% | 0.35 | -7.2% | -2.6% | 0% |
| 10y | 120 | 4.4% | 5.6% | 0.70 | -7.6% | -2.6% | 0% |
| since_1990 | 360 | 6.3% | 6.2% | 0.59 | -7.9% | -2.6% | 42% |
| full | 480 | 7.8% | 7.4% | 0.49 | -12.0% | -2.6% | 56% |

## Return history sources

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2019-12-31, 209 months

Recent ETF daily volatility: 3-month 5.6%, 1-year 5.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
