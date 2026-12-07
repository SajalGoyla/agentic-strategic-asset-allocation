# Emerging Markets (EEM) - historical analysis

As of 2026-12-03; monthly returns from 1989-07-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 12.2% | 23.9% | 0.44 | -12.6% | -12.6% | 0% |
| 3y | 36 | 17.5% | 15.9% | 0.83 | -12.6% | -12.6% | 0% |
| 5y | 60 | 6.6% | 18.1% | 0.23 | -29.4% | -12.6% | 0% |
| 10y | 120 | 7.7% | 17.4% | 0.37 | -36.5% | -12.6% | 0% |
| since_1990 | 443 | 7.7% | 21.8% | 0.32 | -60.4% | -12.6% | 36% |
| full | 449 | 8.3% | 21.8% | 0.35 | -60.4% | -12.6% | 37% |

## Return history sources

- `french:Emerging_5_Factors[Mkt-RF + RF]` (academic_index): 1989-07-31 to 1994-05-31, 59 months
- `VEIEX` (index_fund): 1994-06-30 to 2003-04-30, 107 months
- `EEM` (etf): 2003-05-31 to 2026-11-30, 283 months

Recent ETF daily volatility: 3-month 32.2%, 1-year 28.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
