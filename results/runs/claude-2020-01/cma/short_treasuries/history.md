# Short-Term Treasuries (SHY) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 3.4% | 1.1% | 1.19 | -0.1% | 0.0% | 0% |
| 3y | 36 | 1.7% | 1.0% | 0.07 | -0.9% | 0.0% | 0% |
| 5y | 60 | 1.3% | 1.0% | 0.24 | -0.9% | 0.0% | 0% |
| 10y | 120 | 1.1% | 0.8% | 0.65 | -0.9% | 0.0% | 0% |
| since_1990 | 360 | 4.1% | 1.7% | 0.84 | -1.6% | 0.0% | 42% |
| full | 480 | 5.8% | 3.0% | 0.54 | -3.7% | 0.0% | 56% |

## Return history sources

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2019-12-31, 209 months

Recent ETF daily volatility: 3-month 0.9%, 1-year 1.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
