"""Choose which runs the public website shows, and publish them, from the local Showcase.

The website is built from `main` by `.github/workflows/site.yml` (decision 85). Publishing is
therefore a pull request: the chosen runs' folders and `config/run_names.yaml`, sent from a
temporary git worktree on `origin/main` so the person's own checkout is never touched, then set
to merge itself once the site's checks pass. Nothing here needs a terminal: the Showcase's Runs
panel calls it.
"""

from __future__ import annotations

import json
import logging
import os
import shutil
import subprocess
import tempfile
import threading
from datetime import UTC, datetime
from pathlib import Path

import yaml

from saa.config import PROJECT_ROOT
from saa.explorer.bundle import RUN_NAMES, RUNS, _entry, list_runs

log = logging.getLogger(__name__)

# A run folder holds JSON and Markdown. Anything else in one (a data extract, a spreadsheet,
# a PDF) is a mistake that must not reach a public repository.
ALLOWED_SUFFIXES = {".json", ".md"}
MAX_FILE_MB = 5.0

HEADER = """\
# Readable names for runs, and which ones the public website shows (decisions 79, 81, 85).
# Edited by the Showcase's Runs panel; editing by hand works too.
#   <run id>:
#     name: <what the page calls it>
#     publish: true    # shown on the website; false or missing keeps it on this computer
"""


def load_settings(path: Path = RUN_NAMES) -> dict[str, dict]:
    raw = yaml.safe_load(path.read_text(encoding="utf-8")) if path.exists() else {}
    return {k: _entry(v) for k, v in (raw or {}).items()}


def write_settings(settings: dict[str, dict], path: Path = RUN_NAMES) -> None:
    body = {
        run: {"name": s["name"], "publish": bool(s.get("publish"))}
        if s.get("name")
        else {"publish": bool(s.get("publish"))}
        for run, s in settings.items()
    }
    text = HEADER + "\n" + yaml.safe_dump(body, sort_keys=False, allow_unicode=True, width=100)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(path)


def update_settings(changes: dict[str, dict], runs: Path = RUNS, path: Path = RUN_NAMES) -> None:
    """Apply the panel's edits: a name (blank keeps the automatic one) and a publish switch."""
    known = {p.name for p in runs.iterdir() if p.is_dir()}
    settings = load_settings(path)
    for run, change in changes.items():
        if run not in known:
            raise ValueError(f"no run called {run!r}")
        entry = settings.setdefault(run, {"name": None, "publish": False})
        if "name" in change:
            name = (change["name"] or "").strip()
            entry["name"] = name[:80] or None
        if "publish" in change:
            entry["publish"] = bool(change["publish"])
    write_settings(settings, path)


def problems(run_dir: Path, summary: dict | None = None) -> list[str]:
    """Why a run may not be published, in words the panel shows. Empty means it may."""
    from saa.explorer.bundle import run_summary

    s = summary or run_summary(run_dir)
    out = []
    if s["status"] not in ("complete", "escalated"):
        out.append("it did not finish: run it again from where it stopped, then publish it")
    if not s["agents"]:
        out.append("it was made without the AI agents (--no-llm), for private analysis only")
    for f in run_dir.rglob("*"):
        if not f.is_file():
            continue
        if f.suffix.lower() not in ALLOWED_SUFFIXES:
            out.append(f"it contains {f.relative_to(run_dir).as_posix()}, which is not a run file")
        elif f.stat().st_size > MAX_FILE_MB * 1e6:
            out.append(f"{f.relative_to(run_dir).as_posix()} is larger than {MAX_FILE_MB:.0f} MB")
    return out


_PANEL: dict = {}


def runs_panel(runs: Path = RUNS) -> list[dict]:
    """Every run the agents made, with its name, switch and anything stopping it.

    Kept until a run folder or the names file changes: reading every run's files takes long
    enough, on a first request or a slower computer, for the panel to look empty.
    """
    from saa.explorer.bundle import signature

    names = RUN_NAMES.stat().st_mtime_ns if RUN_NAMES.exists() else 0
    key = (str(runs), signature(runs), names)
    if _PANEL.get("key") != key:
        _PANEL.update(key=key, value=_runs_panel(runs))
    return _PANEL["value"]


