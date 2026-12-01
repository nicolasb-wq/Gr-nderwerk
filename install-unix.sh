#!/usr/bin/env bash
# GründerWerk — Einfacher 1-Zeilen-Installer für macOS & Linux
# Funktioniert sowohl lokal im Projektordner als auch direkt per Terminal-Einzeiler:
#   curl -fsSL https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-unix.sh | bash

set -euo pipefail

echo ""
echo "🏛️  GründerWerk — Einfache App-Installation (macOS / Linux)"

if ! command -v node >/dev/null 2>&1; then
  echo "❌ Node.js (ab Version 18) wird benötigt."
  echo "   Download: https://nodejs.org/"
  exit 1
fi

SCRIPT_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/bin/gruenderwerk.mjs" ]; then
  chmod +x "$SCRIPT_DIR/bin/gruenderwerk.mjs" "$SCRIPT_DIR/bin/create-shortcut.mjs"
  if command -v npm >/dev/null 2>&1; then
    echo "📦 Registriere Terminal-Befehl 'gruenderwerk'..."
    (cd "$SCRIPT_DIR" && npm link) || echo "ℹ️  Hinweis: Start jederzeit über 'npm run app' im Projektordner."
  fi
  node "$SCRIPT_DIR/bin/create-shortcut.mjs"
else
  echo "📦 Lade & installiere GründerWerk direkt von GitHub..."
  npm install -g github:nicolasb-wq/Gr-nderwerk
fi

echo ""
echo "🚀 Fertig! Du findest GründerWerk jetzt als App-Icon auf deinem Desktop (und kannst es jederzeit mit 'gruenderwerk' im Terminal starten)."
echo ""
