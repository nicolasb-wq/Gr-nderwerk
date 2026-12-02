# GründerWerk — Vollautomatischer 1-Zeilen-Installer für Windows
# Installiert bei Bedarf automatisch Node.js LTS, Git und die GründerWerk Desktop-App!
# Ausführen in Windows PowerShell:
#   irm https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-windows.ps1 | iex

$ErrorActionPreference = 'Stop'
$TarballUrl = 'https://github.com/nicolasb-wq/Gr-nderwerk/archive/refs/heads/main.tar.gz'

function Refresh-SessionPath {
  $machinePath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
  $userPath = [System.Environment]::GetEnvironmentVariable('Path', 'User')
  $combined = @($machinePath, $userPath) -join ';'
  if ($combined) { $env:Path = $combined }
  # Standard-Installationspfade sicherheitshalber ergänzen
  foreach ($p in @('C:\Program Files\nodejs', 'C:\Program Files\Git\cmd', "$env:APPDATA\npm")) {
    if ((Test-Path $p) -and ($env:Path -notlike "*$p*")) {
      $env:Path = "$env:Path;$p"
    }
  }
}

Write-Host "`n🏛️  GründerWerk v8 — Vollautomatische Installation (Windows)" -ForegroundColor Cyan

$hasWinget = [bool](Get-Command winget -ErrorAction SilentlyContinue)

# 1. Node.js (18+) prüfen & bei Bedarf automatisch installieren
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  if ($hasWinget) {
    Write-Host "📦 Node.js nicht gefunden — installiere Node.js LTS automatisch über winget..." -ForegroundColor Yellow
    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
    Refresh-SessionPath
  }
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js (Version 18+) konnte nicht automatisch gefunden werden." -ForegroundColor Red
    Write-Host "   Bitte installiere Node.js einmalig von https://nodejs.org/ und führe diesen Befehl erneut aus." -ForegroundColor Yellow
    exit 1
  }
} else {
  Write-Host "✅ Node.js gefunden: $(node -v)" -ForegroundColor Green
}

# 2. Git prüfen & bei Bedarf automatisch mitinstallieren
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  if ($hasWinget) {
    Write-Host "📦 Git nicht gefunden — installiere Git automatisch über winget..." -ForegroundColor Yellow
    try {
      winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
      Refresh-SessionPath
    } catch {
      Write-Host "ℹ️  Git-Installation übersprungen (GründerWerk funktioniert dank Tarball-Download trotzdem!)." -ForegroundColor DarkYellow
    }
  } else {
    Write-Host "ℹ️  winget nicht verfügbar — Git wird übersprungen (Tarball-Installation läuft trotzdem!)." -ForegroundColor DarkYellow
  }
} else {
  Write-Host "✅ Git gefunden: $(git --version)" -ForegroundColor Green
}

# 3. GründerWerk installieren (mit npm.cmd — umgeht PowerShell ExecutionPolicy-Sperren!)
$npmBin = if (Get-Command npm.cmd -ErrorAction SilentlyContinue) { 'npm.cmd' } else { 'npm' }
$ScriptPath = if ($MyInvocation.MyCommand.Path) { Split-Path -Parent $MyInvocation.MyCommand.Path } else { '' }
$IsLocalRepo = $ScriptPath -and (Test-Path (Join-Path $ScriptPath 'bin\gruenderwerk.mjs'))

if ($IsLocalRepo) {
  Push-Location $ScriptPath
  try {
    Write-Host "📦 Registriere Terminal-Befehl 'gruenderwerk'..." -ForegroundColor Yellow
    & $npmBin link | Out-Null
    node .\bin\create-shortcut.mjs
  } finally {
    Pop-Location
  }
} else {
  Write-Host "📦 Lade & installiere GründerWerk (inkl. Desktop-Icon) direkt von GitHub..." -ForegroundColor Yellow
  & $npmBin install -g $TarballUrl --force
}

Refresh-SessionPath

Write-Host "`n🚀 Fertig! Du kannst GründerWerk jetzt per Doppelklick auf das Desktop-Icon 'GründerWerk' oder im Terminal mit 'gruenderwerk.cmd' starten!" -ForegroundColor Green
Write-Host "🔄 Künftige Updates gehen ganz einfach direkt im Spiel über '🔄 Updates prüfen'.`n" -ForegroundColor Cyan
