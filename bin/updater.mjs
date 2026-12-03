// GründerWerk — Integrierter Auto-Updater (Git & direktes Tarball-In-Place-Update, Windows/macOS/Linux)
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url));
export const GITHUB_REPO = 'nicolasb-wq/Gr-nderwerk';
export const GITHUB_TARBALL_URL = `https://github.com/${GITHUB_REPO}/archive/refs/heads/main.tar.gz`;
const RAW_PKG_URL = `https://raw.githubusercontent.com/${GITHUB_REPO}/main/package.json`;
const COMMIT_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/commits/main`;

function runExec(cmd, args, options = {}) {
  return new Promise((resolve) => {
    execFile(
      cmd,
      args,
      {
        cwd: ROOT_DIR,
        timeout: 120_000,
        windowsHide: true,
        ...options
      },
      (err, stdout, stderr) => {
        resolve({
          ok: !err,
          code: err?.code ?? 0,
          stdout: String(stdout || '').trim(),
          stderr: String(stderr || '').trim(),
          error: err ? err.message : null
        });
      }
    );
  });
}

export function compareSemver(a = '0.0.0', b = '0.0.0') {
  const pa = String(a).replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const da = pa[i] || 0;
    const db = pb[i] || 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

export async function getLocalVersionInfo() {
  let currentVersion = '21.0.0';
  try {
    const raw = await readFile(join(ROOT_DIR, 'package.json'), 'utf8');
    const pkg = JSON.parse(raw);
    if (pkg.version) currentVersion = String(pkg.version);
  } catch {
    // fallback
  }

  const isGitRepo = existsSync(join(ROOT_DIR, '.git'));
  let localSha = null;
  if (isGitRepo) {
    const res = await runExec('git', ['rev-parse', '--short', 'HEAD'], { timeout: 5000 });
    if (res.ok && res.stdout) localSha = res.stdout.slice(0, 12);
  } else {
    try {
      const shaPath = join(ROOT_DIR, '.update-sha');
      if (existsSync(shaPath)) {
        localSha = (await readFile(shaPath, 'utf8')).trim().slice(0, 12) || null;
      }
    } catch {
      // ignore
    }
  }

  const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  return {
    installMode: isGitRepo ? 'git' : 'npm',
    currentVersion,
    localSha,
    updateCommand: isGitRepo
      ? 'git pull origin main'
      : `${npmBin} install -g ${GITHUB_TARBALL_URL} --force`
  };
}

async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'GruenderWerk-Updater',
        Accept: 'application/json'
      }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function checkUpdateStatus() {
  const local = await getLocalVersionInfo();
  const [remotePkg, remoteCommit] = await Promise.all([
    fetchJsonWithTimeout(`${RAW_PKG_URL}?t=${Date.now()}`),
    fetchJsonWithTimeout(COMMIT_API_URL)
  ]);

  const latestVersion = remotePkg?.version ? String(remotePkg.version) : null;
  const latestSha = remoteCommit?.sha ? String(remoteCommit.sha).slice(0, 7) : null;
  const latestCommitMsg = remoteCommit?.commit?.message
    ? String(remoteCommit.commit.message).split('\n')[0].slice(0, 110)
    : null;
  const latestCommitDate = remoteCommit?.commit?.committer?.date || null;

  const online = Boolean(latestVersion || latestSha);
  let updateAvailable = false;
  if (latestVersion && compareSemver(latestVersion, local.currentVersion) > 0) {
    updateAvailable = true;
  } else if (local.localSha && latestSha && !latestSha.startsWith(local.localSha) && !local.localSha.startsWith(latestSha)) {
    updateAvailable = true;
  }

  return {
    ok: true,
    online,
    ...local,
    latestVersion: latestVersion || local.currentVersion,
    latestSha,
    latestCommitMsg,
    latestCommitDate,
    updateAvailable
  };
}

let updateInProgress = false;

export async function applyUpdateNow() {
  if (updateInProgress) {
    return { ok: false, message: 'Ein Update läuft bereits — bitte kurz warten.' };
  }
  updateInProgress = true;
  try {
    const local = await getLocalVersionInfo();
    let res = { ok: false, stdout: '', stderr: '', error: '' };

    if (local.installMode === 'git') {
      res = await runExec('git', ['pull', '--ff-only', 'origin', 'main']);
    }

    // Universelles In-Place-Tarball-Update (kein npm-Cache, kein Windows-EBUSY, kein git nötig!)
    if (!res.ok) {
      const tarFile = join(tmpdir(), `gruenderwerk-update-${Date.now()}.tar.gz`);
      try {
        const resp = await fetch(`${GITHUB_TARBALL_URL}?t=${Date.now()}`, {
          headers: { 'User-Agent': 'GruenderWerk-Updater', 'Cache-Control': 'no-cache' },
          redirect: 'follow'
        });
        if (!resp.ok) throw new Error(`Download fehlgeschlagen (HTTP ${resp.status})`);
        const buf = Buffer.from(await resp.arrayBuffer());
        await writeFile(tarFile, buf);
        const tarBin = process.platform === 'win32' ? 'tar.exe' : 'tar';
        res = await runExec(tarBin, ['-xzf', tarFile, '--strip-components=1', '-C', ROOT_DIR]);
      } catch (err) {
        res = { ok: false, stdout: '', stderr: '', error: err?.message || String(err) };
      } finally {
        await unlink(tarFile).catch(() => {});
      }
    }

    if (!res.ok) {
      return {
        ok: false,
        installMode: local.installMode,
        command: local.updateCommand,
        message: `Automatisches Update fehlgeschlagen. Führe in PowerShell aus: ${local.updateCommand}`,
        output: [res.stdout, res.stderr, res.error].filter(Boolean).join('\n').slice(0, 1200)
      };
    }

    const after = await getLocalVersionInfo();
    return {
      ok: true,
      installMode: local.installMode,
      previousVersion: local.currentVersion,
      currentVersion: after.currentVersion,
      localSha: after.localSha,
      needsReload: true,
      message: `✅ Update erfolgreich installiert (${local.currentVersion} → ${after.currentVersion})! Die Seite wird jetzt neu geladen.`,
      output: [res.stdout, res.stderr].filter(Boolean).join('\n').slice(0, 1200)
    };
  } finally {
    updateInProgress = false;
  }
}
