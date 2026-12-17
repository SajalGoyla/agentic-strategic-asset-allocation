"""`saa-showcase`: serve the Showcase locally, or export a static copy.

Serving reads `results/` on every request (with a cache keyed on the files' timestamps), and the
page polls `/api/signature`, so a run that finishes while the page is open appears on its own:
no rebuild, no restart. `export` writes the same page with its data as files, for sharing.

The Showcase is the project's only demonstration surface (decision 80). The Streamlit dashboard,
the explorer and the Agent Studio were folded into it and removed.
"""

from __future__ import annotations

import argparse
import json
import logging
import shutil
import sys
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

from saa.config import load_config
from saa.console import utf8_output
from saa.explorer.bundle import (
    RUNS,
    cached_run_bundle,
    history_bundle,
    list_runs,
    signature,
    static_bundle,
)

log = logging.getLogger(__name__)
WEB = Path(__file__).parent / "web"
TYPES = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
}


class Explorer:
    """Shared state for the request handlers: config, the data lake, a lock, a cache folder."""

    def __init__(self, runs: Path, cache_dir: Path, *, rule_runs: bool = False) -> None:
        self.rule_runs = rule_runs
        self.config = load_config()
        self.runs = runs
        self.cache_dir = cache_dir
        self.lock = threading.Lock()
        self._store = None
        self._store_tried = False
        from saa.explorer.publish import PublishJob

        self.publishing = PublishJob()

    @property
    def store(self):
        if not self._store_tried:
            self._store_tried = True
            try:
                from saa.data.store import DataStore

                self._store = DataStore(self.config)
            except Exception as exc:  # noqa: BLE001 - explorer works without the lake
                log.warning("explorer: no data lake (%s); ensembles will not be rebuilt", exc)
        return self._store

    def meta(self, live: bool) -> dict:
        return {
            **static_bundle(self.config, store=self.store),
            "runs": list_runs(self.runs, rule_runs=self.rule_runs),
            "history": history_bundle(),
            "signature": signature(self.runs),
            "live": live,
        }

    def run(self, run_id: str) -> dict | None:
        folder = self.runs / run_id
        if not folder.is_dir() or folder.resolve().parent != self.runs.resolve():
            return None
        with self.lock:
            return cached_run_bundle(
                folder, store=self.store, config=self.config, cache_dir=self.cache_dir
            )


