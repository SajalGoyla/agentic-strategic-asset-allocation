# CMA Judge

As of 2008-06-30, regime **recession**

Expected returns in percent, nominal, arithmetic annual.

| asset | range | auto-blend | judge | Δ vs blend | selection | dispersion |
|---|---|---|---|---|---|---|
| us_large_cap | 6.9–11.7 | 8.59 | 7.85 | -0.74 | custom_blend | moderate |
| us_small_cap | 7.5–9.9 | 9.01 | 8.64 | -0.37 | custom_blend | tight |
| us_value | 8.9–11.5 | 10.33 | 9.90 | -0.43 | custom_blend | tight |
| us_growth | 5.0–10.1 | 7.77 | 7.30 | -0.47 | custom_blend | moderate |
| intl_developed | 5.3–10.4 | 7.95 | 7.45 | -0.50 | custom_blend | moderate |
| emerging_markets | 10.3–12.1 | 11.35 | 11.08 | -0.27 | custom_blend | tight |
| short_treasuries | 2.7–3.2 | 2.82 | 2.77 | -0.05 | custom_blend | tight |
| intermediate_treasuries | 4.0–5.2 | 4.60 | 4.21 | -0.39 | custom_blend | tight |
| long_treasuries | 5.0–6.2 | 5.36 | 5.25 | -0.11 | custom_blend | tight |
| ig_corporates | 4.2–5.9 | 5.23 | 5.61 | +0.38 | custom_blend | tight |
| hy_corporates | 4.4–7.9 | 6.52 | 6.70 | +0.18 | custom_blend | moderate |
| intl_sovereigns | 3.9–5.3 | 4.39 | 4.07 | -0.32 | custom_blend | tight |
| intl_corporates | 4.6–5.2 | 4.89 | 4.82 | -0.07 | custom_blend | tight |
| reits | 5.3–13.3 | 9.10 | 8.30 | -0.80 | custom_blend | wide |
| gold | 3.2–6.8 | 5.22 | 4.28 | -0.94 | custom_blend | moderate |
| commodities | 6.4–10.0 | 8.46 | 6.95 | -1.51 | custom_blend | moderate |
| cash | 1.6–4.0 | 2.30 | 2.11 | -0.19 | custom_blend | tight |

## Failed

- **usd_em_debt**: 1 validation error for CmaBody
  Value error, usd_em_debt: final CMA 11.31% is outside the candidate range [11.31, 13.02] -- Exhibit 4 makes this a hard constraint on the judge [type=value_error, input_value={'asset_id': 'usd_em_debt....ips_status ratified.")}, input_type=dict]
    For further information visit https://errors.pydantic.dev/2.13/v/value_error
