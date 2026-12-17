#!/bin/bash
# Double-click on a Mac to open the Showcase on this computer (decision 85).
cd "$(dirname "$0")" || exit 1
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v uv >/dev/null 2>&1; then
  echo "uv is not installed. See docs/publishing.md, step 1."
  read -r -p "Press Return to close."
  exit 1
fi
uv run saa-showcase update
echo "Opening the Showcase in your browser. Keep this window open while you use it."
uv run saa-showcase
