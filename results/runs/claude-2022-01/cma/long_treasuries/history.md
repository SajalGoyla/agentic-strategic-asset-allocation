# Long-Term Treasuries (TLT) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -4.6% | 12.3% | -0.33 | -13.9% | -4.6% | 0% |
| 3y | 36 | 8.8% | 13.8% | 0.62 | -20.1% | -11.4% | 0% |
| 5y | 60 | 6.7% | 11.8% | 0.52 | -20.1% | -11.4% | 0% |
| 10y | 120 | 4.5% | 12.1% | 0.38 | -20.1% | -11.4% | 0% |
| since_1990 | 384 | 7.4% | 11.6% | 0.46 | -21.8% | -11.4% | 39% |
| full | 504 | 8.6% | 12.2% | 0.41 | -21.8% | -11.4% | 54% |

## Return history sources

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2021-12-31, 233 months

Recent ETF daily volatility: 3-month 16.5%, 1-year 14.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
