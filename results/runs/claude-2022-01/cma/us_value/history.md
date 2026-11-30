# US Value (IWD) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 25.0% | 12.6% | 1.83 | -3.6% | 0.0% | 0% |
| 3y | 36 | 17.4% | 19.3% | 0.89 | -26.7% | 0.0% | 0% |
| 5y | 60 | 11.0% | 16.5% | 0.65 | -26.7% | 0.0% | 0% |
| 10y | 120 | 12.8% | 13.8% | 0.90 | -26.7% | 0.0% | 0% |
| since_1990 | 384 | 9.9% | 14.8% | 0.54 | -55.4% | 0.0% | 33% |
| full | 504 | 12.3% | 14.8% | 0.59 | -55.4% | 0.0% | 49% |

## Return history sources

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2021-12-31, 259 months

Recent ETF daily volatility: 3-month 13.4%, 1-year 12.6%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
