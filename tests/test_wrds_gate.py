"""The gate that decides whether a run may proceed without licensed WRDS data."""

from __future__ import annotations

from datetime import date

import pytest

from saa.data import wrds_gate
from saa.data.wrds_gate import (
    WrdsStatus,
    gate_message,
    public_only_banner,
    require_wrds,
)


def test_no_wrds_proceeds_without_touching_the_network(monkeypatch):
    """--no-wrds must not attempt a connection: a machine with no credentials would hang."""

    def explode(*_args, **_kwargs):
        raise AssertionError("check_wrds must not run when --no-wrds is given")

    monkeypatch.setattr(wrds_gate, "check_wrds", explode)
    may_proceed, status = require_wrds(True)
    assert may_proceed is True
    assert status.available is False
    assert "--no-wrds" in status.problem


def test_a_reachable_wrds_lets_the_run_through(monkeypatch):
    monkeypatch.setattr(wrds_gate, "check_wrds", lambda **_: WrdsStatus(True))
    may_proceed, status = require_wrds(False)
    assert may_proceed is True
    assert status.available is True


def test_an_unreachable_wrds_stops_the_run(monkeypatch):
    monkeypatch.setattr(
        wrds_gate, "check_wrds", lambda **_: WrdsStatus(False, "no password supplied")
    )
    may_proceed, status = require_wrds(False)
    assert may_proceed is False
    assert status.problem == "no password supplied"


def test_the_refusal_names_the_cause_and_both_ways_out():
    message = gate_message(WrdsStatus(False, "WRDS_USERNAME is not set in .env"))
    assert "WRDS_USERNAME is not set in .env" in message
    assert "saa-data wrds-login" in message  # how to authenticate
    assert "--no-wrds" in message  # how to proceed anyway
    assert "run the same command again" in message.lower()


def test_credentials_missing_is_reported_without_a_connection(monkeypatch):
    """A missing username is answered from the environment, not by dialling Wharton."""

    monkeypatch.setattr(wrds_gate, "_ensure_env_loaded", lambda: None)
    monkeypatch.setattr(wrds_gate, "credentials_problem", lambda: "WRDS_USERNAME is not set")

    def explode(*_args, **_kwargs):
        raise AssertionError("must not connect when credentials are plainly absent")

    monkeypatch.setattr(wrds_gate, "WrdsClient", explode)
    status = wrds_gate.check_wrds()
    assert status.available is False
    assert status.problem == "WRDS_USERNAME is not set"


def test_a_refused_connection_counts_as_unavailable(monkeypatch):
    monkeypatch.setattr(wrds_gate, "_ensure_env_loaded", lambda: None)
    monkeypatch.setattr(wrds_gate, "credentials_problem", lambda: None)

    def refuse(**_kwargs):
        raise RuntimeError("fe_sendauth: no password supplied\nsecond line dropped")

    monkeypatch.setattr(wrds_gate, "WrdsClient", refuse)
    status = wrds_gate.check_wrds()
    assert status.available is False
    assert status.problem == "fe_sendauth: no password supplied"


def test_the_banner_says_licensed_data_is_left_out():
    assert "public sources only" in public_only_banner()


@pytest.mark.parametrize("available,expected", [(True, "reachable"), (False, "unavailable")])
def test_status_summarises_itself(available, expected):
    assert expected in WrdsStatus(available, "why").summary


def test_a_backtest_child_run_does_not_re_check_wrds(monkeypatch, tmp_path):
    """The parent gates once; each child would otherwise pay a connection timeout per date."""
    from saa import backtest

    captured = {}

    class _Proc:
        returncode = 0

    def fake_run(cmd, **_kwargs):
        captured["cmd"] = cmd
        return _Proc()

    monkeypatch.setattr(backtest.subprocess, "run", fake_run)
    monkeypatch.setattr(backtest, "runs_dir", lambda _name: tmp_path)

    backtest.run_one("demo", date(2020, 1, 31))

    assert "--no-wrds" in captured["cmd"]
    assert "--no-llm" in captured["cmd"]
