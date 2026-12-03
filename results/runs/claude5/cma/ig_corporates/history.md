# Investment-Grade Corporates (LQD) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -2.6% | 5.7% | -1.08 | -6.0% | -3.5% | 0% |
| 3y | 36 | 3.8% | 6.5% | -0.05 | -6.0% | -3.5% | 0% |
| 5y | 60 | -0.8% | 9.9% | -0.44 | -21.9% | -4.2% | 0% |
| 10y | 120 | 2.4% | 8.3% | 0.03 | -23.3% | -5.9% | 0% |
| since_1990 | 443 | 5.3% | 6.9% | 0.39 | -23.3% | -5.9% | 34% |
| full | 563 | 6.5% | 7.4% | 0.35 | -23.3% | -5.9% | 48% |

## Return history sources

- `crsp_fund:ACCBX` (active_fund): 1980-01-31 to 2002-07-31, 271 months
- `LQD` (etf): 2002-08-31 to 2026-11-30, 292 months

Recent ETF daily volatility: 3-month 6.7%, 1-year 5.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
