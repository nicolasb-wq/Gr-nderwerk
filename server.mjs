import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { readFile, writeFile, appendFile, mkdir, stat, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, extname, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkUpdateStatus, applyUpdateNow } from './bin/updater.mjs';
import { createMultiplayerStore } from './bin/multiplayer.mjs';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PUBLIC_DIR = join(__dirname, 'public');
const DATA_DIR = join(__dirname, 'data');
const LEADERBOARD_FILE = join(DATA_DIR, 'leaderboard.json');
const CRASH_LOG_FILE = join(DATA_DIR, 'crash-reports.log');

async function logCrashEntry(entry) {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(CRASH_LOG_FILE, `${JSON.stringify({ at: new Date().toISOString(), ...entry })}\n`, 'utf8');
  } catch {
    // ignore
  }
}

// Verhindert, dass ein einzelner Netzwerk- oder Dateifehler den gesamten Server beendet!
if (!process.__gwCrashGuardInstalled) {
  process.__gwCrashGuardInstalled = true;
  process.on('uncaughtException', (err) => {
    console.error('[GründerWerk Server-Schutz] uncaughtException:', err?.message || err);
    logCrashEntry({ kind: 'server-uncaught', message: err?.message || String(err), stack: err?.stack || '' });
  });
  process.on('unhandledRejection', (reason) => {
    console.error('[GründerWerk Server-Schutz] unhandledRejection:', reason?.message || reason);
    logCrashEntry({ kind: 'server-rejection', message: reason?.message || String(reason), stack: reason?.stack || '' });
  });
}
const mpStore = createMultiplayerStore(join(DATA_DIR, 'multiplayer.json'));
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
  '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.obj': 'text/plain; charset=utf-8',
  '.mtl': 'text/plain; charset=utf-8',
  '.bin': 'application/octet-stream'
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

function findUserModelsDir() {
  const candidates = [
    process.env.GRUENDERWERK_MODELS_DIR,
    join(homedir(), 'Gruenderwerk-3D'),
    join(homedir(), 'GruenderWerk-3D')
  ].filter(Boolean);
  for (const dir of candidates) {
    if (existsSync(dir)) return resolve(dir);
  }
  return resolve(join(homedir(), 'Gruenderwerk-3D'));
}

function extractZipArchive(zipPath, destDir) {
  return new Promise((resolveDone) => {
    if (process.platform === 'win32') {
      const cmd = `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${destDir.replace(/'/g, "''")}' -Force`;
      execFile('powershell.exe', ['-NoProfile', '-Command', cmd], { timeout: 90_000, windowsHide: true }, (err) => {
        resolveDone(!err);
      });
    } else {
      execFile('unzip', ['-o', '-q', zipPath, '-d', destDir], { timeout: 90_000 }, (err) => {
        resolveDone(!err);
      });
    }
  });
}

