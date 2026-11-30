# Short-Term Treasuries (SHY) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 7.5% | 2.6% | 1.70 | -1.2% | -1.2% | 0% |
| 3y | 36 | 4.6% | 1.8% | 0.32 | -1.2% | -1.2% | 0% |
| 5y | 60 | 3.3% | 1.8% | 0.14 | -1.2% | -1.2% | 0% |
| 10y | 120 | 4.8% | 1.9% | 0.75 | -1.2% | -1.2% | 42% |
| since_1990 | 221 | 5.8% | 1.9% | 0.88 | -1.6% | -1.2% | 68% |
| full | 341 | 7.7% | 3.4% | 0.55 | -3.7% | -1.2% | 79% |

## Return history sources

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2008-05-31, 70 months

Recent ETF daily volatility: 3-month 2.6%, 1-year 2.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
