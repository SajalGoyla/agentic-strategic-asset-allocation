# Cash (BIL) - historical analysis

As of 2020-01-31; monthly returns from 1980-01-31 through 2019-12-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 2.0% | 0.1% | -1.87 | 0.0% | 0.0% | 0% |
| 3y | 36 | 1.5% | 0.2% | -1.98 | -0.0% | 0.0% | 0% |
| 5y | 60 | 0.9% | 0.3% | -2.11 | -0.1% | 0.0% | 0% |
| 10y | 120 | 0.4% | 0.2% | -2.06 | -0.4% | 0.0% | 0% |
| since_1990 | 360 | 2.7% | 0.7% | -0.68 | -0.4% | 0.0% | 58% |
| full | 480 | 4.2% | 1.0% | -0.72 | -0.4% | 0.0% | 69% |

## Return history sources

- `crsp:mcti[t30ret]` (index): 1980-01-31 to 2007-05-31, 329 months
- `BIL` (etf): 2007-06-30 to 2019-12-31, 151 months

Recent ETF daily volatility: 3-month 0.2%, 1-year 0.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.
