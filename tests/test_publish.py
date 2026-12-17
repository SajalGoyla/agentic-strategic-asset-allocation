"""Choosing and publishing the website's runs from the Showcase (decision 85)."""

import json
import shutil
import subprocess
from pathlib import Path

import pytest

from saa.explorer import publish as pub
from saa.explorer.bundle import RUNS


def _run_copy(dst: Path, run: str = "claude4") -> Path:
    if not (RUNS / run).exists():
        pytest.skip(f"{run} not tracked")
    shutil.copytree(RUNS / run, dst / run)
    return dst / run


def test_settings_round_trip_and_keep_unknown_runs_out(tmp_path):
    runs = tmp_path / "runs"
    _run_copy(runs)
    names = tmp_path / "run_names.yaml"
    names.write_text("claude4: October 2026, repeat run\n", encoding="utf-8")
    pub.update_settings({"claude4": {"publish": True}}, runs, names)
    assert pub.load_settings(names)["claude4"] == {
        "name": "October 2026, repeat run",
        "publish": True,
    }
    pub.update_settings({"claude4": {"name": "  "}}, runs, names)  # blank: automatic name again
    assert pub.load_settings(names)["claude4"]["name"] is None
    with pytest.raises(ValueError, match="no run"):
        pub.update_settings({"../etc": {"publish": True}}, runs, names)


def test_unfinished_free_or_odd_runs_cannot_be_published(tmp_path):
    run = _run_copy(tmp_path)
    assert pub.problems(run) == []
    (run / "extract.parquet").write_bytes(b"x")
    assert any("not a run file" in p for p in pub.problems(run))
    (run / "extract.parquet").unlink()
    shutil.rmtree(run / "cio")
    shutil.rmtree(run / "review")
    assert any("did not finish" in p for p in pub.problems(run))


def _git(*args, cwd):
    subprocess.run(["git", *args], cwd=cwd, check=True, capture_output=True)


def test_publishing_sends_the_chosen_runs_as_a_pull_request(tmp_path, monkeypatch):
    if shutil.which("git") is None:
        pytest.skip("git not installed")
    origin = tmp_path / "origin.git"
    _git("init", "--bare", "-b", "main", str(origin), cwd=tmp_path)
    repo = tmp_path / "repo"
    _git("clone", str(origin), str(repo), cwd=tmp_path)
    for k, v in (("user.name", "Test"), ("user.email", "t@example.com")):
        _git("config", k, v, cwd=repo)
    (repo / "config").mkdir()
    names = repo / "config" / "run_names.yaml"
    names.write_text("someone_elses: {name: Theirs, publish: true}\n", encoding="utf-8")
    _git("add", ".", cwd=repo)
    _git("commit", "-m", "start", cwd=repo)
    _git("push", "origin", "main", cwd=repo)
    runs = repo / "results" / "runs"
    _run_copy(runs)
    names.write_text("claude4: {name: Mine, publish: true}\n", encoding="utf-8")

    real, calls, heads = pub._run, [], []
    guarded = {"on": False}
    required = json.dumps(
        [
            {
                "type": "required_status_checks",
                "parameters": {"required_status_checks": [{"context": "check"}]},
            }
        ]
    )

    def fake(args, cwd, timeout=180, **kw):  # GitHub itself is not reachable from a test
        if args[0] == "gh":
            calls.append(args[1:3])
            if args[1:3] == ["pr", "create"]:
                heads.append(args[args.index("--head") + 1])
                return "https://github.com/o/r/pull/7"
            if args[1:3] == ["pr", "list"]:
                return json.dumps(
                    [
                        {"number": 6, "headRefName": "publish/older"},
                        {"number": 5, "headRefName": "feature/x"},
                    ]
                )
            if args[1] == "api":
                return required if guarded["on"] else "[]"
            return ""
        return real(args, cwd, timeout, **kw)

    monkeypatch.setattr(pub, "_run", fake)

    class Frozen(pub.datetime):  # every publish in the same second, as on a fast machine
        @classmethod
        def now(cls, tz=None):
            return pub.datetime(2027, 1, 1, 12, 0, 0, tzinfo=tz)

    monkeypatch.setattr(pub, "datetime", Frozen)
    steps = []
    out = pub.publish(runs, repo, names, progress=steps.append)
    assert out["status"] == "sent" and out["url"].endswith("/pull/7")
    assert steps == list(range(len(pub.STEPS)))
    # main does not require the check: no auto-merge, which GitHub would do at once (#50).
    assert ["pr", "merge"] not in calls and "owner to merge" in out["message"]
    # The earlier publish still waiting is replaced; other pull requests are left alone.
    closes = [c for c in calls if c == ["pr", "close"]]
    assert len(closes) == 1
    branch = next(
        b
        for b in subprocess.run(
            ["git", "branch", "--format=%(refname:short)"],
            cwd=origin,
            capture_output=True,
            text=True,
        ).stdout.split()
        if b.startswith("publish/")
    )
    files = subprocess.run(
        ["git", "ls-tree", "-r", "--name-only", branch], cwd=origin, capture_output=True, text=True
    ).stdout
    assert "results/runs/claude4/cio/cio_decision.json" in files
    sent = subprocess.run(
        ["git", "show", f"{branch}:config/run_names.yaml"],
        cwd=origin,
        capture_output=True,
        text=True,
    ).stdout
    # A collaborator's entry on main survives; this computer's choice is added.
    assert "someone_elses" in sent and "Mine" in sent
    # The person's own checkout is untouched: still on main, no stray worktree or branch.
    head = subprocess.run(
        ["git", "branch", "--show-current"], cwd=repo, capture_output=True, text=True
    )
    assert head.stdout.strip() == "main"
    assert (
        "publish/"
        not in subprocess.run(["git", "branch"], cwd=repo, capture_output=True, text=True).stdout
    )

    # With the check required, the request is set to merge itself once it passes.
    guarded["on"] = True
    names.write_text("claude4: {name: Mine again, publish: true}\n", encoding="utf-8")
    calls.clear()
    out = pub.publish(runs, repo, names)
    assert ["pr", "merge"] in calls and "by itself" in out["message"]
    assert len(set(heads)) == 2  # same second, still two branches

    # GitHub merges it; this computer's copy, holding the same files, still updates.
    _git("fetch", "origin", cwd=repo)
    # The branch the second publish created: two in the same second sort in any order by name.
    latest = f"origin/{heads[-1]}"
    _git("push", "origin", f"{latest}:main", cwd=repo)
    monkeypatch.setattr(pub, "_run", real)
    assert pub.update_checkout(repo) == "updated"
    assert (
        subprocess.run(
            ["git", "status", "--porcelain"], cwd=repo, capture_output=True, text=True
        ).stdout.strip()
        == ""
    )


