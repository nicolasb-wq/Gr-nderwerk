#!/usr/bin/env bash
# GründerWerk — Vollautomatischer 1-Zeilen-Installer für macOS & Linux
# Installiert bei Bedarf automatisch Node.js, Git und die GründerWerk Desktop-App!
# Ausführen im Terminal:
#   curl -fsSL https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-unix.sh | bash

set -euo pipefail

TARBALL_URL="https://github.com/nicolasb-wq/Gr-nderwerk/archive/refs/heads/main.tar.gz"

echo ""
echo "🏛️  GründerWerk v8 — Vollautomatische Installation (macOS / Linux)"

install_pkg() {
  local pkg_brew="$1"
  local pkg_apt="$2"
  if command -v brew >/dev/null 2>&1; then
    brew install "$pkg_brew"
  elif command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update -qq && sudo apt-get install -y "$pkg_apt"
  elif command -v dnf >/dev/null 2>&1; then
    sudo dnf install -y "$pkg_apt"
  elif command -v pacman >/dev/null 2>&1; then
    sudo pacman -S --noconfirm "$pkg_apt"
  else
    return 1
  fi
}

# 1. Node.js prüfen & bei Bedarf installieren
if ! command -v node >/dev/null 2>&1; then
  echo "📦 Node.js nicht gefunden — versuche automatische Installation..."
  install_pkg "node" "nodejs" || {
    echo "❌ Bitte installiere Node.js (18+) einmalig von https://nodejs.org/ und starte diesen Befehl erneut."
    exit 1
  }
fi
echo "✅ Node.js gefunden: $(node -v)"

# 2. Git prüfen & bei Bedarf mitinstallieren
if ! command -v git >/dev/null 2>&1; then
  echo "📦 Git nicht gefunden — installiere Git automatisch mit..."
  install_pkg "git" "git" || echo "ℹ️  Git konnte nicht automatisch installiert werden (Tarball-Installation läuft trotzdem!)."
else
  echo "✅ Git gefunden: $(git --version)"
fi

# 3. GründerWerk installieren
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
  npm install -g "$TARBALL_URL" --force
fi

echo ""
echo "🚀 Fertig! Du findest GründerWerk jetzt als App-Icon auf deinem Desktop (und kannst es jederzeit mit 'gruenderwerk' im Terminal starten)."
echo "🔄 Künftige Updates gehen direkt im Spiel über '🔄 Updates prüfen'."
echo ""
