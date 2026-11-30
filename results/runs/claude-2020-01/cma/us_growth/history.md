# US Growth (IWF) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 35.9% | 13.2% | 2.26 | -6.3% | 0.0% | 0% |
| 3y | 36 | 20.2% | 13.1% | 1.36 | -15.8% | 0.0% | 0% |
| 5y | 60 | 14.4% | 12.8% | 1.04 | -15.8% | 0.0% | 0% |
| 10y | 120 | 15.0% | 13.1% | 1.09 | -15.8% | 0.0% | 0% |
| since_1990 | 360 | 9.9% | 16.1% | 0.50 | -61.9% | 0.0% | 35% |
| full | 480 | 11.4% | 16.7% | 0.48 | -61.9% | 0.0% | 51% |

## Return history sources

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2019-12-31, 235 months

Recent ETF daily volatility: 3-month 9.7%, 1-year 13.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
