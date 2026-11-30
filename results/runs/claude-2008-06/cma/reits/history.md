# REITs (VNQ) - historical analysis

As of 2008-06-30; monthly returns from 1986-12-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -12.1% | 21.3% | -0.65 | -22.2% | -12.1% | 0% |
| 3y | 36 | 10.6% | 16.8% | 0.45 | -26.3% | -16.7% | 0% |
| 5y | 60 | 17.0% | 16.8% | 0.85 | -26.3% | -16.7% | 27% |
| 10y | 120 | 11.7% | 15.2% | 0.58 | -26.3% | -16.7% | 63% |
| since_1990 | 221 | 12.6% | 13.8% | 0.63 | -26.3% | -16.7% | 80% |
| full | 258 | 11.4% | 13.5% | 0.54 | -26.3% | -16.7% | 83% |

## Return history sources

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2008-05-31, 44 months

Recent ETF daily volatility: 3-month 25.2%, 1-year 33.7%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
