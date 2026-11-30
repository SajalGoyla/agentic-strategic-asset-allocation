# Commodities (DBC) - historical analysis

As of 2020-01-31; monthly returns from 1984-02-29 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 11.8% | 13.3% | 0.75 | -7.8% | 0.0% | 0% |
| 3y | 36 | 1.2% | 12.4% | 0.03 | -18.6% | -9.0% | 0% |
| 5y | 60 | -2.3% | 14.9% | -0.15 | -30.9% | -11.0% | 0% |
| 10y | 120 | -4.0% | 16.1% | -0.20 | -60.0% | -48.5% | 0% |
| since_1990 | 360 | 1.4% | 19.1% | 0.03 | -71.1% | -62.8% | 54% |
| full | 431 | 1.1% | 18.3% | -0.04 | -71.1% | -62.8% | 61% |

## Return history sources

- `^SPGSCI` (index): 1984-02-29 to 2006-02-28, 265 months
- `DBC` (etf): 2006-03-31 to 2019-12-31, 166 months

Recent ETF daily volatility: 3-month 12.2%, 1-year 13.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
