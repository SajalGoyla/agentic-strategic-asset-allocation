# REITs (VNQ) - historical analysis

As of 2026-12-03; monthly returns from 1986-12-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 8.1% | 15.8% | 0.33 | -8.6% | -3.0% | 0% |
| 3y | 36 | 9.4% | 15.2% | 0.38 | -9.1% | -3.0% | 0% |
| 5y | 60 | 1.6% | 19.0% | -0.03 | -32.8% | -3.0% | 0% |
| 10y | 120 | 5.8% | 17.6% | 0.27 | -32.8% | -3.0% | 0% |
| since_1990 | 443 | 9.4% | 18.5% | 0.43 | -68.3% | -3.0% | 40% |
| full | 480 | 9.0% | 18.1% | 0.40 | -68.3% | -3.0% | 45% |

## Return history sources

- `FRESX` (active_fund): 1986-12-31 to 1996-05-31, 114 months
- `VGSIX` (index_fund): 1996-06-30 to 2004-09-30, 100 months
- `VNQ` (etf): 2004-10-31 to 2026-11-30, 266 months

Recent ETF daily volatility: 3-month 15.8%, 1-year 14.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
