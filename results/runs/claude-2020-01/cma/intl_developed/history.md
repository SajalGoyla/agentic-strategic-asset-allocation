# International Developed (EFA) - historical analysis

As of 2020-01-31; monthly returns from 1983-02-28 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 22.0% | 11.6% | 1.60 | -5.0% | 0.0% | 0% |
| 3y | 36 | 9.6% | 11.1% | 0.73 | -17.9% | 0.0% | 0% |
| 5y | 60 | 5.7% | 11.9% | 0.44 | -17.9% | 0.0% | 0% |
| 10y | 120 | 5.4% | 14.7% | 0.40 | -23.2% | 0.0% | 0% |
| since_1990 | 360 | 5.1% | 15.9% | 0.22 | -57.4% | 0.0% | 39% |
| full | 443 | 8.9% | 15.9% | 0.39 | -57.4% | 0.0% | 50% |

## Return history sources

- `crsp_fund:RINSX` (active_fund): 1983-02-28 to 2001-08-31, 223 months
- `EFA` (etf): 2001-09-30 to 2019-12-31, 220 months

Recent ETF daily volatility: 3-month 9.5%, 1-year 11.0%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