def _runs_panel(runs: Path) -> list[dict]:
    return [
        {
            "id": r["id"],
            "name": r["name"],
            "publish": r["publish"],
            "status": r["status"],
            "as_of": r["as_of"],
            "finished": r["finished"],
            "problems": problems(runs / r["id"], r),
        }
        for r in list_runs(runs)
    ]


# ----------------------------------------------------------------------------- publishing
class PublishError(RuntimeError):
    """Something the person has to fix; the message says what, in plain words."""


def _run(
    args: list[str],
    cwd: Path,
    timeout: int = 180,
    *,
    env: dict | None = None,
    stdin: bytes | None = None,
) -> str:
    try:
        done = subprocess.run(
            args,
            cwd=cwd,
            capture_output=True,
            timeout=timeout,
            check=False,
            env={**os.environ, **env} if env else None,
            input=stdin,
        )
    except FileNotFoundError as exc:
        raise PublishError(f"{args[0]} is not installed on this computer") from exc
    except subprocess.TimeoutExpired as exc:
        raise PublishError(f"`{' '.join(args[:3])}` took too long; check the connection") from exc
    out = done.stdout.decode("utf-8", "replace").strip()
    if done.returncode != 0:
        err = (done.stderr.decode("utf-8", "replace") or out).strip().splitlines()
        raise PublishError(f"`{' '.join(args[:3])}` failed: {err[-1] if err else '?'}")
    return out


def preflight(repo: Path = PROJECT_ROOT) -> None:
    """Git and the GitHub CLI are installed and signed in: the one-time setup."""
    _run(["git", "--version"], repo)
    _run(["gh", "--version"], repo)
    try:
        _run(["gh", "auth", "status"], repo, timeout=30)
    except PublishError as exc:
        raise PublishError(
            "this computer is not signed in to GitHub. Open a terminal once and run "
            "`gh auth login`, then publish again"
        ) from exc
    # Lets `git push` use the same sign-in, so there is no second password to set up.
    _run(["gh", "auth", "setup-git"], repo, timeout=30)


def _requires_check(repo: Path) -> bool:
    """Whether `main` makes a pull request wait for the site's `check` before merging.

    Only then is auto-merge safe: on a branch with no required checks GitHub merges at once,
    and the first publish (#50) reached `main` before its tests ran.
    """
    try:
        slug = _run(["gh", "repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"], repo)
        rules = json.loads(_run(["gh", "api", f"repos/{slug}/rules/branches/main"], repo) or "[]")
    except (PublishError, ValueError):
        return False
    return any(
        r.get("type") == "required_status_checks"
        and any(c.get("context") == "check" for c in r["parameters"]["required_status_checks"])
        for r in rules
    )


STEPS = [
    "Checking the runs",
    "Checking the GitHub sign-in",
    "Getting the website's current version",
    "Preparing the update",
    "Sending it to GitHub",
    "Opening the request",
]


