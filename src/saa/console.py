"""Console set-up shared by every CLI entry point."""

from __future__ import annotations

import sys


def utf8_output() -> None:
    """Write UTF-8 to stdout and stderr whatever the console's code page.

    The reports contain characters such as "Δ" and "−". A Windows console, or a pipe on Windows,
    defaults to cp1252 and raises on them, which once ended a paid stage after its calls were made.
    """
    for stream in (sys.stdout, sys.stderr):
        reconfigure = getattr(stream, "reconfigure", None)
        if reconfigure is not None:
            reconfigure(encoding="utf-8", errors="replace")
