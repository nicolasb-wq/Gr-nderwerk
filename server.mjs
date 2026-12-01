import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkUpdateStatus, applyUpdateNow } from './bin/updater.mjs';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PUBLIC_DIR = join(__dirname, 'public');
const DATA_DIR = join(__dirname, 'data');
const LEADERBOARD_FILE = join(DATA_DIR, 'leaderboard.json');
const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function safeNum(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

async function readLeaderboard() {
  try {
    if (!existsSync(LEADERBOARD_FILE)) return [];
    const raw = await readFile(LEADERBOARD_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveLeaderboard(entries) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(LEADERBOARD_FILE, JSON.stringify(entries.slice(0, 200), null, 2), 'utf8');
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/api/leaderboard' && req.method === 'GET') {
      const group = (url.searchParams.get('gruppe') || '').trim().toUpperCase();
      const all = await readLeaderboard();
      const filtered = group ? all.filter((e) => (e.groupCode || '') === group) : all;
      filtered.sort((a, b) => safeNum(b.finalScore) - safeNum(a.finalScore));
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ entries: filtered.slice(0, 25) }));
      return;
    }

    if (url.pathname === '/api/leaderboard' && req.method === 'POST') {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 32_000) break;
      }
      let payload;
      try {
        payload = JSON.parse(body || '{}');
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Ungültiges JSON' }));
        return;
      }

      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        companyName: String(payload.companyName || 'Unbekanntes Unternehmen').slice(0, 40),
        founderName: String(payload.founderName || 'Founder').slice(0, 32),
        archetype: String(payload.archetype || ''),
        mode: String(payload.mode || 'casual'),
        groupCode: String(payload.groupCode || '').trim().toUpperCase().slice(0, 20),
        monthsSurvived: Math.max(0, Math.round(safeNum(payload.monthsSurvived, 0))),
        founderWealth: Math.round(safeNum(payload.founderWealth, 0)),
        impactMultiplier: Number(safeNum(payload.impactMultiplier, 1).toFixed(2)),
        finalScore: Math.round(safeNum(payload.finalScore, 0)),
        rankTitle: String(payload.rankTitle || ''),
        createdAt: new Date().toISOString()
      };
      const all = await readLeaderboard();
      all.push(entry);
      all.sort((a, b) => safeNum(b.finalScore) - safeNum(a.finalScore));
      await saveLeaderboard(all);
      res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, entry }));
      return;
    }

    if (url.pathname === '/api/update/status' && req.method === 'GET') {
      const status = await checkUpdateStatus();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(status));
      return;
    }

    if (url.pathname === '/api/update/apply' && req.method === 'POST') {
      const result = await applyUpdateNow();
      res.writeHead(result.ok ? 200 : 500, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(result));
      return;
    }

    if (url.pathname.startsWith('/api/')) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: 'Not found' }));
      return;
    }

    let reqPath = url.pathname === '/' ? '/index.html' : url.pathname;
    const safePath = normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
    let filePath = join(PUBLIC_DIR, safePath);

    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    let fileExists = existsSync(filePath);
    if (fileExists) {
      const st = await stat(filePath);
      if (st.isDirectory()) {
        filePath = join(filePath, 'index.html');
        fileExists = existsSync(filePath);
      }
    }

    if (!fileExists) {
      if (extname(safePath)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      filePath = join(PUBLIC_DIR, 'index.html');
    }

    const content = await readFile(filePath);
    const ext = extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Server error: ${err.message}`);
  }
});

export function startGruenderWerkServer(preferredPort = PORT) {
  return new Promise((resolve, reject) => {
    let portToTry = preferredPort;
    const onError = (err) => {
      if (err.code === 'EADDRINUSE' && portToTry < preferredPort + 20) {
        portToTry += 1;
        server.listen(portToTry, '127.0.0.1');
      } else {
        reject(err);
      }
    };
    server.on('error', onError);
    server.once('listening', () => {
      server.off('error', onError);
      const addr = server.address();
      const activePort = typeof addr === 'object' && addr ? addr.port : portToTry;
      resolve({ server, port: activePort, url: `http://127.0.0.1:${activePort}` });
    });
    server.listen(portToTry, '127.0.0.1');
  });
}

const isDirectRun =
  process.argv[1] &&
  normalize(process.argv[1]).toLowerCase() === normalize(fileURLToPath(import.meta.url)).toLowerCase();

if (isDirectRun) {
  startGruenderWerkServer(PORT).then(({ port }) => {
    console.log(`GruenderWerk Simulation laeuft auf http://localhost:${port}`);
  });
}
