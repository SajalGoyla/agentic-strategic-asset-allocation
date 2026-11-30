# US Small Cap (IWM) - historical analysis

As of 2022-01-31; monthly returns from 1980-01-31 through 2021-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 14.5% | 11.5% | 1.23 | -4.6% | -2.4% | 0% |
| 3y | 36 | 19.9% | 23.6% | 0.85 | -30.6% | -2.4% | 0% |
| 5y | 60 | 11.9% | 20.6% | 0.60 | -32.3% | -2.4% | 0% |
| 10y | 120 | 13.2% | 17.8% | 0.76 | -32.3% | -2.4% | 0% |
| since_1990 | 384 | 10.1% | 19.2% | 0.47 | -52.5% | -2.4% | 33% |
| full | 504 | 7.5% | 21.1% | 0.26 | -63.3% | -2.4% | 49% |

## Return history sources

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2021-12-31, 259 months

Recent ETF daily volatility: 3-month 25.0%, 1-year 22.3%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
