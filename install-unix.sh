#!/usr/bin/env bash
# GründerWerk — Vollautomatischer All-in-One-Installer für macOS (Intel & Apple Silicon) & Linux
# Installiert automatisch Node.js LTS (18+) inkl. npm, Git und die GründerWerk Desktop-App!
# Ausführen im Terminal:
#   curl -fsSL https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-unix.sh | bash

set -euo pipefail

CACHE_BUST="$(date +%s)"
TARBALL_URL="https://github.com/nicolasb-wq/Gr-nderwerk/archive/refs/heads/main.tar.gz?t=${CACHE_BUST}"
OS_NAME="$(uname -s)"
ARCH_RAW="$(uname -m)"

# Standard-Pfade (Apple Silicon Homebrew, Intel Homebrew, User-Local Node & npm-global) direkt aktivieren
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/nodejs/bin:$HOME/.npm-global/bin:$PATH"

append_path_to_profiles() {
  local dir="$1"
  local line="export PATH=\"${dir}:\$PATH\""
  for prof in "$HOME/.zshrc" "$HOME/.bashrc" "$HOME/.bash_profile" "$HOME/.profile"; do
    if [ -f "$prof" ]; then
      grep -Fq "$dir" "$prof" 2>/dev/null || printf '\n# GründerWerk\n%s\n' "$line" >> "$prof"
    fi
  done
  if [ ! -f "$HOME/.zshrc" ] && [ ! -f "$HOME/.bashrc" ]; then
    printf '\n# GründerWerk\n%s\n' "$line" >> "$HOME/.profile"
  fi
}

get_node_major() {
  if ! command -v node >/dev/null 2>&1; then
    echo "0"
    return
  fi
  node -v 2>/dev/null | sed -E 's/^v([0-9]+).*/\1/' || echo "0"
}

run_as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif command -v sudo >/dev/null 2>&1; then
    sudo "$@"
  else
    return 1
  fi
}

install_sys_pkg() {
  local pkg_brew="$1"
  local pkg_linux="$2"
  if command -v brew >/dev/null 2>&1; then
    brew install "$pkg_brew"
  elif command -v apt-get >/dev/null 2>&1; then
    run_as_root apt-get update -qq && run_as_root apt-get install -y "$pkg_linux"
  elif command -v dnf >/dev/null 2>&1; then
    run_as_root dnf install -y "$pkg_linux"
  elif command -v pacman >/dev/null 2>&1; then
    run_as_root pacman -S --noconfirm "$pkg_linux"
  elif command -v zypper >/dev/null 2>&1; then
    run_as_root zypper --non-interactive install "$pkg_linux"
  elif command -v apk >/dev/null 2>&1; then
    run_as_root apk add --no-cache "$pkg_linux"
  else
    return 1
  fi
}

