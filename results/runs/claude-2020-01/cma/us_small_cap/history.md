# US Small Cap (IWM) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 25.4% | 17.9% | 1.24 | -7.9% | 0.0% | 0% |
| 3y | 36 | 8.5% | 16.0% | 0.49 | -22.1% | -2.4% | 0% |
| 5y | 60 | 8.2% | 16.0% | 0.51 | -22.1% | -2.4% | 0% |
| 10y | 120 | 11.8% | 17.0% | 0.71 | -25.1% | -2.4% | 0% |
| since_1990 | 360 | 9.6% | 18.6% | 0.44 | -52.5% | -2.4% | 35% |
| full | 480 | 7.0% | 20.8% | 0.23 | -63.3% | -2.4% | 51% |

## Return history sources

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2019-12-31, 235 months

Recent ETF daily volatility: 3-month 10.6%, 1-year 15.4%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
