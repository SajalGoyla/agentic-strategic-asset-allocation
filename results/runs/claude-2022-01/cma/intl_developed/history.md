# International Developed (EFA) - historical analysis

As of 2022-01-31; monthly returns from 1983-02-28 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 11.4% | 9.7% | 1.16 | -4.7% | -0.5% | 0% |
| 3y | 36 | 13.5% | 16.8% | 0.79 | -23.0% | -0.5% | 0% |
| 5y | 60 | 9.5% | 14.6% | 0.62 | -23.0% | -0.5% | 0% |
| 10y | 120 | 7.9% | 13.9% | 0.58 | -23.0% | -0.5% | 0% |
| since_1990 | 384 | 5.4% | 16.1% | 0.25 | -57.4% | -0.5% | 36% |
| full | 467 | 8.9% | 16.1% | 0.40 | -57.4% | -0.5% | 48% |

## Return history sources

- `crsp_fund:RINSX` (active_fund): 1983-02-28 to 2001-08-31, 223 months
- `EFA` (etf): 2001-09-30 to 2021-12-31, 244 months

Recent ETF daily volatility: 3-month 13.2%, 1-year 12.5%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
