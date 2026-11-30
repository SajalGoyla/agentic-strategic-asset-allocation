# REITs (VNQ) - historical analysis

As of 2022-01-31; monthly returns from 1986-12-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 40.5% | 15.1% | 2.35 | -5.7% | 0.0% | 0% |
| 3y | 36 | 20.0% | 18.9% | 1.02 | -25.1% | 0.0% | 0% |
| 5y | 60 | 11.2% | 16.6% | 0.66 | -25.1% | 0.0% | 0% |
| 10y | 120 | 11.5% | 15.5% | 0.75 | -25.1% | 0.0% | 0% |
| since_1990 | 384 | 11.0% | 18.5% | 0.52 | -68.3% | 0.0% | 46% |
| full | 421 | 10.4% | 18.0% | 0.48 | -68.3% | 0.0% | 51% |

## Return history sources

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2021-12-31, 207 months

Recent ETF daily volatility: 3-month 18.1%, 1-year 14.9%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
