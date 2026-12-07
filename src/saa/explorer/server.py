"""`saa-explorer`: serve the pipeline explorer locally, or export a static copy.

Serving reads `results/` on every request (with a cache keyed on the files' timestamps), and the
page polls `/api/signature`, so a run that finishes while the page is open appears on its own:
no rebuild, no restart. `export` writes the same page with its data as files, for sharing.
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
            **static_bundle(self.config),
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
                if path.startswith("/api/run/"):
                    bundle = explorer.run(path.removeprefix("/api/run/"))
                    if bundle is None:
                        return self._send(404, b"no such run", "text/plain")
                    return self._json(bundle)
                name = "index.html" if path in ("/", "", "/explorer.html") else path.lstrip("/")
                file = (WEB / name).resolve()
                if file.parent != WEB.resolve() or not file.exists():
                    return self._send(404, b"not found", "text/plain")
                return self._send(200, file.read_bytes(), TYPES.get(file.suffix, "text/plain"))
            except Exception as exc:  # noqa: BLE001 - report, keep serving
                log.exception("explorer: %s failed", path)
                return self._send(500, str(exc).encode("utf-8"), "text/plain")

    return Handler


def export(explorer: Explorer, out: Path) -> Path:
    """The page and its data as static files: `data/meta.json` and one file per run."""
    out.mkdir(parents=True, exist_ok=True)
    for f in WEB.iterdir():
        shutil.copy2(f, out / f.name)
    # The studio links to the explorer by this name, here and when published.
    shutil.copy2(WEB / "index.html", out / "explorer.html")
    data = out / "data"
    data.mkdir(exist_ok=True)
    meta = explorer.meta(live=False)
    (data / "meta.json").write_text(json.dumps(meta), encoding="utf-8")
    for r in meta["runs"]:
        print(f"  {r['id']} ...", flush=True)
        (data / f"run-{r['id']}.json").write_text(
            json.dumps(explorer.run(r["id"])), encoding="utf-8"
        )
    return out


def main(argv: list[str] | None = None) -> int:
    utf8_output()
    parser = argparse.ArgumentParser(prog="saa-explorer", description="The pipeline explorer")
    parser.add_argument("command", nargs="?", default="serve", choices=["serve", "export"])
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--runs-dir", default=str(RUNS), help="folder of run folders")
    parser.add_argument(
        "--all-runs", action="store_true", help="also show runs made without the LLM agents"
    )
    parser.add_argument("--out", default="data/explorer-export", help="export: output folder")
    parser.add_argument(
        "--page", default="index.html", help="page to open: index.html (explorer) or studio.html"
    )
    args = parser.parse_args(argv)
    logging.basicConfig(level=logging.WARNING, format="%(levelname)-7s %(name)s: %(message)s")
    config = load_config()
    cache = Path(config.settings.data_dir) / "explorer_cache"
    explorer = Explorer(Path(args.runs_dir), cache, rule_runs=args.all_runs)

    if args.command == "export":
        out = export(explorer, Path(args.out))
        print(f"exported to {out}")
        return 0

    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler(explorer))
    url = f"http://127.0.0.1:{args.port}/{'' if args.page == 'index.html' else args.page}"
    print(
        f"saa-explorer: {url}  (reads {explorer.runs}; new runs appear on their own; Ctrl+C stops)"
    )
    if not args.no_browser:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    return 0


def studio_main(argv: list[str] | None = None) -> int:
    """`saa-studio`: the same server, opening the Agent Studio (decision 77)."""
    return main([*(argv if argv is not None else sys.argv[1:]), "--page", "studio.html"])


def showcase_main(argv: list[str] | None = None) -> int:
    """`saa-showcase`: the same server, opening the visual Showcase (decision 78)."""
    return main([*(argv if argv is not None else sys.argv[1:]), "--page", "showcase.html"])


if __name__ == "__main__":
    sys.exit(main())
