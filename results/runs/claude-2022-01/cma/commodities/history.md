# Commodities (DBC) - historical analysis

As of 2022-01-31; monthly returns from 1984-02-29 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 41.4% | 17.4% | 2.09 | -8.8% | -2.7% | 0% |
| 3y | 36 | 13.4% | 20.5% | 0.67 | -31.7% | -2.7% | 0% |
| 5y | 60 | 6.2% | 17.6% | 0.37 | -37.8% | -2.7% | 0% |
| 10y | 120 | -2.2% | 16.9% | -0.08 | -61.7% | -27.1% | 0% |
| since_1990 | 384 | 2.1% | 19.4% | 0.07 | -74.6% | -51.5% | 51% |
| full | 455 | 1.7% | 18.6% | 0.01 | -74.6% | -51.5% | 58% |

## Return history sources

- `^SPGSCI` (index): 1984-02-29 to 2006-02-28, 265 months
- `DBC` (etf): 2006-03-31 to 2021-12-31, 190 months

Recent ETF daily volatility: 3-month 20.1%, 1-year 19.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
