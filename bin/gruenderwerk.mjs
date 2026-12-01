#!/usr/bin/env node
// GründerWerk — Lokaler Desktop-App-Starter (Windows, macOS & Linux)
// Startet den eingebauten Server auf einem freien lokalen Port und öffnet das Spiel
// direkt als eigenständiges Desktop-App-Fenster (ohne Browser-Adresszeile).

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { startGruenderWerkServer } from '../server.mjs';
import { checkUpdateStatus, applyUpdateNow } from './updater.mjs';

const rawArgs = process.argv.slice(2);
const args = new Set(rawArgs);
const noOpen = args.has('--no-open');
const runUpdateOnly = args.has('--update') || args.has('update');
const preferredPort = Number(process.env.PORT || 4173);

function findDesktopBrowser() {
  const platform = process.platform;
  if (platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || '';
    const programFiles = process.env.PROGRAMFILES || 'C:\\Program Files';
    const programFilesX86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
    const candidates = [
      join(programFilesX86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      join(programFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(programFiles, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe')
    ];
    return candidates.find((p) => existsSync(p)) || null;
  }
  if (platform === 'darwin') {
    const candidates = [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
    ];
    return candidates.find((p) => existsSync(p)) || null;
  }
  const linuxCandidates = [
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
    '/usr/bin/brave-browser'
  ];
  return linuxCandidates.find((p) => existsSync(p)) || null;
}

function launchDesktopWindow(url) {
  const browserBin = findDesktopBrowser();
  if (browserBin) {
    console.log(`🖥️  Öffne GründerWerk als Desktop-App-Fenster (${browserBin})...`);
    const child = spawn(browserBin, [`--app=${url}`, '--window-size=1380,880'], {
      detached: true,
      stdio: 'ignore'
    });
    child.unref();
    return;
  }

  console.log(`🌐 Öffne GründerWerk im Standard-Browser (${url})...`);
  if (process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
  }
}

async function main() {
  if (runUpdateOnly) {
    console.log('\n🔄 GründerWerk — Suche nach Updates...');
    const status = await checkUpdateStatus();
    console.log(`   Installiert: v${status.currentVersion}${status.localSha ? ` (${status.localSha})` : ''} · Modus: ${status.installMode}`);
    if (status.online) {
      console.log(`   Neueste GitHub-Version: v${status.latestVersion}${status.latestSha ? ` (${status.latestSha})` : ''}`);
    }
    console.log('⬇️  Installiere aktuellste Version von GitHub...');
    const res = await applyUpdateNow();
    if (!res.ok) {
      console.error(`❌ ${res.message}`);
      if (res.output) console.error(res.output);
      process.exit(1);
    }
    console.log(res.message);
    console.log('🚀 Starte GründerWerk jetzt neu mit: gruenderwerk\n');
    process.exit(0);
  }

  const { server, port, url } = await startGruenderWerkServer(preferredPort);
  console.log(`\n🏛️  GründerWerk Desktop-App aktiv!`);
  console.log(`   Adresse: http://localhost:${port}`);
  console.log(`   Update:  gruenderwerk update`);
  console.log(`   Beenden: Strg + C\n`);

  if (!noOpen) {
    launchDesktopWindow(`http://localhost:${port}`);
  }

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('Fehler beim Starten von GründerWerk:', err.message);
  process.exit(1);
});
