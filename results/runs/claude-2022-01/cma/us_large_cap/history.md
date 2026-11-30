# US Large Cap (SPY) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 28.7% | 11.1% | 2.34 | -4.7% | 0.0% | 0% |
| 3y | 36 | 26.0% | 17.3% | 1.38 | -19.4% | 0.0% | 0% |
| 5y | 60 | 18.3% | 15.3% | 1.11 | -19.4% | 0.0% | 0% |
| 10y | 120 | 16.4% | 13.0% | 1.19 | -19.4% | 0.0% | 0% |
| since_1990 | 384 | 10.6% | 14.5% | 0.59 | -50.8% | 0.0% | 10% |
| full | 504 | 11.4% | 15.2% | 0.52 | -50.8% | 0.0% | 31% |

## Return history sources

- `french:F-F_Research_Data_Factors[Mkt-RF + RF]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `VFINX` (index_fund): 1980-02-29 to 1993-01-31, 156 months
- `SPY` (etf): 1993-02-28 to 2021-12-31, 347 months

Recent ETF daily volatility: 3-month 16.3%, 1-year 13.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
