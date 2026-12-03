#!/usr/bin/env node
// Erstellt fertige Upload-Pakete für itch.io:
//   1) dist/gruenderwerk-itch-html5.zip   -> Direkt im Browser auf itch.io spielbar (index.html im ZIP-Root!)
//   2) dist/gruenderwerk-desktop-all-os.zip -> Offline-Desktop-Paket für Windows, macOS & Linux (inkl. Auto-Installer)

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC_DIR = join(ROOT, 'public');
const DIST_DIR = join(ROOT, 'dist');

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const ver = pkg.version || '21.0.0';

mkdirSync(DIST_DIR, { recursive: true });

const html5Zip = join(DIST_DIR, `gruenderwerk-itch-html5-v${ver}.zip`);
const html5Latest = join(DIST_DIR, 'gruenderwerk-itch-html5.zip');
const desktopZip = join(DIST_DIR, `gruenderwerk-desktop-all-os-v${ver}.zip`);
const desktopLatest = join(DIST_DIR, 'gruenderwerk-desktop-all-os.zip');

for (const f of [html5Zip, html5Latest, desktopZip, desktopLatest]) {
  if (existsSync(f)) rmSync(f, { force: true });
}

function zipDirContents(cwd, targets, outZip) {
  if (process.platform === 'win32') {
    const paths = targets.map((t) => `'${join(cwd, t).replace(/'/g, "''")}'`).join(', ');
    const cmd = `Compress-Archive -Path ${paths} -DestinationPath '${outZip.replace(/'/g, "''")}' -Force`;
    const r = spawnSync('powershell', ['-NoProfile', '-Command', cmd], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('Compress-Archive fehlgeschlagen');
    return;
  }
  const hasZip = spawnSync('which', ['zip'], { stdio: 'ignore' }).status === 0;
  if (hasZip) {
    const r = spawnSync('zip', ['-r', '-q', outZip, ...targets], { cwd, stdio: 'inherit' });
    if (r.status !== 0) throw new Error('zip fehlgeschlagen');
    return;
  }
  // Fallback über Python zipfile (immer vorhanden auf Linux/macOS)
  const py = `
import os, sys, zipfile
cwd, out_zip, targets = sys.argv[1], sys.argv[2], sys.argv[3:]
with zipfile.ZipFile(out_zip, 'w', zipfile.ZIP_DEFLATED) as zf:
  for t in targets:
    full = os.path.join(cwd, t)
    if os.path.isfile(full):
      zf.write(full, t)
    elif os.path.isdir(full):
      for root, _, files in os.walk(full):
        for fn in files:
          p = os.path.join(root, fn)
          rel = os.path.relpath(p, cwd)
          zf.write(p, rel)
`;
  const r = spawnSync('python3', ['-c', py, cwd, outZip, ...targets], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('python3 zipfile fehlgeschlagen');
}

// 1) itch.io HTML5 ZIP (index.html direkt im Root!)
const publicEntries = ['index.html', 'manifest.webmanifest', 'sw.js', 'styles', 'js', 'assets'];
zipDirContents(PUBLIC_DIR, publicEntries, html5Zip);
zipDirContents(PUBLIC_DIR, publicEntries, html5Latest);

// 2) Desktop All-OS Download ZIP
const desktopEntries = [
  'public',
  'bin',
  'server.mjs',
  'package.json',
  'start-app.bat',
  'start-app.sh',
  'install-windows.ps1',
  'install-unix.sh',
  'README.md',
  'LICENSE'
].filter((e) => existsSync(join(ROOT, e)));
zipDirContents(ROOT, desktopEntries, desktopZip);
zipDirContents(ROOT, desktopEntries, desktopLatest);

const kb = (p) => `${Math.round(statSync(p).size / 1024).toLocaleString('de-DE')} KB`;
console.log(`\n✅ itch.io Upload-Pakete für v${ver} erfolgreich erstellt!`);
console.log(`   🌐 HTML5 Browser-Spiel (itch.io): ${html5Latest} (${kb(html5Latest)})`);
console.log(`   💻 Desktop All-OS Download:       ${desktopLatest} (${kb(desktopLatest)})`);
console.log(`   📖 Anleitung: siehe ITCH_IO_UPLOAD_GUIDE.md\n`);
