# Cash (BIL) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 3.7% | 0.1% | -1.09 | 0.0% | 0.0% | 0% |
| 3y | 36 | 4.4% | 0.2% | -0.37 | 0.0% | 0.0% | 0% |
| 5y | 60 | 3.8% | 0.5% | -1.21 | -0.0% | 0.0% | 0% |
| 10y | 120 | 2.4% | 0.6% | -1.37 | -0.2% | 0.0% | 0% |
| since_1990 | 443 | 2.7% | 0.7% | -0.75 | -0.4% | 0.0% | 47% |
| full | 563 | 4.0% | 1.0% | -0.75 | -0.4% | 0.0% | 58% |

## Return history sources

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2026-11-30, 234 months

Recent ETF daily volatility: 3-month 0.7%, 1-year 0.4%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
