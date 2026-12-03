#!/usr/bin/env bash
# GründerWerk — Doppelklick-/Terminal-Starter für macOS & Linux
# Installiert bei Bedarf automatisch Node.js LTS & Git über install-unix.sh!
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/nodejs/bin:$HOME/.npm-global/bin:$PATH"

if ! command -v node >/dev/null 2>&1; then
  echo "📦 Node.js nicht gefunden — starte automatische Einrichtung von Node.js & Git..."
  bash "$SCRIPT_DIR/install-unix.sh"
  export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/nodejs/bin:$HOME/.npm-global/bin:$PATH"
fi

exec node "$SCRIPT_DIR/bin/gruenderwerk.mjs" "$@"
