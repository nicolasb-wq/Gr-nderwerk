# GründerWerk — Einfacher 1-Klick-Installer für Windows
# Funktioniert sowohl lokal im Projektordner als auch direkt per PowerShell-Einzeiler:
#   irm https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-windows.ps1 | iex

$ErrorActionPreference = 'Stop'

Write-Host "`n🏛️  GründerWerk — Einfache App-Installation (Windows)" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "❌ Node.js (Version 18+) wird benötigt." -ForegroundColor Red
  Write-Host "   Einfach hier herunterladen & installieren: https://nodejs.org/" -ForegroundColor Yellow
  exit 1
}

$ScriptPath = if ($MyInvocation.MyCommand.Path) { Split-Path -Parent $MyInvocation.MyCommand.Path } else { '' }
$IsLocalRepo = $ScriptPath -and (Test-Path (Join-Path $ScriptPath 'bin\gruenderwerk.mjs'))

if ($IsLocalRepo) {
  Push-Location $ScriptPath
  try {
    if (Get-Command npm -ErrorAction SilentlyContinue) {
      Write-Host "📦 Registriere Terminal-Befehl 'gruenderwerk'..." -ForegroundColor Yellow
      npm link | Out-Null
    }
    node .\bin\create-shortcut.mjs
  } finally {
    Pop-Location
  }
} else {
  Write-Host "📦 Lade & installiere GründerWerk direkt von GitHub..." -ForegroundColor Yellow
  npm install -g github:nicolasb-wq/Gr-nderwerk
}

# Sicherstellen, dass der globale npm-Ordner auch in dieser laufenden PowerShell aktiv ist
if (Get-Command npm -ErrorAction SilentlyContinue) {
  $npmPrefix = (npm prefix -g 2>$null).Trim()
  if ($npmPrefix -and (Test-Path $npmPrefix) -and ($env:Path -notlike "*$npmPrefix*")) {
    $env:Path = "$env:Path;$npmPrefix"
  }
}

Write-Host "`n🚀 Fertig! Du kannst GründerWerk jetzt jederzeit per Doppelklick auf das Desktop-Icon 'GründerWerk' oder im Terminal mit 'gruenderwerk' starten!`n" -ForegroundColor Green
