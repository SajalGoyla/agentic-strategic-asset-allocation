# Cash (BIL) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -0.1% | 0.0% | -4.50 | -0.1% | -0.1% | 0% |
| 3y | 36 | 0.8% | 0.3% | -1.19 | -0.1% | -0.1% | 0% |
| 5y | 60 | 0.9% | 0.3% | -1.57 | -0.1% | -0.1% | 0% |
| 10y | 120 | 0.5% | 0.2% | -1.84 | -0.3% | -0.1% | 0% |
| since_1990 | 384 | 2.5% | 0.7% | -0.69 | -0.4% | -0.1% | 54% |
| full | 504 | 4.0% | 1.0% | -0.72 | -0.4% | -0.1% | 65% |

## Return history sources

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2021-12-31, 175 months

Recent ETF daily volatility: 3-month 0.2%, 1-year 0.1%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
