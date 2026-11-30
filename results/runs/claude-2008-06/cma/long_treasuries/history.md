# Long-Term Treasuries (TLT) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 9.5% | 8.3% | 0.78 | -5.1% | -5.1% | 0% |
| 3y | 36 | 3.0% | 8.5% | -0.08 | -9.7% | -5.1% | 0% |
| 5y | 60 | 3.9% | 9.9% | 0.13 | -11.6% | -5.1% | 0% |
| 10y | 120 | 6.5% | 9.7% | 0.35 | -12.9% | -5.1% | 42% |
| since_1990 | 221 | 8.0% | 9.3% | 0.44 | -14.2% | -5.1% | 68% |
| full | 341 | 9.6% | 11.3% | 0.36 | -19.9% | -5.1% | 79% |

## Return history sources

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2008-05-31, 70 months

Recent ETF daily volatility: 3-month 10.3%, 1-year 12.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
