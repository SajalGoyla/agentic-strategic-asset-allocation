# Emerging Markets (EEM) - historical analysis

As of 2022-01-31; monthly returns from 1989-07-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -3.6% | 10.1% | -0.32 | -11.4% | -10.1% | 0% |
| 3y | 36 | 10.1% | 18.4% | 0.57 | -23.9% | -10.1% | 0% |
| 5y | 60 | 9.2% | 16.9% | 0.54 | -29.7% | -10.1% | 0% |
| 10y | 120 | 4.7% | 16.5% | 0.33 | -30.2% | -10.1% | 0% |
| since_1990 | 384 | 7.9% | 22.3% | 0.34 | -60.4% | -10.1% | 42% |
| full | 390 | 8.6% | 22.3% | 0.36 | -60.4% | -10.1% | 43% |

## Return history sources

- `french:Emerging_5_Factors[Mkt-RF + RF]` (academic_index): 1989-07-31 to 1994-05-31, 59 months
- `VEIEX` (index_fund): 1994-06-30 to 2003-04-30, 107 months
- `EEM` (etf): 2003-05-31 to 2021-12-31, 224 months

Recent ETF daily volatility: 3-month 17.3%, 1-year 17.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
