# REITs (VNQ) - historical analysis

As of 2020-01-31; monthly returns from 1986-12-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 28.9% | 11.8% | 2.05 | -1.3% | -0.5% | 0% |
| 3y | 36 | 8.3% | 12.2% | 0.59 | -11.7% | -0.5% | 0% |
| 5y | 60 | 7.2% | 13.8% | 0.50 | -14.9% | -0.5% | 0% |
| 10y | 120 | 12.0% | 15.3% | 0.78 | -17.4% | -0.5% | 0% |
| since_1990 | 360 | 10.6% | 18.3% | 0.50 | -68.3% | -0.5% | 49% |
| full | 397 | 10.1% | 17.7% | 0.46 | -68.3% | -0.5% | 54% |

## Return history sources

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2019-12-31, 183 months

Recent ETF daily volatility: 3-month 11.7%, 1-year 11.8%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
