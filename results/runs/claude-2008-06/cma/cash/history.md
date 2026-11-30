# Cash (BIL) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 3.3% | 0.6% | 0.30 | -0.1% | 0.0% | 0% |
| 3y | 36 | 4.1% | 0.4% | 0.12 | -0.1% | 0.0% | 67% |
| 5y | 60 | 3.0% | 0.5% | -0.21 | -0.1% | 0.0% | 80% |
| 10y | 120 | 3.4% | 0.5% | -0.44 | -0.1% | 0.0% | 90% |
| since_1990 | 221 | 4.1% | 0.5% | -0.77 | -0.1% | 0.0% | 95% |
| full | 341 | 5.7% | 0.9% | -0.75 | -0.1% | 0.0% | 96% |

## Return history sources

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2008-05-31, 12 months

Recent ETF daily volatility: 3-month 0.7%, 1-year 0.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