async function scanUser3DModels(autoExtract = true) {
  const modelsDir = findUserModelsDir();
  if (!existsSync(modelsDir)) {
    return { exists: false, dir: modelsDir, zipsExtracted: 0, models: [] };
  }

  let zipsExtracted = 0;
  if (autoExtract) {
    const topEntries = await readdir(modelsDir, { withFileTypes: true });
    for (const ent of topEntries) {
      if (ent.isFile() && ent.name.toLowerCase().endsWith('.zip')) {
        const zipPath = join(modelsDir, ent.name);
        const targetSub = join(modelsDir, '_extracted', basename(ent.name, extname(ent.name)));
        if (!existsSync(targetSub)) {
          await mkdir(targetSub, { recursive: true });
          const ok = await extractZipArchive(zipPath, targetSub);
          if (ok) zipsExtracted += 1;
        }
      }
    }
  }

  const models = [];
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const ent of entries) {
      if (ent.name.startsWith('.')) continue;
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        await walk(full);
      } else if (ent.isFile()) {
        const ext = extname(ent.name).toLowerCase();
        if (['.glb', '.gltf', '.obj'].includes(ext)) {
          const st = await stat(full);
          const relPath = relative(modelsDir, full).replace(/\\/g, '/');
          models.push({
            name: ent.name,
            relPath,
            ext,
            sizeKb: Math.max(1, Math.round(st.size / 1024)),
            url: `/api/local-models/${relPath.split('/').map(encodeURIComponent).join('/')}`
          });
        }
      }
    }
  }
  await walk(modelsDir);
  models.sort((a, b) => a.relPath.localeCompare(b.relPath));

  // Automatische Kit-Zuordnung für Kenney-3D-Pakete (GLB bevorzugt)
  const glbs = models.filter((m) => m.ext === '.glb');
  const findGlb = (folderHint, fileName) => {
    const exact = glbs.find(
      (m) => m.relPath.toLowerCase().includes(folderHint.toLowerCase()) && m.name.toLowerCase() === fileName.toLowerCase()
    );
    if (exact) return exact.url;
    const byName = glbs.find((m) => m.name.toLowerCase() === fileName.toLowerCase());
    return byName ? byName.url : null;
  };

  const kits = {
    hasKenneyKits: glbs.length > 0,
    buildings: {
      elternhaus: findGlb('suburban', 'building-type-a.glb') || findGlb('commercial', 'building-a.glb'),
      schule: findGlb('commercial', 'building-m.glb') || findGlb('commercial', 'building-l.glb'),
      cafe: findGlb('commercial', 'building-d.glb') || findGlb('commercial', 'building-c.glb'),
      wohnungen: findGlb('suburban', 'building-type-k.glb') || findGlb('commercial', 'building-h.glb'),
      hq: findGlb('commercial', 'building-skyscraper-c.glb') || findGlb('commercial', 'building-skyscraper-a.glb'),
      baustelle: findGlb('industrial', 'building-f.glb') || findGlb('industrial', 'building-a.glb')
    },
    suburbanHouses: [
      findGlb('suburban', 'building-type-b.glb'),
      findGlb('suburban', 'building-type-d.glb'),
      findGlb('suburban', 'building-type-f.glb'),
      findGlb('suburban', 'building-type-m.glb'),
      findGlb('suburban', 'planter.glb')
    ].filter(Boolean),
    nature: {
      treeOak: findGlb('nature-kit', 'tree_oak.glb'),
      treeOakFall: findGlb('nature-kit', 'tree_oak_fall.glb'),
      treeDetailed: findGlb('nature-kit', 'tree_detailed.glb'),
      treePine: findGlb('nature-kit', 'tree_pineTallA.glb'),
      bush: findGlb('nature-kit', 'plant_bushDetailed.glb'),
      flowerRed: findGlb('nature-kit', 'flower_redA.glb'),
      flowerYellow: findGlb('nature-kit', 'flower_yellowA.glb'),
      flowerPurple: findGlb('nature-kit', 'flower_purpleA.glb'),
      rock: findGlb('nature-kit', 'rock_largeA.glb')
    },
    holiday: {
      treeSnow: findGlb('holiday-kit', 'tree-snow-a.glb'),
      treeDecorated: findGlb('holiday-kit', 'tree-decorated.glb'),
      snowman: findGlb('holiday-kit', 'snowman.glb'),
      lantern: findGlb('holiday-kit', 'lantern.glb')
    },
    arcade: {
      vending: findGlb('mini-arcade', 'vending-machine.glb'),
      arcade: findGlb('mini-arcade', 'arcade-machine.glb'),
      gamer: findGlb('mini-arcade', 'character-gamer.glb'),
      employee: findGlb('mini-arcade', 'character-employee.glb')
    },
    furniture: {
      bench: findGlb('furniture-kit', 'bench.glb'),
      tableRound: findGlb('furniture-kit', 'tableRound.glb'),
      chair: findGlb('furniture-kit', 'chair.glb'),
      pottedPlant: findGlb('furniture-kit', 'pottedPlant.glb'),
      trashcan: findGlb('furniture-kit', 'trashcan.glb')
    },
    props: {
      awningWide: findGlb('commercial', 'detail-awning-wide.glb'),
      parasolA: findGlb('commercial', 'detail-parasol-a.glb'),
      parasolB: findGlb('commercial', 'detail-parasol-b.glb'),
      solarGroup: findGlb('industrial', 'solar-panel-landscape-group.glb'),
      windmill: findGlb('industrial', 'windmill.glb'),
      waterTower: findGlb('industrial', 'water-tower.glb'),
      containerA: findGlb('industrial', 'shipping-container-a.glb'),
      containerB: findGlb('industrial', 'shipping-container-b.glb'),
      excavator: findGlb('car-kit', 'tractor-shovel.glb'),
      cone: findGlb('car-kit', 'cone.glb'),
      decors: [
        findGlb('commercial', 'building-e.glb'),
        findGlb('commercial', 'building-g.glb'),
        findGlb('commercial', 'building-j.glb'),
        findGlb('commercial', 'building-k.glb'),
        findGlb('commercial', 'building-skyscraper-a.glb'),
        findGlb('commercial', 'building-skyscraper-b.glb')
      ].filter(Boolean)
    },
    cars: {
      compact: findGlb('car-kit', 'sedan.glb'),
      ev: findGlb('car-kit', 'hatchback-sports.glb'),
      suv: findGlb('car-kit', 'suv.glb'),
      luxury: findGlb('car-kit', 'suv-luxury.glb'),
      'ebike-cargo': findGlb('car-kit', 'delivery.glb'),
      taxi: findGlb('car-kit', 'taxi.glb'),
      van: findGlb('car-kit', 'van.glb'),
      sports: findGlb('car-kit', 'sedan-sports.glb'),
      police: findGlb('car-kit', 'police.glb')
    },
    characters: {
      maleA: findGlb('mini-characters', 'character-male-a.glb'),
      maleB: findGlb('mini-characters', 'character-male-b.glb'),
      maleC: findGlb('mini-characters', 'character-male-c.glb'),
      maleD: findGlb('mini-characters', 'character-male-d.glb'),
      femaleA: findGlb('mini-characters', 'character-female-a.glb'),
      femaleB: findGlb('mini-characters', 'character-female-b.glb'),
      femaleC: findGlb('mini-characters', 'character-female-c.glb'),
      femaleD: findGlb('mini-characters', 'character-female-d.glb'),
      worker: findGlb('mini-characters', 'character-worker.glb'),
      robot: findGlb('mini-characters', 'character-robot.glb')
    }
  };

  return { exists: true, dir: modelsDir, zipsExtracted, models: models.slice(0, 300), kits };
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/api/feedback' && req.method === 'GET') {
      const fbFile = join(DATA_DIR, 'feedback.json');
      let entries = [];
      try { entries = JSON.parse(await readFile(fbFile, 'utf8')); } catch {}
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ ok: true, entries: Array.isArray(entries) ? entries.slice(0, 100) : [] }));
      return;
    }

    if (url.pathname === '/api/feedback' && req.method === 'POST') {
      let body = '';
      for await (const chunk of req) { body += chunk; if (body.length > 32_000) break; }
      let payload = {};
      try { payload = JSON.parse(body || '{}'); } catch {}
      const text = String(payload.text || '').trim().slice(0, 1500);
      if (text.length < 4) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Feedback zu kurz.' }));
        return;
      }
      const fbFile = join(DATA_DIR, 'feedback.json');
      let entries = [];
      try { entries = JSON.parse(await readFile(fbFile, 'utf8')); if (!Array.isArray(entries)) entries = []; } catch {}
      const item = {
        id: `fb_${Date.now()}`,
        createdAt: new Date().toISOString(),
        category: String(payload.category || 'extension').slice(0, 24),
        rating: Math.max(1, Math.min(5, Math.round(safeNum(payload.rating, 5)))),
        author: String(payload.author || 'Anonym').trim().slice(0, 40),
        version: String(payload.version || '').slice(0, 16),
        context: String(payload.context || '').slice(0, 120),
        text
      };
      entries.unshift(item);
      await mkdir(DATA_DIR, { recursive: true });
      await writeFile(fbFile, JSON.stringify(entries.slice(0, 300), null, 2), 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ ok: true, entry: item }));
      return;
    }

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
        username: String(payload.username || '').slice(0, 24),
        ideaId: String(payload.ideaId || '').slice(0, 32),
        league: String(payload.league || '🥉 Bronze').slice(0, 24),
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

    if (url.pathname === '/api/models/scan' && req.method === 'GET') {
      const result = await scanUser3DModels(true);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ ok: true, ...result }));
      return;
    }

    if (url.pathname.startsWith('/api/local-models/') && req.method === 'GET') {
      const modelsDir = findUserModelsDir();
      const rel = decodeURIComponent(url.pathname.slice('/api/local-models/'.length));
      const resolvedFile = resolve(join(modelsDir, rel));
      if (!resolvedFile.startsWith(modelsDir) || !existsSync(resolvedFile)) {
        res.writeHead(404);
        res.end('Model not found');
        return;
      }
      const data = await readFile(resolvedFile);
      const ext = extname(resolvedFile).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      });
      res.end(data);
      return;
    }

    if (url.pathname === '/api/crash-report' && req.method === 'POST') {
      let body = '';
      for await (const chunk of req) { body += chunk; if (body.length > 16_000) break; }
      let payload = {};
      try { payload = JSON.parse(body || '{}'); } catch {}
      await logCrashEntry(payload);
      res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (url.pathname === '/api/crash-report' && req.method === 'GET') {
      let lines = [];
      try {
        if (existsSync(CRASH_LOG_FILE)) {
          lines = (await readFile(CRASH_LOG_FILE, 'utf8')).trim().split('\n').filter(Boolean).slice(-20).map((l) => { try { return JSON.parse(l); } catch { return { message: l }; } });
        }
      } catch {}
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, reports: lines.reverse() }));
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
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Auth-Token');
      if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
    }
    if (url.pathname.startsWith('/api/mp/')) {
      const token = (req.headers['x-auth-token'] || url.searchParams.get('token') || '').trim();
      const sendJson = (obj) => {
        res.writeHead(obj.status || (obj.ok ? 200 : 400), { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(obj));
      };
      const readJsonBody = async () => {
        let b = '';
        for await (const chunk of req) {
          b += chunk;
          if (b.length > 32_000) break;
        }
        try { return JSON.parse(b || '{}'); } catch { return {}; }
      };

      if (url.pathname === '/api/mp/register' && req.method === 'POST') return sendJson(await mpStore.register(await readJsonBody()));
      if (url.pathname === '/api/mp/login' && req.method === 'POST') return sendJson(await mpStore.login(await readJsonBody()));
      if (url.pathname === '/api/mp/me' && req.method === 'GET') return sendJson(await mpStore.getProfile(token));
      if (url.pathname === '/api/mp/coop/create' && req.method === 'POST') return sendJson(await mpStore.createCoop(token, await readJsonBody()));
      if (url.pathname === '/api/mp/coop/join' && req.method === 'POST') return sendJson(await mpStore.joinCoop(token, await readJsonBody()));
      if (url.pathname === '/api/mp/coop/action' && req.method === 'POST') return sendJson(await mpStore.coopAction(token, await readJsonBody()));
      if (url.pathname === '/api/mp/messages' && req.method === 'GET') return sendJson(await mpStore.listMessages(token, url.searchParams.get('channel') || 'global'));
      if (url.pathname === '/api/mp/messages' && req.method === 'POST') return sendJson(await mpStore.sendMessage(token, await readJsonBody()));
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
      'Cache-Control': 'no-store, no-cache, must-revalidate'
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
