#!/usr/bin/env node
// Erstellt automatisch das GründerWerk App-Icon auf dem Desktop (Windows, macOS & Linux).
// Läuft automatisch nach `npm install -g github:nicolasb-wq/Gr-nderwerk` oder manuell via `npm run shortcut`.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = fileURLToPath(new URL('..', import.meta.url));
const iconIco = join(projectDir, 'public', 'assets', 'gruenderwerk.ico');
const iconPng = join(projectDir, 'public', 'assets', 'app-icon.png');
const iconSvg = join(projectDir, 'public', 'assets', 'app-icon.svg');
const batFile = join(projectDir, 'start-app.bat');
const launcherMjs = join(projectDir, 'bin', 'gruenderwerk.mjs');

function setupWindows() {
  const esc = (s) => s.replace(/'/g, "''");
  const psScript = [
    "$DesktopDir = [Environment]::GetFolderPath('Desktop')",
    "if ($DesktopDir -and (Test-Path $DesktopDir)) {",
    "  $ShortcutPath = Join-Path $DesktopDir 'GründerWerk.lnk'",
    "  $WshShell = New-Object -ComObject WScript.Shell",
    "  $Shortcut = $WshShell.CreateShortcut($ShortcutPath)",
    `  $Shortcut.TargetPath = '${esc(batFile)}'`,
    `  $Shortcut.WorkingDirectory = '${esc(projectDir)}'`,
    `  if (Test-Path '${esc(iconIco)}') { $Shortcut.IconLocation = '${esc(iconIco)},0' }`,
    "  $Shortcut.Description = 'GründerWerk — Unternehmens-, Immobilien- & Lebens-Simulation'",
    "  $Shortcut.WindowStyle = 7",
    "  $Shortcut.Save()",
    "  Write-Host ('✅ Desktop-App-Icon erstellt: ' + $ShortcutPath)",
    "}",
    // Globalen npm-Ordner bei Bedarf automatisch im Windows-Benutzer-PATH ergänzen (mit npm.cmd statt npm.ps1!)
    "if (Get-Command npm.cmd -ErrorAction SilentlyContinue) {",
    "  $npmPrefix = (npm.cmd prefix -g 2>$null).Trim()",
    "  if ($npmPrefix -and (Test-Path $npmPrefix)) {",
    "    $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')",
    "    if (-not $userPath) { $userPath = '' }",
    "    if ($userPath -notlike \"*$npmPrefix*\") {",
    "      $newPath = if ($userPath) { \"$userPath;$npmPrefix\" } else { $npmPrefix }",
    "      [Environment]::SetEnvironmentVariable('Path', $newPath, 'User')",
    "      Write-Host ('✅ Terminal-Befehl \"gruenderwerk\" aktiviert (PATH ergänzt: ' + $npmPrefix + ')')",
    "    }",
    "  }",
    "}"
  ].join('\n');

  spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', psScript], {
    stdio: 'inherit'
  });
}

