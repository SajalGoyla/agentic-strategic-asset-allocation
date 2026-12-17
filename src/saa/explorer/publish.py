"""Choose which runs the public website shows, and publish them, from the local Showcase.

The website is built from `main` by `.github/workflows/site.yml` (decision 85). Publishing is
therefore a pull request: the chosen runs' folders and `config/run_names.yaml`, sent from a
temporary git worktree on `origin/main` so the person's own checkout is never touched, then set
to merge itself once the site's checks pass. Nothing here needs a terminal: the Showcase's Runs
panel calls it.
"""

from __future__ import annotations

import logging
import shutil
import subprocess
import tempfile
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


def runs_panel(runs: Path = RUNS) -> list[dict]:
    """Every run the agents made, with its name, switch and anything stopping it."""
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


def _run(args: list[str], cwd: Path, timeout: int = 180) -> str:
    try:
        done = subprocess.run(
            args, cwd=cwd, capture_output=True, text=True, timeout=timeout, check=False
        )
    except FileNotFoundError as exc:
        raise PublishError(f"{args[0]} is not installed on this computer") from exc
    except subprocess.TimeoutExpired as exc:
        raise PublishError(f"`{' '.join(args[:3])}` took too long; check the connection") from exc
    if done.returncode != 0:
        detail = (done.stderr or done.stdout).strip().splitlines()
        raise PublishError(f"`{' '.join(args[:3])}` failed: {detail[-1] if detail else '?'}")
    return done.stdout.strip()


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


def publish(runs: Path = RUNS, repo: Path = PROJECT_ROOT, names: Path = RUN_NAMES) -> dict:
    """Send every run marked `publish: true` and the names file to GitHub as a pull request.

    Returns {"status": "sent" | "unchanged", "url": ..., "message": ...}. Raises PublishError
    with a sentence for the panel when anything is wrong, before anything is pushed.
    """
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
    preflight(repo)

    stamp = datetime.now(UTC).strftime("%Y%m%d-%H%M%S")
    branch = f"publish/{stamp}"
    _run(["git", "fetch", "origin", "main"], repo)
    work = Path(tempfile.mkdtemp(prefix="saa-publish-"))
    tree = work / "repo"
    try:
        _run(["git", "worktree", "add", "-b", branch, str(tree), "origin/main"], repo)
        # The names file on main, with this computer's choices laid over it: a collaborator's
        # entries for runs this computer does not have are kept as they are.
        names_rel = names.resolve().relative_to(repo.resolve())
        theirs = load_settings(tree / names_rel)
        local = {p.name for p in runs.iterdir() if p.is_dir()}
        merged = {**theirs, **{r: s for r, s in settings.items() if r in local}}
        write_settings(merged, tree / names_rel)
        rel = runs.resolve().relative_to(repo.resolve())
        for r in chosen:
            target = tree / rel / r
            if target.exists():
                shutil.rmtree(target)
            shutil.copytree(runs / r, target)
        _run(["git", "add", names_rel.as_posix(), *[f"{rel.as_posix()}/{r}" for r in chosen]], tree)
        if not _run(["git", "status", "--porcelain"], tree):
            return {
                "status": "unchanged",
                "url": None,
                "message": "The website already shows this.",
            }
        names = ", ".join(settings[r].get("name") or r for r in chosen)
        _run(["git", "commit", "-m", f"Publish runs: {names}"], tree)
        _run(["git", "push", "-u", "origin", branch], tree)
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
                f"Publish runs: {names}"[:120],
                "--body",
                "Sent from the Showcase's Runs panel. The website updates once the "
                "site checks pass and this merges.",
            ],
            tree,
        ).splitlines()[-1]
        try:
            _run(["gh", "pr", "merge", url, "--auto", "--squash", "--delete-branch"], tree)
            message = "Sent. The website updates by itself in a few minutes, once the checks pass."
        except PublishError:
            # Auto-merge is a repository setting; without it the owner merges the request.
            message = "Sent for review: the website updates once the repository owner merges it."
        return {"status": "sent", "url": url, "message": message}
    finally:
        try:
            _run(["git", "worktree", "remove", "--force", str(tree)], repo)
        except PublishError:
            log.warning("publish: could not remove the worktree at %s", tree)
        shutil.rmtree(work, ignore_errors=True)
        # The branch lives on GitHub now; the local copy is only clutter.
        subprocess.run(["git", "branch", "-D", branch], cwd=repo, capture_output=True, check=False)
