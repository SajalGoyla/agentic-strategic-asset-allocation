# US Large Cap (SPY) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -6.7% | 11.1% | -0.85 | -13.8% | -8.3% | 0% |
| 3y | 36 | 7.5% | 8.9% | 0.41 | -13.8% | -8.3% | 0% |
| 5y | 60 | 9.6% | 8.5% | 0.78 | -13.8% | -8.3% | 0% |
| 10y | 120 | 4.1% | 14.7% | 0.12 | -44.7% | -8.3% | 0% |
| since_1990 | 221 | 9.9% | 13.7% | 0.46 | -44.7% | -8.3% | 17% |
| full | 341 | 11.3% | 14.9% | 0.41 | -44.7% | -8.3% | 46% |

## Return history sources

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2008-05-31, 184 months

Recent ETF daily volatility: 3-month 16.1%, 1-year 19.7%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
