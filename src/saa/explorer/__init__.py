"""The pipeline explorer: an interactive view of the architecture and every run's results.

`saa-explorer` serves it locally and rebuilds its data from `results/` on every request, so a
new `saa-run` appears without restarting anything; `saa-explorer export` writes a static copy.
"""

from saa.explorer.bundle import backtests_bundle, list_runs, run_bundle

__all__ = ["backtests_bundle", "list_runs", "run_bundle"]