def handler(explorer: Explorer):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, fmt, *args):  # quiet: the page polls every few seconds
            pass

        def _send(self, code: int, body: bytes, kind: str) -> None:
            self.send_response(code)
            self.send_header("Content-Type", f"{kind}; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def _json(self, payload) -> None:
            self._send(200, json.dumps(payload).encode("utf-8"), "application/json")

        def do_GET(self):  # noqa: N802 - the http.server API
            path = unquote(urlparse(self.path).path)
            try:
                if path == "/api/signature":
                    return self._json({"signature": signature(explorer.runs)})
                if path == "/api/meta":
                    return self._json(explorer.meta(live=True))
                if path == "/api/runs":
                    from saa.explorer.publish import runs_panel

                    return self._json({"runs": runs_panel(explorer.runs)})
                if path == "/api/publish":
                    return self._json(explorer.publishing.state)
                if path.startswith("/api/run/"):
                    bundle = explorer.run(path.removeprefix("/api/run/"))
                    if bundle is None:
                        return self._send(404, b"no such run", "text/plain")
                    return self._json(bundle)
                name = "showcase.html" if path in ("/", "", "/index.html") else path.lstrip("/")
                file = (WEB / name).resolve()
                if file.parent != WEB.resolve() or not file.exists():
                    return self._send(404, b"not found", "text/plain")
                return self._send(200, file.read_bytes(), TYPES.get(file.suffix, "text/plain"))
            except Exception as exc:  # noqa: BLE001 - report, keep serving
                log.exception("explorer: %s failed", path)
                return self._send(500, str(exc).encode("utf-8"), "text/plain")

        def _trusted(self) -> bool:
            """Only this page may change settings or publish.

            The server listens on 127.0.0.1, but any website open in the same browser can still
            send it a form. A custom header cannot be sent cross-site without a CORS preflight,
            which this server never answers, and the Origin must be this server's own.
            """
            host = self.headers.get("Host", "")
            origin = self.headers.get("Origin")
            return self.headers.get("X-SAA") == "1" and origin in (None, f"http://{host}")

        def do_POST(self):  # noqa: N802 - the http.server API
            from saa.explorer.publish import PublishError, runs_panel, update_settings

            path = unquote(urlparse(self.path).path)
            if not self._trusted():
                return self._send(403, b"forbidden", "text/plain")
            try:
                length = min(int(self.headers.get("Content-Length") or 0), 1_000_000)
                payload = json.loads(self.rfile.read(length) or b"{}")
                if path == "/api/runs":
                    with explorer.lock:
                        update_settings(payload.get("runs", {}), explorer.runs)
                    # The panel redraws from this; the page updates its picker from it too,
                    # instead of reloading everything it knows (seconds, for a name).
                    return self._json({"ok": True, "runs": runs_panel(explorer.runs)})
                if path == "/api/publish":
                    # Runs in the background; the page polls GET /api/publish for each step.
                    return self._json({"ok": True, **explorer.publishing.start(runs=explorer.runs)})
                return self._send(404, b"not found", "text/plain")
            except (PublishError, ValueError) as exc:
                return self._json({"ok": False, "message": str(exc)})
            except Exception as exc:  # noqa: BLE001 - report, keep serving
                log.exception("showcase: %s failed", path)
                return self._json({"ok": False, "message": f"Something went wrong: {exc}"})

    return Handler


def export(explorer: Explorer, out: Path) -> Path:
    """The page and its data as static files: `data/meta.json` and one file per run."""
    out.mkdir(parents=True, exist_ok=True)
    for f in WEB.iterdir():
        shutil.copy2(f, out / f.name)
    # A static host serves index.html at the root; the page itself is showcase.html. The public
    # copy asks search engines not to list it: anyone with the link may read it, but it is
    # shared, not advertised (decision 85).
    page = (WEB / "showcase.html").read_text(encoding="utf-8")
    page = page.replace("<head>", '<head>\n<meta name="robots" content="noindex">', 1)
    for name in ("index.html", "showcase.html"):
        (out / name).write_text(page, encoding="utf-8")
    # GitHub Pages would otherwise run the folder through Jekyll.
    (out / ".nojekyll").write_text("", encoding="utf-8")
    data = out / "data"
    data.mkdir(exist_ok=True)
    meta = explorer.meta(live=False)
    # Only published runs leave the machine. `--all-runs` overrides it for a private export.
    if not explorer.rule_runs:
        meta["runs"] = [r for r in meta["runs"] if r.get("publish")]
        unfinished = [r["id"] for r in meta["runs"] if r["status"] not in ("complete", "escalated")]
        if unfinished:
            print(f"  not publishing unfinished runs: {', '.join(unfinished)}", flush=True)
            meta["runs"] = [r for r in meta["runs"] if r["id"] not in unfinished]
    if not meta["runs"]:
        print("  no run is marked `publish: true` in config/run_names.yaml", flush=True)
    (data / "meta.json").write_text(json.dumps(meta), encoding="utf-8")
    for r in meta["runs"]:
        print(f"  {r['id']} ...", flush=True)
        (data / f"run-{r['id']}.json").write_text(
            json.dumps(explorer.run(r["id"])), encoding="utf-8"
        )
    return out


def backfill(runs: Path, config, only: list[str] | None = None) -> list[str]:
    """Write ``cio/cio_ensembles.json`` for finished runs made before the CIO stage saved it.

    Run once, on a machine with the full data lake, and commit the files: after that the page
    shows those runs' blends without any lake, which is what lets a hosted build draw them.
    """
    from datetime import datetime

    from saa.agents.cio import reconstruct_ensembles
    from saa.agents.cli import _regime_labels
    from saa.data.store import DataStore
    from saa.explorer.bundle import run_summary
    from saa.run import RunContext

    store = DataStore(config)
    done = []
    for folder in sorted(p for p in runs.iterdir() if p.is_dir()):
        if only and folder.name not in only:
            continue
        if not (folder / "cio" / "cio_decision.json").exists():
            continue  # escalated or unfinished: no blend was offered, nothing to save
        if (folder / "cio" / "cio_ensembles.json").exists():
            continue
        as_of = datetime.fromisoformat(run_summary(folder)["as_of"]).date()
        run = RunContext.create(config, as_of=as_of, run_id=folder.name, root=folder)
        print(f"  {folder.name} ...", flush=True)
        reconstruct_ensembles(
            run, store, config=config, regime_labels=_regime_labels(store, config, as_of, run)
        )
        done.append(folder.name)
    return done


def main(argv: list[str] | None = None) -> int:
    utf8_output()
    parser = argparse.ArgumentParser(prog="saa-showcase", description="The SAA Showcase")
    parser.add_argument(
        "command", nargs="?", default="serve", choices=["serve", "export", "backfill", "update"]
    )
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--runs-dir", default=str(RUNS), help="folder of run folders")
    parser.add_argument(
        "--all-runs",
        action="store_true",
        help="serve: also show runs made without the LLM agents. "
        "export: ship every run, not only those marked `publish: true`",
    )
    parser.add_argument("--out", default="data/showcase-export", help="export: output folder")
    parser.add_argument(
        "--runs", nargs="*", help="backfill: only these run ids (default: every run missing it)"
    )
    args = parser.parse_args(argv)
    if args.command == "update":
        # Before anything is imported from the project, so a launcher that runs this first and
        # then serves runs the new code.
        from saa.explorer.publish import update_checkout

        print(f"Checking GitHub for updates: {update_checkout()}", flush=True)
        return 0
    logging.basicConfig(level=logging.WARNING, format="%(levelname)-7s %(name)s: %(message)s")
    config = load_config()
    cache = Path(config.settings.data_dir) / "explorer_cache"
    explorer = Explorer(Path(args.runs_dir), cache, rule_runs=args.all_runs)

    if args.command == "backfill":
        done = backfill(Path(args.runs_dir), config, args.runs)
        print(f"saved the CIO's ensembles for {len(done)} run(s): {', '.join(done) or 'none'}")
        return 0

    if args.command == "export":
        out = export(explorer, Path(args.out))
        print(f"exported to {out}")
        return 0

    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler(explorer))
    url = f"http://127.0.0.1:{args.port}/"
    print(
        f"saa-showcase: {url}  (reads {explorer.runs}; new runs appear on their own; Ctrl+C stops)"
    )
    if not args.no_browser:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
