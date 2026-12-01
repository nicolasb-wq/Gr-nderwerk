# GründerWerk — Lokaler Windows-Installer
# Installiert den globalen Terminal-Befehl "gruenderwerk" und erstellt eine Desktop-Verknüpfung.

$ErrorActionPreference = 'Stop'
$ProjectDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "`n🏛️  GründerWerk — Lokale App-Installation (Windows)" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "❌ Node.js (Version 18+) wird benötigt: https://nodejs.org/" -ForegroundColor Red
  exit 1
}

Push-Location $ProjectDir
try {
  if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host "📦 Registriere Terminal-Befehl 'gruenderwerk' (npm link)..." -ForegroundColor Yellow
    npm link | Out-Null
  }
} catch {
  Write-Host "ℹ️  Hinweis: 'npm link' übersprungen ($($_.Exception.Message)). Start funktioniert jederzeit über start-app.bat oder 'npm run app'." -ForegroundColor DarkYellow
} finally {
  Pop-Location
}

# Desktop-Verknuepfung erstellen
$DesktopDir = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopDir 'GründerWerk.lnk'
$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = Join-Path $ProjectDir 'start-app.bat'
$Shortcut.WorkingDirectory = $ProjectDir
$Shortcut.Description = 'GründerWerk — Unternehmens-, Immobilien- & Lebens-Simulation'
$Shortcut.WindowStyle = 7
$Shortcut.Save()

Write-Host "✅ Desktop-Verknüpfung erstellt: $ShortcutPath" -ForegroundColor Green
Write-Host "🚀 Du kannst GründerWerk jetzt jederzeit per Doppelklick auf 'GründerWerk' oder im Terminal mit 'gruenderwerk' starten!`n" -ForegroundColor Green
