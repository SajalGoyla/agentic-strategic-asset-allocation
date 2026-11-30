# Emerging Markets (EEM) - historical analysis

As of 2020-01-31; monthly returns from 1989-07-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 18.2% | 17.5% | 0.92 | -7.8% | 0.0% | 0% |
| 3y | 36 | 11.2% | 15.4% | 0.66 | -22.8% | -7.5% | 0% |
| 5y | 60 | 5.0% | 16.1% | 0.32 | -27.7% | -7.5% | 0% |
| 10y | 120 | 2.9% | 18.3% | 0.22 | -32.7% | -7.5% | 0% |
| since_1990 | 360 | 8.0% | 22.5% | 0.34 | -60.4% | -7.5% | 44% |
| full | 366 | 8.7% | 22.5% | 0.36 | -60.4% | -7.5% | 45% |

## Return history sources

- `french:Emerging_5_Factors[Mkt-RF + RF]` (academic_index): 1989-07-31 to 1994-05-31, 59 months
- `VEIEX` (index_fund): 1994-06-30 to 2003-04-30, 107 months
- `EEM` (etf): 2003-05-31 to 2019-12-31, 200 months

Recent ETF daily volatility: 3-month 15.9%, 1-year 15.4%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