install_node_direct_tarball() {
  local plat=""
  local arch=""
  case "$OS_NAME" in
    Darwin) plat="darwin" ;;
    Linux)  plat="linux" ;;
    *) return 1 ;;
  esac
  case "$ARCH_RAW" in
    x86_64|amd64) arch="x64" ;;
    arm64|aarch64) arch="arm64" ;;
    *) return 1 ;;
  esac

  echo "🌐 Lade aktuelles Node.js LTS (${plat}-${arch}) direkt von nodejs.org (ohne Root-Rechte)..."
  local lts_ver
  lts_ver="$(curl -fsSL https://nodejs.org/dist/index.json | grep -oE '"version":"v[0-9]+\.[0-9]+\.[0-9]+"[^}]*"lts":"[^"]+"' | head -n 1 | grep -oE 'v[0-9]+\.[0-9]+\.[0-9]+' || true)"
  if [ -z "$lts_ver" ]; then
    lts_ver="v22.14.0"
  fi
  local url="https://nodejs.org/dist/${lts_ver}/node-${lts_ver}-${plat}-${arch}.tar.gz"
  local tmp_tgz="/tmp/node-${lts_ver}-${plat}-${arch}.tar.gz"
  curl -fsSL "$url" -o "$tmp_tgz"
  mkdir -p "$HOME/.local/nodejs"
  rm -rf "$HOME/.local/nodejs"/*
  tar -xzf "$tmp_tgz" --strip-components=1 -C "$HOME/.local/nodejs"
  rm -f "$tmp_tgz"
  export PATH="$HOME/.local/nodejs/bin:$PATH"
  append_path_to_profiles "$HOME/.local/nodejs/bin"
}

echo ""
echo "🏛️  GründerWerk — Vollautomatische Installation (${OS_NAME} / ${ARCH_RAW})"

# 1. Node.js (18+) & npm prüfen und bei Bedarf automatisch installieren
NODE_MAJOR="$(get_node_major)"
if [ "$NODE_MAJOR" -lt 18 ] || ! command -v npm >/dev/null 2>&1; then
  echo "📦 Node.js 18+ inkl. npm benötigt (aktuell: v${NODE_MAJOR}) — installiere Node.js LTS automatisch..."
  if [ "$OS_NAME" = "Darwin" ] && command -v brew >/dev/null 2>&1; then
    brew install node || install_node_direct_tarball
  else
    # Direktes offizielles Node.js LTS-Tarball liefert auf JEDEM Linux/macOS garantiert Node 22+ & npm!
    install_node_direct_tarball || install_sys_pkg "node" "nodejs" || true
  fi
  NODE_MAJOR="$(get_node_major)"
  if [ "$NODE_MAJOR" -lt 18 ] || ! command -v npm >/dev/null 2>&1; then
    echo "❌ Node.js 18+ inkl. npm konnte nicht automatisch eingerichtet werden."
    echo "   Bitte installiere Node.js LTS einmalig von https://nodejs.org/ und starte diesen Befehl erneut."
    exit 1
  fi
fi
echo "✅ Node.js bereit: $(node -v) · npm $(npm -v)"

# 2. Git prüfen & bei Bedarf automatisch mitinstallieren
if ! command -v git >/dev/null 2>&1; then
  echo "📦 Git nicht gefunden — installiere Git automatisch mit..."
  if [ "$OS_NAME" = "Darwin" ]; then
    if command -v brew >/dev/null 2>&1; then
      brew install git || true
    else
      echo "ℹ️  Starte macOS Command Line Tools für Git (falls Dialog erscheint, bitte bestätigen)..."
      xcode-select --install 2>/dev/null || true
    fi
  else
    install_sys_pkg "git" "git" || echo "ℹ️  Git konnte ohne Root-Rechte nicht installiert werden (Tarball-Installation läuft trotzdem!)."
  fi
fi
if command -v git >/dev/null 2>&1; then
  echo "✅ Git bereit: $(git --version)"
fi

# 3. Beschreibbaren globalen npm-Prefix sicherstellen (verhindert EACCES auf macOS & Linux!)
NPM_PREFIX="$(npm prefix -g 2>/dev/null || true)"
if [ -z "$NPM_PREFIX" ] || [ ! -w "$NPM_PREFIX" ]; then
  mkdir -p "$HOME/.npm-global/bin"
  npm config set prefix "$HOME/.npm-global"
  export PATH="$HOME/.npm-global/bin:$PATH"
  append_path_to_profiles "$HOME/.npm-global/bin"
  echo "🔧 Benutzer-lokaler npm-Ordner aktiviert (~/.npm-global — kein sudo nötig!)."
fi

# 4. GründerWerk installieren
SCRIPT_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/bin/gruenderwerk.mjs" ]; then
  chmod +x "$SCRIPT_DIR/bin/gruenderwerk.mjs" "$SCRIPT_DIR/bin/create-shortcut.mjs"
  [ -f "$SCRIPT_DIR/start-app.sh" ] && chmod +x "$SCRIPT_DIR/start-app.sh"
  echo "📦 Registriere Terminal-Befehl 'gruenderwerk' & Desktop-Icon..."
  (cd "$SCRIPT_DIR" && npm link) || echo "ℹ️  Hinweis: Start jederzeit über 'npm run app' im Projektordner."
  node "$SCRIPT_DIR/bin/create-shortcut.mjs"
else
  echo "📦 Lade & installiere GründerWerk (inkl. Desktop-Icon) frisch von GitHub..."
  npm install -g "$TARBALL_URL" --force
fi

echo ""
echo "🚀 Fertig! Du findest GründerWerk jetzt als App-Icon auf deinem Desktop (und kannst es jederzeit mit 'gruenderwerk' im Terminal starten)."
echo "🔄 Künftige Updates gehen direkt im Spiel über '🔄 Updates prüfen'."
echo ""