def publish(
    runs: Path = RUNS,
    repo: Path = PROJECT_ROOT,
    names: Path = RUN_NAMES,
    progress=lambda step: None,
) -> dict:
    """Send every run marked `publish: true` and the names file to GitHub as a pull request.

    The commit is built in a temporary index straight from the run folders, on top of
    `origin/main`: nothing is checked out, so it takes seconds, and the person's own checkout,
    branch and index are never touched. An older publish still waiting is closed: this one
    carries every switched-on run, so it replaces it.

    Returns {"status": "sent" | "unchanged", "url", "message"}. Raises PublishError with a
    sentence for the panel when anything is wrong, before anything is pushed.
    """
    progress(0)
    settings = load_settings(names)
    chosen = sorted(r for r, s in settings.items() if s.get("publish"))
    if not chosen:
        raise PublishError("no run is switched on; turn on at least one run first")
    blocked = {
        r: p for r in chosen if (p := problems(runs / r) if (runs / r).is_dir() else ["missing"])
    }
    if blocked:
        r, p = next(iter(blocked.items()))
        raise PublishError(f"{settings[r].get('name') or r} cannot be published: {p[0]}")
    progress(1)
    preflight(repo)
    progress(2)
    _run(["git", "fetch", "origin", "main"], repo)

    progress(3)
    names_rel = names.resolve().relative_to(repo.resolve()).as_posix()
    runs_rel = runs.resolve().relative_to(repo.resolve()).as_posix()
    # The names file on main, with this computer's choices laid over it: a collaborator's
    # entries for runs this computer does not have are kept as they are.
    try:
        theirs_text = _run(["git", "show", f"origin/main:{names_rel}"], repo)
    except PublishError:
        theirs_text = ""
    theirs = {k: _entry(v) for k, v in (yaml.safe_load(theirs_text) or {}).items()}
    local = {p.name for p in runs.iterdir() if p.is_dir()}
    merged = {**theirs, **{r: s for r, s in settings.items() if r in local}}
    work = Path(tempfile.mkdtemp(prefix="saa-publish-"))
    try:
        index = {"GIT_INDEX_FILE": str(work / "index")}
        merged_file = work / "run_names.yaml"
        write_settings(merged, merged_file)
        _run(["git", "read-tree", "origin/main"], repo, env=index)
        for r in chosen:
            # Replace the folder as a whole, so a file removed from a run goes from main too.
            _run(
                ["git", "rm", "-r", "-q", "--cached", "--ignore-unmatch", f"{runs_rel}/{r}"],
                repo,
                env=index,
            )
            _run(["git", "add", "-f", f"{runs_rel}/{r}"], repo, env=index)
        blob = _run(["git", "hash-object", "-w", str(merged_file)], repo)
        _run(
            ["git", "update-index", "--add", "--cacheinfo", f"100644,{blob},{names_rel}"],
            repo,
            env=index,
        )
        tree = _run(["git", "write-tree"], repo, env=index)
        if tree == _run(["git", "rev-parse", "origin/main^{tree}"], repo):
            # Keep this computer's file identical to main's, so updates still apply cleanly.
            write_settings(merged, names)
            return {
                "status": "unchanged",
                "url": None,
                "message": "The website already shows this.",
            }
        title = "Publish runs: " + ", ".join(settings[r].get("name") or r for r in chosen)
        commit = _run(["git", "commit-tree", tree, "-p", "origin/main", "-m", title], repo)
        # The commit's hash makes the name unique even for two publishes in the same second.
        branch = f"publish/{datetime.now(UTC).strftime('%Y%m%d-%H%M%S')}-{commit[:7]}"
        progress(4)
        _run(["git", "push", "origin", f"{commit}:refs/heads/{branch}"], repo)
    finally:
        shutil.rmtree(work, ignore_errors=True)
    # What main will hold once this merges; written here so the next update applies cleanly.
    write_settings(merged, names)

    progress(5)
    url = _run(
        [
            "gh",
            "pr",
            "create",
            "--base",
            "main",
            "--head",
            branch,
            "--title",
            title[:120],
            "--body",
            "Sent from the Showcase's Runs panel. The website updates once the site "
            "checks pass and this merges.",
        ],
        repo,
    ).splitlines()[-1]
    _close_superseded(repo, keep=branch, by=url)
    if _requires_check(repo):
        try:
            _run(["gh", "pr", "merge", url, "--auto", "--squash", "--delete-branch"], repo)
            return {
                "status": "sent",
                "url": url,
                "message": "Sent. The website updates by itself in a few minutes, once the checks pass.",
            }
        except PublishError:
            pass
    return {
        "status": "sent",
        "url": url,
        "message": "Sent. It waits on GitHub for the repository owner to merge it; the website updates "
        "a few minutes after that.",
    }


