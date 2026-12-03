# US Value (IWD) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 24.2% | 12.3% | 1.53 | -4.9% | -0.7% | 0% |
| 3y | 36 | 19.8% | 11.7% | 1.25 | -7.9% | -0.7% | 0% |
| 5y | 60 | 12.2% | 14.8% | 0.60 | -17.8% | -0.7% | 0% |
| 10y | 120 | 11.2% | 15.5% | 0.61 | -26.7% | -0.7% | 0% |
| since_1990 | 443 | 10.1% | 14.8% | 0.54 | -55.4% | -0.7% | 28% |
| full | 563 | 12.2% | 14.8% | 0.59 | -55.4% | -0.7% | 44% |

## Return history sources

- `french:6_Portfolios_2x3[BIG HiBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIVAX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWD` (etf): 2000-06-30 to 2026-11-30, 318 months

Recent ETF daily volatility: 3-month 13.4%, 1-year 11.9%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
