# Long-Term Treasuries (TLT) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 14.1% | 15.1% | 0.81 | -7.2% | -7.2% | 0% |
| 3y | 36 | 7.0% | 10.8% | 0.53 | -8.7% | -7.2% | 0% |
| 5y | 60 | 4.0% | 12.1% | 0.30 | -15.1% | -7.2% | 0% |
| 10y | 120 | 7.2% | 12.7% | 0.57 | -18.2% | -7.2% | 0% |
| since_1990 | 360 | 7.5% | 11.4% | 0.45 | -21.8% | -7.2% | 42% |
| full | 480 | 8.8% | 12.2% | 0.40 | -21.8% | -7.2% | 56% |

## Return history sources

- `crsp:mcti[b20ret/b30ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `TLT` (etf): 2002-08-31 to 2019-12-31, 209 months

Recent ETF daily volatility: 3-month 13.1%, 1-year 12.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
