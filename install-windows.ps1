# GründerWerk — Vollautomatischer All-in-One-Installer für Windows (x64 & ARM64)
# Installiert automatisch Node.js LTS (18+), Git und die GründerWerk Desktop-App inkl. Desktop-Icon!
# Ausführen in Windows PowerShell:
#   irm https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/install-windows.ps1 | iex

$ErrorActionPreference = 'Stop'
$CacheBust = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
$TarballUrl = "https://github.com/nicolasb-wq/Gr-nderwerk/archive/refs/heads/main.tar.gz?t=$CacheBust"

function Refresh-SessionPath {
  $machinePath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
  $userPath = [System.Environment]::GetEnvironmentVariable('Path', 'User')
  $combined = @($machinePath, $userPath) -join ';'
  if ($combined) { $env:Path = $combined }
  foreach ($p in @(
    'C:\Program Files\nodejs',
    'C:\Program Files (x86)\nodejs',
    'C:\Program Files\Git\cmd',
    'C:\Program Files\Git\bin',
    "$env:LOCALAPPDATA\Programs\Git\cmd",
    "$env:APPDATA\npm"
  )) {
    if ((Test-Path $p) -and ($env:Path -notlike "*$p*")) {
      $env:Path = "$env:Path;$p"
    }
  }
}

function Get-NodeMajorVersion {
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { return 0 }
  try {
    $v = (node -v 2>$null).Trim().TrimStart('v')
    return [int]($v.Split('.')[0])
  } catch {
    return 0
  }
}

function Install-NodeDirectMsi {
  Write-Host "🌐 Lade offiziellen Node.js LTS Installer direkt von nodejs.org..." -ForegroundColor Yellow
  $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
  $index = Invoke-RestMethod -Uri 'https://nodejs.org/dist/index.json' -UseBasicParsing
  $lts = $index | Where-Object { $_.lts -ne $false } | Select-Object -First 1
  if (-not $lts) { throw "Konnte keine Node.js LTS-Version ermitteln." }
  $ver = $lts.version
  $msiUrl = "https://nodejs.org/dist/$ver/node-$ver-$arch.msi"
  $msiPath = Join-Path $env:TEMP "node-$ver-$arch.msi"
  Invoke-WebRequest -Uri $msiUrl -OutFile $msiPath -UseBasicParsing
  Write-Host "⚙️  Installiere Node.js $ver ($arch)..." -ForegroundColor Yellow
  $proc = Start-Process msiexec.exe -ArgumentList "/i `"$msiPath`" /qn /norestart" -Wait -PassThru
  Remove-Item $msiPath -Force -ErrorAction SilentlyContinue
  if ($proc.ExitCode -ne 0 -and $proc.ExitCode -ne 3010) {
    throw "Node.js MSI-Installation fehlgeschlagen (ExitCode $($proc.ExitCode))."
  }
  Refresh-SessionPath
}

function Install-GitDirectExe {
  Write-Host "🌐 Lade offiziellen Git-for-Windows Installer direkt von GitHub..." -ForegroundColor Yellow
  $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { '64-bit' }
  $rel = Invoke-RestMethod -Uri 'https://api.github.com/repos/git-for-windows/git/releases/latest' -Headers @{ 'User-Agent' = 'GruenderWerk-Installer' } -UseBasicParsing
  $asset = $rel.assets | Where-Object { $_.name -match "^Git-.*-$arch\.exe$" } | Select-Object -First 1
  if (-not $asset) { $asset = $rel.assets | Where-Object { $_.name -match '^Git-.*-64-bit\.exe$' } | Select-Object -First 1 }
  if (-not $asset) { throw "Kein passender Git-Installer gefunden." }
  $exePath = Join-Path $env:TEMP $asset.name
  Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $exePath -UseBasicParsing
  Write-Host "⚙️  Installiere $($asset.name)..." -ForegroundColor Yellow
  Start-Process $exePath -ArgumentList '/VERYSILENT /NORESTART /NOCANCEL /SP-' -Wait
  Remove-Item $exePath -Force -ErrorAction SilentlyContinue
  Refresh-SessionPath
}

Write-Host "`n🏛️  GründerWerk — Vollautomatische Installation (Windows)" -ForegroundColor Cyan
Refresh-SessionPath

$hasWinget = [bool](Get-Command winget -ErrorAction SilentlyContinue)
$hasChoco = [bool](Get-Command choco -ErrorAction SilentlyContinue)

# 1. Node.js (18+) prüfen & bei Bedarf automatisch installieren (winget -> choco -> Direct MSI)
$nodeMajor = Get-NodeMajorVersion
if ($nodeMajor -lt 18) {
  Write-Host "📦 Node.js 18+ wird benötigt (aktuell: v$nodeMajor) — installiere Node.js LTS automatisch..." -ForegroundColor Yellow
  if ($hasWinget) {
    try {
      winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
      Refresh-SessionPath
    } catch { }
  }
  if ((Get-NodeMajorVersion) -lt 18 -and $hasChoco) {
    try {
      choco install nodejs-lts -y
      Refresh-SessionPath
    } catch { }
  }
  if ((Get-NodeMajorVersion) -lt 18) {
    try {
      Install-NodeDirectMsi
    } catch {
      Write-Host "⚠️  Direkt-Download fehlgeschlagen: $($_.Exception.Message)" -ForegroundColor DarkYellow
    }
  }
  if ((Get-NodeMajorVersion) -lt 18) {
    Write-Host "❌ Node.js (Version 18+) konnte nicht automatisch installiert werden." -ForegroundColor Red
    Write-Host "   Bitte installiere Node.js LTS einmalig von https://nodejs.org/ und starte diesen Befehl erneut." -ForegroundColor Yellow
    exit 1
  }
}
Write-Host "✅ Node.js bereit: $(node -v)" -ForegroundColor Green

# 2. Git prüfen & bei Bedarf automatisch mitinstallieren (winget -> choco -> Direct Git-for-Windows)
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "📦 Git nicht gefunden — installiere Git automatisch mit..." -ForegroundColor Yellow
  if ($hasWinget) {
    try {
      winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
      Refresh-SessionPath
    } catch { }
  }
  if (-not (Get-Command git -ErrorAction SilentlyContinue) -and $hasChoco) {
    try {
      choco install git -y
      Refresh-SessionPath
    } catch { }
  }
  if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    try {
      Install-GitDirectExe
    } catch {
      Write-Host "ℹ️  Git-Direktinstallation übersprungen ($($_.Exception.Message)) — GründerWerk installiert trotzdem per Tarball!" -ForegroundColor DarkYellow
    }
  }
}
if (Get-Command git -ErrorAction SilentlyContinue) {
  Write-Host "✅ Git bereit: $(git --version)" -ForegroundColor Green
}