def _close_superseded(repo: Path, *, keep: str, by: str) -> None:
    """Close earlier publish requests still open: the new one carries every switched-on run."""
    try:
        open_prs = json.loads(
            _run(["gh", "pr", "list", "--state", "open", "--json", "number,headRefName"], repo)
        )
    except (PublishError, ValueError):
        return
    for pr in open_prs:
        if pr["headRefName"].startswith("publish/") and pr["headRefName"] != keep:
            try:
                _run(
                    [
                        "gh",
                        "pr",
                        "close",
                        str(pr["number"]),
                        "--delete-branch",
                        "--comment",
                        f"Replaced by {by}, which carries every switched-on run.",
                    ],
                    repo,
                )
            except PublishError:
                log.warning("publish: could not close #%s", pr["number"])


# ----------------------------------------------------------------------------- the job
class PublishJob:
    """One publish at a time, in the background, so the page can show each step as it goes."""

    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.state = {"state": "idle"}

    def start(self, **kwargs) -> dict:
        with self.lock:
            if self.state.get("state") == "running":
                return self.state
            self.state = {"state": "running", "step": 0, "steps": STEPS}
        threading.Thread(target=self._run, kwargs=kwargs, daemon=True).start()
        return self.state

    def _run(self, **kwargs) -> None:
        def progress(step: int) -> None:
            self.state = {**self.state, "step": step}

        try:
            out = publish(progress=progress, **kwargs)
            self.state = {"state": "done", "steps": STEPS, **out}
        except PublishError as exc:
            self.state = {"state": "failed", "steps": STEPS, "message": str(exc)}
        except Exception as exc:  # noqa: BLE001 - shown in the panel, not lost in a thread
            log.exception("publish failed")
            self.state = {
                "state": "failed",
                "steps": STEPS,
                "message": f"something went wrong: {exc}",
            }


# ----------------------------------------------------------------------------- updating
def _same(local: Path, repo: Path, rel: str) -> bool:
    try:
        theirs = subprocess.run(
            ["git", "show", f"origin/main:{rel}"], cwd=repo, capture_output=True, check=True
        ).stdout
    except subprocess.CalledProcessError:
        return False
    return local.read_bytes().replace(b"\r\n", b"\n") == theirs.replace(b"\r\n", b"\n")


def update_checkout(repo: Path = PROJECT_ROOT) -> str:
    """Bring this copy of the project up to date with GitHub, if that is safe.

    After a publish, the run folders and names file on this computer match what `main` now
    holds, yet git refuses to pull over them. Those files are set aside when, and only when,
    they are identical to `main`'s; anything else stops the update and is left as it is. Only on
    the `main` branch, so a developer's own branch is never moved.
    """
    try:
        if _run(["git", "branch", "--show-current"], repo) != "main":
            return "not on main; not updating"
        _run(["git", "fetch", "origin", "main"], repo, timeout=60)
        head = _run(["git", "rev-parse", "HEAD"], repo)
        if head == _run(["git", "rev-parse", "origin/main"], repo):
            return "up to date"
        try:
            _run(["git", "merge-base", "--is-ancestor", "HEAD", "origin/main"], repo)
        except PublishError:
            return "this copy has its own commits; not updating"
        incoming = set(
            _run(["git", "diff", "--name-only", "HEAD", "origin/main"], repo).splitlines()
        )
        # NUL-separated and unstripped: each entry is "XY path", and the leading space of an
        # unstaged change is part of it.
        status = subprocess.run(
            ["git", "status", "--porcelain=v1", "-z", "-uall", "--no-renames"],
            cwd=repo,
            capture_output=True,
            check=True,
        ).stdout.decode("utf-8", "replace")
        tracked, untracked = [], []
        for line in filter(None, status.split("\0")):
            rel = line[3:]
            if rel in incoming:
                if not _same(repo / rel, repo, rel):
                    return f"{rel} differs from GitHub's copy; not updating"
                (untracked if line.startswith("??") else tracked).append(rel)
        if tracked:
            _run(["git", "checkout", "--", *tracked], repo)
        for rel in untracked:
            (repo / rel).unlink()
        _run(["git", "merge", "--ff-only", "origin/main"], repo)
        return "updated"
    except (PublishError, subprocess.CalledProcessError, OSError) as exc:
        return f"not updated: {exc}"
