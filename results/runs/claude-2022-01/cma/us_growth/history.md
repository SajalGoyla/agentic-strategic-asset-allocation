# US Growth (IWF) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 27.4% | 13.8% | 1.83 | -5.6% | 0.0% | 0% |
| 3y | 36 | 33.8% | 18.4% | 1.64 | -16.0% | 0.0% | 0% |
| 5y | 60 | 25.1% | 16.5% | 1.38 | -16.0% | 0.0% | 0% |
| 10y | 120 | 19.6% | 14.0% | 1.31 | -16.0% | 0.0% | 0% |
| since_1990 | 384 | 11.2% | 16.4% | 0.58 | -61.9% | 0.0% | 33% |
| full | 504 | 12.3% | 16.9% | 0.53 | -61.9% | 0.0% | 49% |

## Return history sources

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2021-12-31, 259 months

Recent ETF daily volatility: 3-month 22.7%, 1-year 17.7%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
