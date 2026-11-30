# US Value (IWD) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -12.4% | 10.7% | -1.48 | -15.7% | -12.4% | 0% |
| 3y | 36 | 7.3% | 9.0% | 0.39 | -15.7% | -12.4% | 0% |
| 5y | 60 | 11.3% | 8.9% | 0.92 | -15.7% | -12.4% | 0% |
| 10y | 120 | 6.3% | 13.9% | 0.27 | -27.9% | -12.4% | 20% |
| since_1990 | 221 | 11.0% | 13.3% | 0.55 | -27.9% | -12.4% | 57% |
| full | 341 | 14.2% | 13.8% | 0.62 | -27.9% | -12.4% | 72% |

## Return history sources

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2008-05-31, 96 months

Recent ETF daily volatility: 3-month 16.1%, 1-year 21.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
