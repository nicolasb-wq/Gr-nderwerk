#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "🏛️  GründerWerk — Lokale App-Installation (macOS / Linux)"

if ! command -v node >/dev/null 2>&1; then
  echo "❌ Node.js (ab Version 18) wird benötigt: https://nodejs.org/"
  exit 1
fi

chmod +x "$PROJECT_DIR/bin/gruenderwerk.mjs"

if command -v npm >/dev/null 2>&1; then
  echo "📦 Registriere globalen Terminal-Befehl 'gruenderwerk'..."
  (cd "$PROJECT_DIR" && npm link) || echo "ℹ️  Tipp: Start jederzeit über 'npm run app' im Projektordner."
fi

if [ "$(uname -s)" = "Linux" ] && [ -d "$HOME/.local/share/applications" ]; then
  DESKTOP_FILE="$HOME/.local/share/applications/gruenderwerk.desktop"
  cat > "$DESKTOP_FILE" <<EOF
[Desktop Entry]
Type=Application
Name=GründerWerk
Comment=Unternehmens-, Immobilien- & Lebens-Simulation
Exec=node $PROJECT_DIR/bin/gruenderwerk.mjs
Terminal=false
Categories=Game;Simulation;
EOF
  echo "✅ Linux-App-Starter erstellt: $DESKTOP_FILE"
fi

echo "✅ Installation fertig! Starte das Spiel jetzt einfach mit: gruenderwerk"
echo ""
