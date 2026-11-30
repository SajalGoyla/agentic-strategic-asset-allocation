# Short-Term Treasuries (SHY) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -0.7% | 0.5% | -1.63 | -0.7% | -0.7% | 0% |
| 3y | 36 | 1.9% | 1.2% | 0.96 | -0.7% | -0.7% | 0% |
| 5y | 60 | 1.5% | 1.1% | 0.41 | -0.9% | -0.7% | 0% |
| 10y | 120 | 1.0% | 0.9% | 0.43 | -0.9% | -0.7% | 0% |
| since_1990 | 384 | 3.9% | 1.7% | 0.84 | -1.6% | -0.7% | 39% |
| full | 504 | 5.6% | 2.9% | 0.54 | -3.7% | -0.7% | 54% |

## Return history sources

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2021-12-31, 233 months

Recent ETF daily volatility: 3-month 1.2%, 1-year 0.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
