# US Large Cap (SPY) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 31.2% | 12.9% | 2.03 | -6.4% | 0.0% | 0% |
| 3y | 36 | 15.1% | 12.0% | 1.10 | -13.5% | 0.0% | 0% |
| 5y | 60 | 11.6% | 11.9% | 0.89 | -13.5% | 0.0% | 0% |
| 10y | 120 | 13.4% | 12.4% | 1.04 | -16.2% | 0.0% | 0% |
| since_1990 | 360 | 9.8% | 14.2% | 0.54 | -50.8% | 0.0% | 10% |
| full | 480 | 10.8% | 14.9% | 0.48 | -50.8% | 0.0% | 33% |

## Return history sources

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2019-12-31, 323 months

Recent ETF daily volatility: 3-month 8.8%, 1-year 11.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
