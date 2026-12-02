// Multiplayer-Backend (v12.0): Nutzerkonten (scrypt-Hash + Token), gemeinsame Koop-Unternehmen & Spieler-Chat.
// Persistiert sicher in data/multiplayer.json (keine Klartext-Passwörter).
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function createMultiplayerStore(filePath) {
  let cache = null;

  async function load() {
    if (cache) return cache;
    try {
      if (existsSync(filePath)) {
        const raw = JSON.parse(await readFile(filePath, 'utf8'));
        cache = {
          users: Array.isArray(raw.users) ? raw.users : [],
          sessions: raw.sessions && typeof raw.sessions === 'object' ? raw.sessions : {},
          coops: Array.isArray(raw.coops) ? raw.coops : [],
          messages: Array.isArray(raw.messages) ? raw.messages : []
        };
        return cache;
      }
    } catch {
      // Fallback auf leeren Store
    }
    cache = { users: [], sessions: {}, coops: [], messages: [] };
    return cache;
  }

  async function save() {
    if (!cache) return;
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, JSON.stringify(cache, null, 2), 'utf8');
  }

  function hashPassword(pw, salt = randomBytes(16).toString('hex')) {
    const hash = scryptSync(String(pw), salt, 32).toString('hex');
    return `${salt}:${hash}`;
  }

  function verifyPassword(pw, stored) {
    const [salt, hashHex] = String(stored || '').split(':');
    if (!salt || !hashHex) return false;
    const derived = scryptSync(String(pw), salt, 32);
    const orig = Buffer.from(hashHex, 'hex');
    if (derived.length !== orig.length) return false;
    return timingSafeEqual(derived, orig);
  }

  function cleanUser(u) {
    return {
      username: u.username,
      displayName: u.displayName || u.username,
      avatar: u.avatar || '🚀',
      motto: u.motto || 'Auf dem Weg zum Imperium',
      createdAt: u.createdAt
    };
  }

  async function authUser(token) {
    if (!token) return null;
    const db = await load();
    const uname = db.sessions[String(token).trim()];
    if (!uname) return null;
    return db.users.find((u) => u.username === uname) || null;
  }

  async function register({ username, password, avatar, motto }) {
    const db = await load();
    const cleanName = String(username || '').trim().replace(/[^a-zA-Z0-9_äöüÄÖÜß-]/g, '').slice(0, 22);
    if (cleanName.length < 3) return { ok: false, status: 400, error: 'Benutzername muss mindestens 3 Zeichen haben.' };
    if (String(password || '').length < 4) return { ok: false, status: 400, error: 'Passwort muss mindestens 4 Zeichen haben.' };
    const key = cleanName.toLowerCase();
    if (db.users.some((u) => u.username === key)) {
      return { ok: false, status: 409, error: 'Dieser Benutzername ist bereits vergeben.' };
    }
    const user = {
      username: key,
      displayName: cleanName,
      passwordHash: hashPassword(password),
      avatar: String(avatar || '🚀').slice(0, 4),
      motto: String(motto || 'Bereit zum Gründen!').slice(0, 60),
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    const token = randomBytes(24).toString('hex');
    db.sessions[token] = key;
    await save();
    return { ok: true, status: 201, token, user: cleanUser(user) };
  }

  async function login({ username, password }) {
    const db = await load();
    const key = String(username || '').trim().toLowerCase();
    const user = db.users.find((u) => u.username === key);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return { ok: false, status: 401, error: 'Benutzername oder Passwort falsch.' };
    }
    const token = randomBytes(24).toString('hex');
    db.sessions[token] = key;
    await save();
    return { ok: true, status: 200, token, user: cleanUser(user) };
  }

  async function getProfile(token) {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Nicht eingeloggt.' };
    const myCoops = db.coops.filter((c) => c.members.some((m) => m.username === user.username));
    const allUsers = db.users.map(cleanUser);
    return { ok: true, status: 200, user: cleanUser(user), coops: myCoops, users: allUsers };
  }

  async function createCoop(token, { name, ideaId, initialDeposit }) {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };
    const cleanCo = String(name || '').trim().slice(0, 36);
    if (cleanCo.length < 2) return { ok: false, status: 400, error: 'Bitte gib einen Firmennamen ein.' };
    const deposit = Math.max(0, Math.min(500000, Math.round(Number(initialDeposit) || 10000)));
    const joinCode = `COOP-${Math.floor(1000 + Math.random() * 9000)}`;
    const coop = {
      id: `coop_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      joinCode,
      name: cleanCo,
      ideaId: String(ideaId || 'ki-suite'),
      cash: deposit,
      valuation: Math.max(50000, deposit * 3),
      customers: 12,
      level: 1,
      members: [{ username: user.username, displayName: user.displayName, avatar: user.avatar, contributed: deposit, role: 'Mitgründer:in' }],
      log: [{ at: new Date().toISOString(), text: `${user.displayName} hat ${cleanCo} gegründet (+${deposit.toLocaleString('de-DE')} €).` }],
      createdAt: new Date().toISOString()
    };
    db.coops.unshift(coop);
    await save();
    return { ok: true, status: 201, coop };
  }

  async function joinCoop(token, { joinCode, deposit }) {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };
    const code = String(joinCode || '').trim().toUpperCase();
    const coop = db.coops.find((c) => c.joinCode === code);
    if (!coop) return { ok: false, status: 404, error: `Keine gemeinsame Firma mit Code „${code}“ gefunden.` };
    const dep = Math.max(0, Math.min(500000, Math.round(Number(deposit) || 5000)));
    const existing = coop.members.find((m) => m.username === user.username);
    if (!existing) {
      coop.members.push({ username: user.username, displayName: user.displayName, avatar: user.avatar, contributed: dep, role: 'Co-Founder' });
      coop.cash += dep;
      coop.valuation += Math.round(dep * 2.5 + 15000);
      coop.log.unshift({ at: new Date().toISOString(), text: `${user.displayName} ist als Co-Founder beigetreten (+${dep.toLocaleString('de-DE')} €)!` });
      coop.log = coop.log.slice(0, 25);
      await save();
    }
    return { ok: true, status: 200, coop };
  }

  async function coopAction(token, { coopId, action, amount }) {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };
    const coop = db.coops.find((c) => c.id === coopId);
    if (!coop) return { ok: false, status: 404, error: 'Firma nicht gefunden.' };
    const member = coop.members.find((m) => m.username === user.username);
    if (!member) return { ok: false, status: 403, error: 'Du bist kein Mitglied dieser Firma.' };

    if (action === 'deposit') {
      const val = Math.max(1000, Math.min(250000, Math.round(Number(amount) || 5000)));
      coop.cash += val;
      member.contributed += val;
      coop.valuation += Math.round(val * 1.4);
      coop.log.unshift({ at: new Date().toISOString(), text: `💶 ${user.displayName} zahlt +${val.toLocaleString('de-DE')} € in die Koop-Kasse ein.` });
    } else if (action === 'campaign') {
      if (coop.cash < 8000) return { ok: false, status: 400, error: 'Mindestens 8.000 € in der Koop-Kasse nötig.' };
      coop.cash -= 8000;
      const gainCust = 15 + coop.members.length * 5;
      coop.customers += gainCust;
      coop.valuation += 32000;
      coop.log.unshift({ at: new Date().toISOString(), text: `📣 ${user.displayName} startet Koop-Kampagne: +${gainCust} Kunden, Wert +32.000 €!` });
    } else if (action === 'upgrade') {
      if (coop.cash < 15000) return { ok: false, status: 400, error: 'Mindestens 15.000 € in der Koop-Kasse nötig.' };
      coop.cash -= 15000;
      coop.level += 1;
      coop.valuation += 65000;
      coop.log.unshift({ at: new Date().toISOString(), text: `🚀 ${user.displayName} baut die Firma auf Stufe ${coop.level} aus (Wert +65.000 €)!` });
    } else {
      return { ok: false, status: 400, error: 'Unbekannte Aktion.' };
    }
    coop.log = coop.log.slice(0, 25);
    await save();
    return { ok: true, status: 200, coop };
  }

  async function listMessages(token, channel = 'global') {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };
    const ch = String(channel || 'global').slice(0, 60);
    const list = db.messages.filter((m) => m.channel === ch).slice(-40);
    return { ok: true, status: 200, channel: ch, messages: list };
  }

  async function sendMessage(token, { channel, text }) {
    const db = await load();
    const user = await authUser(token);
    if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };
    const cleanText = String(text || '').trim().slice(0, 280);
    if (!cleanText) return { ok: false, status: 400, error: 'Nachricht darf nicht leer sein.' };
    const ch = String(channel || 'global').slice(0, 60);
    const msg = {
      id: `m_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      channel: ch,
      sender: user.username,
      senderName: user.displayName,
      avatar: user.avatar,
      text: cleanText,
      at: new Date().toISOString()
    };
    db.messages.push(msg);
    if (db.messages.length > 400) db.messages = db.messages.slice(-400);
    await save();
    return { ok: true, status: 201, message: msg };
  }

  return { register, login, getProfile, createCoop, joinCoop, coopAction, listMessages, sendMessage };
}