def test_an_update_never_overwrites_a_local_change(tmp_path):
    if shutil.which("git") is None:
        pytest.skip("git not installed")
    origin = tmp_path / "origin.git"
    _git("init", "--bare", "-b", "main", str(origin), cwd=tmp_path)
    a, b = tmp_path / "a", tmp_path / "b"
    for d in (a, b):
        _git("clone", str(origin), str(d), cwd=tmp_path)
        _git("config", "user.name", "T", cwd=d)
        _git("config", "user.email", "t@example.com", cwd=d)
    (a / "f.txt").write_text("one\n", encoding="utf-8")
    _git("add", ".", cwd=a)
    _git("commit", "-m", "1", cwd=a)
    _git("push", "origin", "main", cwd=a)
    _git("pull", "origin", "main", cwd=b)
    (a / "f.txt").write_text("two\n", encoding="utf-8")
    _git("commit", "-am", "2", cwd=a)
    _git("push", "origin", "main", cwd=a)
    (b / "f.txt").write_text("mine\n", encoding="utf-8")
    assert "differs" in pub.update_checkout(b)
    assert (b / "f.txt").read_text(encoding="utf-8") == "mine\n"


def test_nothing_switched_on_is_refused_before_touching_git(tmp_path):
    runs = tmp_path / "runs"
    _run_copy(runs)
    names = tmp_path / "run_names.yaml"
    names.write_text("claude4: Mine\n", encoding="utf-8")
    with pytest.raises(pub.PublishError, match="no run is switched on"):
        pub.publish(runs, tmp_path, names)


def test_only_the_page_itself_may_post(tmp_path):
    import threading
    import urllib.request
    from http.server import ThreadingHTTPServer

    from saa.explorer.server import Explorer, handler

    runs = tmp_path / "runs"
    _run_copy(runs)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler(Explorer(runs, tmp_path)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/api/runs"
    try:
        req = urllib.request.Request(url, data=b"{}", method="POST")
        with pytest.raises(urllib.error.HTTPError) as err:
            urllib.request.urlopen(req)
        assert err.value.code == 403
        req = urllib.request.Request(
            url,
            data=b"{}",
            method="POST",
            headers={"X-SAA": "1", "Origin": "https://evil.example"},
        )
        with pytest.raises(urllib.error.HTTPError):
            urllib.request.urlopen(req)
        listed = json.loads(urllib.request.urlopen(url).read())["runs"]
        assert listed and {"id", "name", "publish", "problems"} <= set(listed[0])
    finally:
        server.shutdown()


def test_the_launchers_update_command_exists(monkeypatch, capsys):
    """Both launchers run `saa-showcase update` first; an unknown command would print a usage
    error and serve the old code without a word (it did, until this test)."""
    from saa.explorer import server

    monkeypatch.setattr(pub, "update_checkout", lambda repo=None: "up to date")
    assert server.main(["update"]) == 0
    assert "up to date" in capsys.readouterr().out
    for launcher in ("Open Showcase.bat", "Open Showcase.command"):
        text = (Path(__file__).parents[1] / launcher).read_text(encoding="utf-8")
        assert "saa-showcase update" in text
