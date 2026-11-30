# US Value (IWD) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 26.1% | 13.4% | 1.66 | -6.4% | 0.0% | 0% |
| 3y | 36 | 9.4% | 11.9% | 0.68 | -11.8% | 0.0% | 0% |
| 5y | 60 | 8.1% | 11.9% | 0.63 | -11.8% | 0.0% | 0% |
| 10y | 120 | 11.6% | 12.7% | 0.89 | -18.8% | 0.0% | 0% |
| since_1990 | 360 | 9.7% | 14.2% | 0.54 | -55.4% | 0.0% | 35% |
| full | 480 | 12.3% | 14.4% | 0.59 | -55.4% | 0.0% | 51% |

## Return history sources

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2019-12-31, 235 months

Recent ETF daily volatility: 3-month 8.4%, 1-year 11.1%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
