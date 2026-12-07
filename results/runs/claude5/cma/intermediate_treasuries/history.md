# Intermediate Treasuries (IEF) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -2.2% | 6.1% | -0.94 | -6.7% | -3.6% | 0% |
| 3y | 36 | 3.1% | 6.3% | -0.16 | -6.7% | -3.6% | 0% |
| 5y | 60 | -1.5% | 7.8% | -0.67 | -19.4% | -7.5% | 0% |
| 10y | 120 | 1.0% | 6.5% | -0.19 | -23.2% | -11.8% | 0% |
| since_1990 | 443 | 5.1% | 6.4% | 0.38 | -23.2% | -11.8% | 34% |
| full | 563 | 6.6% | 7.4% | 0.36 | -23.2% | -11.8% | 48% |

## Return history sources

- `crsp:mcti[b7ret/b10ret]` (index): 1980-01-31 to 2002-07-31, 271 months
- `IEF` (etf): 2002-08-31 to 2026-11-30, 292 months

Recent ETF daily volatility: 3-month 6.7%, 1-year 5.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
