# Intermediate Treasuries (IEF) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 11.4% | 6.7% | 1.20 | -4.2% | -4.2% | 0% |
| 3y | 36 | 4.5% | 5.3% | 0.11 | -4.2% | -4.2% | 0% |
| 5y | 60 | 4.3% | 6.2% | 0.23 | -5.7% | -4.2% | 0% |
| 10y | 120 | 6.3% | 6.3% | 0.46 | -7.6% | -4.2% | 42% |
| since_1990 | 221 | 7.5% | 6.0% | 0.56 | -7.9% | -4.2% | 68% |
| full | 341 | 9.1% | 7.7% | 0.43 | -12.0% | -4.2% | 79% |

## Return history sources

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2008-05-31, 70 months

Recent ETF daily volatility: 3-month 7.3%, 1-year 8.1%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