function createMacAppBundle(appPath) {
  const contentsDir = join(appPath, 'Contents');
  const macosDir = join(contentsDir, 'MacOS');
  const resourcesDir = join(contentsDir, 'Resources');

  mkdirSync(macosDir, { recursive: true });
  mkdirSync(resourcesDir, { recursive: true });

  // Info.plist für natives macOS .app-Paket
  const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>GründerWerk</string>
  <key>CFBundleDisplayName</key>
  <string>GründerWerk</string>
  <key>CFBundleIdentifier</key>
  <string>io.gruenderwerk.desktop</string>
  <key>CFBundleVersion</key>
  <string>6.0.0</string>
  <key>CFBundleShortVersionString</key>
  <string>6.0.0</string>
  <key>CFBundleExecutable</key>
  <string>gruenderwerk-launch</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>LSUIElement</key>
  <true/>
</dict>
</plist>
`;
  writeFileSync(join(contentsDir, 'Info.plist'), infoPlist);

  // Start-Skript, das Node.js auch aus Finder/Desktop zuverlässig findet (Homebrew, nvm, System)
  const safeLauncher = launcherMjs.replace(/"/g, '\\"');
  const launchScript = `#!/usr/bin/env bash
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/nodejs/bin:$HOME/.npm-global/bin:$HOME/.volta/bin:$HOME/.asdf/shims:$PATH"
if ! command -v node >/dev/null 2>&1 && [ -d "$HOME/.nvm/versions/node" ]; then
  LATEST_NVM="$(ls -1 "$HOME/.nvm/versions/node" | sort -V | tail -n 1)"
  export PATH="$HOME/.nvm/versions/node/$LATEST_NVM/bin:$PATH"
fi
NODE_BIN="$(command -v node || echo "${process.execPath}")"
exec "$NODE_BIN" "${safeLauncher}"
`;
  writeFileSync(join(macosDir, 'gruenderwerk-launch'), launchScript, { mode: 0o755 });

  // PNG -> natives macOS AppIcon.icns konvertieren (mit macOS-Bordmitteln sips + iconutil)
  if (existsSync(iconPng)) {
    const iconsetDir = join(tmpdir(), `gruenderwerk-${process.pid}.iconset`);
    try {
      mkdirSync(iconsetDir, { recursive: true });
      const sizes = [
        [16, 'icon_16x16.png'],
        [32, 'icon_16x16@2x.png'],
        [32, 'icon_32x32.png'],
        [64, 'icon_32x32@2x.png'],
        [128, 'icon_128x128.png'],
        [256, 'icon_128x128@2x.png'],
        [256, 'icon_256x256.png'],
        [512, 'icon_256x256@2x.png'],
        [512, 'icon_512x512.png']
      ];
      for (const [px, name] of sizes) {
        spawnSync('sips', ['-z', String(px), String(px), iconPng, '--out', join(iconsetDir, name)], {
          stdio: 'ignore'
        });
      }
      spawnSync('iconutil', ['-c', 'icns', iconsetDir, '-o', join(resourcesDir, 'AppIcon.icns')], {
        stdio: 'ignore'
      });
    } finally {
      try { rmSync(iconsetDir, { recursive: true, force: true }); } catch {}
    }
  }
}

function setupMacOS() {
  const home = process.env.HOME || '';
  if (!home) return;
  const desktopDir = join(home, 'Desktop');
  if (existsSync(desktopDir)) {
    const desktopApp = join(desktopDir, 'GründerWerk.app');
    createMacAppBundle(desktopApp);
    console.log(`✅ macOS Desktop-App erstellt: ${desktopApp}`);
  }
  const userAppsDir = join(home, 'Applications');
  if (existsSync(userAppsDir)) {
    const appPath = join(userAppsDir, 'GründerWerk.app');
    createMacAppBundle(appPath);
    console.log(`✅ macOS Programme-Eintrag erstellt: ${appPath}`);
  }
}

function setupLinux() {
  const home = process.env.HOME || '';
  if (!home) return;
  const iconPath = existsSync(iconPng) ? iconPng : iconSvg;
  const desktopEntry = [
    '[Desktop Entry]',
    'Type=Application',
    'Name=GründerWerk',
    'Comment=Unternehmens-, Immobilien- & Lebens-Simulation',
    `Exec=${process.execPath} "${launcherMjs}"`,
    `Icon=${iconPath}`,
    'Terminal=false',
    'Categories=Game;Simulation;'
  ].join('\n') + '\n';

  // 1. Desktop-Ordner erkennen (unterstützt auch ~/Schreibtisch über xdg-user-dir)
  let desktopDir = '';
  const xdg = spawnSync('xdg-user-dir', ['DESKTOP'], { encoding: 'utf8' });
  if (xdg.status === 0 && xdg.stdout && xdg.stdout.trim()) {
    desktopDir = xdg.stdout.trim();
  }
  if (!desktopDir || !existsSync(desktopDir)) {
    desktopDir = existsSync(join(home, 'Desktop'))
      ? join(home, 'Desktop')
      : existsSync(join(home, 'Schreibtisch'))
        ? join(home, 'Schreibtisch')
        : '';
  }

  if (desktopDir) {
    const desktopFile = join(desktopDir, 'GruenderWerk.desktop');
    writeFileSync(desktopFile, desktopEntry, { mode: 0o755 });
    spawnSync('gio', ['set', desktopFile, 'metadata::trusted', 'true'], { stdio: 'ignore' });
    console.log(`✅ Linux Desktop-App-Icon erstellt: ${desktopFile}`);
  }

  // 2. Anwendungsmenü-Eintrag (~/.local/share/applications)
  const appsDir = join(home, '.local', 'share', 'applications');
  mkdirSync(appsDir, { recursive: true });
  const appMenuFile = join(appsDir, 'gruenderwerk.desktop');
  writeFileSync(appMenuFile, desktopEntry, { mode: 0o755 });
  console.log(`✅ Linux App-Menü-Eintrag erstellt: ${appMenuFile}`);
}

try {
  if (process.platform === 'win32') {
    setupWindows();
  } else if (process.platform === 'darwin') {
    setupMacOS();
  } else if (process.platform === 'linux') {
    setupLinux();
  }
} catch {
  // Nie den npm-Installationsprozess abbrechen, falls kein Desktop vorhanden ist (z. B. CI/Server)
}
