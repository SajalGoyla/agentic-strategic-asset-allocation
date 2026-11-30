"""`saa-dashboard`: start the Streamlit app on the tracked results."""

from __future__ import annotations

import sys
from pathlib import Path


def main(argv: list[str] | None = None) -> int:
    try:
        from streamlit.web import cli as stcli
    except ImportError:
        print("the dashboard needs the viz extras: uv sync --extra viz", file=sys.stderr)
        return 1
    app = Path(__file__).with_name("app.py")
    sys.argv = ["streamlit", "run", str(app), *(argv if argv is not None else sys.argv[1:])]
    return stcli.main()


if __name__ == "__main__":
    sys.exit(main())
