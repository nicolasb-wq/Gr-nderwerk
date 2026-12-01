#!/usr/bin/env node
// GründerWerk — Lokaler Desktop-App-Starter (Windows, macOS & Linux)
// Startet den eingebauten Server auf einem freien lokalen Port und öffnet das Spiel
// direkt als eigenständiges Desktop-App-Fenster (ohne Browser-Adresszeile).

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { startGruenderWerkServer } from '../server.mjs';

const args = new Set(process.argv.slice(2));
const noOpen = args.has('--no-open');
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
  const { server, port, url } = await startGruenderWerkServer(preferredPort);
  console.log(`\n🏛️  GründerWerk Desktop-App aktiv!`);
  console.log(`   Adresse: http://localhost:${port}`);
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
