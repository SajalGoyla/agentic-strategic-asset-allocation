# Intermediate Treasuries (IEF) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -3.3% | 4.9% | -0.67 | -5.7% | -3.3% | 0% |
| 3y | 36 | 4.7% | 5.7% | 0.71 | -7.5% | -5.2% | 0% |
| 5y | 60 | 3.5% | 5.0% | 0.51 | -7.5% | -5.2% | 0% |
| 10y | 120 | 2.6% | 5.3% | 0.41 | -7.6% | -5.2% | 0% |
| since_1990 | 384 | 6.1% | 6.1% | 0.59 | -7.9% | -5.2% | 39% |
| full | 504 | 7.5% | 7.3% | 0.49 | -12.0% | -5.2% | 54% |

## Return history sources

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2021-12-31, 233 months

Recent ETF daily volatility: 3-month 6.6%, 1-year 5.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
