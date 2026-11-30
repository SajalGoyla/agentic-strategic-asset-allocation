# International Developed (EFA) - historical analysis

As of 2008-06-30; monthly returns from 1983-02-28 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -2.9% | 13.5% | -0.39 | -14.7% | -8.6% | 0% |
| 3y | 36 | 16.6% | 10.9% | 1.11 | -14.7% | -8.6% | 0% |
| 5y | 60 | 19.0% | 10.8% | 1.39 | -14.7% | -8.6% | 0% |
| 10y | 120 | 6.7% | 14.6% | 0.28 | -46.6% | -8.6% | 32% |
| since_1990 | 221 | 6.9% | 14.3% | 0.26 | -46.6% | -8.6% | 63% |
| full | 304 | 12.0% | 14.7% | 0.51 | -46.6% | -8.6% | 73% |

## Return history sources

- `crsp_fund:RINSX` (active_fund): 1983-02-28 to 2001-08-31, 223 months
- `EFA` (etf): 2001-09-30 to 2008-05-31, 81 months

Recent ETF daily volatility: 3-month 16.7%, 1-year 21.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
