"""Whether a run may use licensed WRDS data, and what to tell the user when it cannot.

The licensed CRSP links carry the pre-ETF half of the asset history, so a run built without
them is a different research object from one built with them. Falling through to the public
fallbacks silently would hide that difference in a log line, so the pipeline refuses: either
WRDS authenticates, or the caller says `--no-wrds` and gets a public-only run on purpose.
"""

from __future__ import annotations

import os
from dataclasses import dataclass

from saa.data.wrds_client import WrdsClient, credentials_problem, pgpass_path

SETUP_STEPS = """How to authenticate (one time per machine):

  1. Set your Wharton account name in .env:
         WRDS_USERNAME=<your wrds username>
  2. Save the password, approving the Duo prompt if one appears:
         uv run saa-data wrds-login
  3. Confirm the tables this account can read:
         uv run saa-data wrds-check

Then run the same command again."""


@dataclass(frozen=True)
class WrdsStatus:
    """Whether licensed data is reachable right now, and why not when it is not."""

    available: bool
    problem: str | None = None

    @property
    def summary(self) -> str:
        return "WRDS reachable" if self.available else f"WRDS unavailable: {self.problem}"


def _ensure_env_loaded() -> None:
    """Read .env if nothing has yet.

    `.env` is loaded by `load_config()`, but the gate deliberately runs before the pipeline
    builds any config, so without this the check reads an empty environment and reports a
    missing username on a machine that has one.
    """
    from dotenv import load_dotenv

    from saa.config import PROJECT_ROOT

    load_dotenv(PROJECT_ROOT / ".env")


def check_wrds(connect_timeout: int = 30) -> WrdsStatus:
    """Try a real connection. Credentials present but refused still counts as unavailable."""
    _ensure_env_loaded()
    problem = credentials_problem()
    if problem:
        return WrdsStatus(False, problem)
    try:
        with WrdsClient(connect_timeout=connect_timeout) as client:
            client.query("select 1")
    except Exception as exc:  # noqa: BLE001 - any failure to reach WRDS is the same answer here
        first_line = str(exc).strip().splitlines()[0] if str(exc).strip() else repr(exc)
        return WrdsStatus(False, first_line[:200])
    return WrdsStatus(True)


def gate_message(status: WrdsStatus) -> str:
    """What to print when WRDS is required but unavailable."""
    return "\n".join(
        [
            "",
            "=== This run needs licensed WRDS data, and it is not available.",
            f"    {status.problem}",
            "",
            "    Seven of the eighteen asset histories splice CRSP returns for the years before",
            "    their ETFs existed. Without WRDS those legs fall back to public proxies, which",
            "    shortens the usable history and changes every statistic built on it.",
            "",
            SETUP_STEPS,
            "",
            "    Or, to run deliberately on public data only, pass --no-wrds.",
            "",
        ]
    )


def require_wrds(no_wrds: bool, *, connect_timeout: int = 30) -> tuple[bool, WrdsStatus]:
    """Decide whether the caller may proceed.

    Returns (may_proceed, status). With ``no_wrds`` the answer is always yes and no
    connection is attempted, so a machine with no credentials never waits on a timeout.
    """
    if no_wrds:
        return True, WrdsStatus(False, "--no-wrds: public data only, by request")
    status = check_wrds(connect_timeout=connect_timeout)
    return status.available, status


def public_only_banner() -> str:
    return (
        "=== --no-wrds: building from public sources only.\n"
        "    Licensed CRSP links are left out even where this machine has them, so the\n"
        "    history matches what a clone without WRDS credentials builds."
    )


def credentials_hint() -> str:
    """One line naming where a saved password would live, for diagnostics."""
    _ensure_env_loaded()
    user = os.getenv("WRDS_USERNAME") or "(WRDS_USERNAME unset)"
    return f"WRDS user {user}, password file {pgpass_path()}"