# 3. GründerWerk installieren (mit npm.cmd — umgeht PowerShell ExecutionPolicy-Sperren!)
$npmBin = if (Get-Command npm.cmd -ErrorAction SilentlyContinue) { 'npm.cmd' } else { 'npm' }
$ScriptPath = if ($MyInvocation.MyCommand.Path) { Split-Path -Parent $MyInvocation.MyCommand.Path } else { '' }
$IsLocalRepo = $ScriptPath -and (Test-Path (Join-Path $ScriptPath 'bin\gruenderwerk.mjs'))

if ($IsLocalRepo) {
  Push-Location $ScriptPath
  try {
    Write-Host "📦 Registriere Terminal-Befehl 'gruenderwerk' & Desktop-Icon..." -ForegroundColor Yellow
    & $npmBin link | Out-Null
    node .\bin\create-shortcut.mjs
  } finally {
    Pop-Location
  }
} else {
  Write-Host "📦 Lade & installiere GründerWerk (inkl. Desktop-Icon) frisch von GitHub..." -ForegroundColor Yellow
  & $npmBin install -g $TarballUrl --force
}

Refresh-SessionPath

Write-Host "`n🚀 Fertig! Du kannst GründerWerk jetzt per Doppelklick auf das Desktop-Icon 'GründerWerk' oder im Terminal mit 'gruenderwerk.cmd' starten!" -ForegroundColor Green
Write-Host "🔄 Künftige Updates gehen ganz einfach direkt im Spiel über '🔄 Updates prüfen'.`n" -ForegroundColor Cyan
