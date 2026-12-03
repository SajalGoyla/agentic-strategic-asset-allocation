# US Large Cap (SPY) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 8.4% | 13.9% | 0.38 | -5.8% | -4.2% | 0% |
| 3y | 36 | 18.5% | 11.8% | 1.14 | -7.6% | -4.2% | 0% |
| 5y | 60 | 11.5% | 15.6% | 0.53 | -23.9% | -4.2% | 0% |
| 10y | 120 | 14.6% | 15.4% | 0.81 | -23.9% | -4.2% | 0% |
| since_1990 | 443 | 10.6% | 14.7% | 0.58 | -50.8% | -4.2% | 8% |
| full | 563 | 11.3% | 15.2% | 0.52 | -50.8% | -4.2% | 28% |

## Return history sources

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2026-11-30, 406 months

Recent ETF daily volatility: 3-month 19.8%, 1-year 15.0%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
