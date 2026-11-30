# Emerging Markets (EEM) - historical analysis

As of 2008-06-30; monthly returns from 1989-07-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 20.7% | 23.4% | 0.78 | -18.6% | -8.3% | 0% |
| 3y | 36 | 31.7% | 20.1% | 1.28 | -18.6% | -8.3% | 0% |
| 5y | 60 | 33.0% | 19.0% | 1.45 | -18.6% | -8.3% | 0% |
| 10y | 120 | 16.0% | 24.0% | 0.60 | -44.1% | -8.3% | 49% |
| since_1990 | 221 | 12.5% | 22.5% | 0.46 | -54.0% | -8.3% | 72% |
| full | 227 | 13.6% | 22.5% | 0.50 | -54.0% | -8.3% | 73% |

## Return history sources

- `french:Emerging_5_Factors[Mkt-RF + RF]` (academic_index): 1989-07-31 to 1994-05-31, 59 months
- `VEIEX` (index_fund): 1994-06-30 to 2003-04-30, 107 months
- `EEM` (etf): 2003-05-31 to 2008-05-31, 61 months

Recent ETF daily volatility: 3-month 23.4%, 1-year 36.0%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
