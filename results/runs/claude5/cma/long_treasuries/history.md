# Long-Term Treasuries (TLT) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -5.4% | 11.8% | -0.73 | -12.1% | -7.1% | 0% |
| 3y | 36 | 0.4% | 12.2% | -0.26 | -13.4% | -8.5% | 0% |
| 5y | 60 | -8.4% | 14.7% | -0.79 | -42.0% | -35.5% | 0% |
| 10y | 120 | -1.0% | 13.4% | -0.19 | -47.6% | -41.7% | 0% |
| since_1990 | 443 | 5.2% | 12.1% | 0.25 | -47.6% | -41.7% | 34% |
| full | 563 | 6.8% | 12.6% | 0.26 | -47.6% | -41.7% | 48% |

## Return history sources

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2026-11-30, 292 months

Recent ETF daily volatility: 3-month 11.8%, 1-year 10.0%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
