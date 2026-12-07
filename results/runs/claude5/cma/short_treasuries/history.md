# Short-Term Treasuries (SHY) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 1.7% | 1.3% | -1.52 | -0.5% | 0.0% | 0% |
| 3y | 36 | 3.8% | 1.6% | -0.37 | -0.6% | 0.0% | 0% |
| 5y | 60 | 2.0% | 2.1% | -0.95 | -4.9% | 0.0% | 0% |
| 10y | 120 | 1.8% | 1.6% | -0.45 | -5.4% | 0.0% | 0% |
| since_1990 | 443 | 3.6% | 1.8% | 0.53 | -5.4% | 0.0% | 34% |
| full | 563 | 5.2% | 2.9% | 0.42 | -5.4% | 0.0% | 48% |

## Return history sources

- `crsp:mcti[b2ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `SHY` (etf): 2002-08-31 to 2026-11-30, 292 months

Recent ETF daily volatility: 3-month 2.0%, 1-year 1.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
