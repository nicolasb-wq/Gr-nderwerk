// Release-Notes & automatische Update-Zusammenfassung ("Was ist neu?")
export const CURRENT_APP_VERSION = '12.0.0';

export const RELEASE_NOTES = [
  {
    version: '12.0.0',
    title: 'Multiplayer, Spieler-Chat, Bestenliste & Suchtfaktor-Turbo',
    highlights: [
      '👤 Nutzerkonten (Registrieren & Einloggen) für Multiplayer & Rangliste',
      '🤝 Gemeinsame Koop-Unternehmen gründen, per Code beitreten & gemeinsam ausbauen',
      '💬 Echter Spieler-zu-Spieler-Chat (Global, Koop-Firma & Direktnachrichten) direkt im GründerPhone',
      '🏆 Erweiterte Bestenliste (Global, Diese Woche, Meine Gruppe) mit Prestige-Ligen & Live-Einreichen',
      '🔥 Suchtfaktor-Paket: Flow-Combo-Multiplikator, Konjunktur-Zyklen (Boom/Stabil/Krise), monatliche Flash-Deals, täglicher Check-in-Bonus & Tastatur-Shortcuts (1–4, Leertaste, Esc)',
      '📱 Handy-Texte komplett kontrastreich im Hell- & Dunkelmodus repariert'
    ]
  },
  {
    version: '11.0.0',
    title: 'Jahrhundert-Dynastie, Sieg-Ziele & Spezial-Cockpits',
    highlights: [
      '🌳 Echte Jahreszahlen (2026 → 2220+), 5 Epochen & Familien-Stammbaum über Generationen',
      '🎯 Wählbare Spielziele beim Start (10-Mio.-Imperium, 100-Jahre-Dynastie, Marktführer, Endlos)',
      '🚚 Eigener Speditions-Leitstand (LKW, E-LKW ohne CO₂-Maut, Autobahn-Hubs, KI-Routen)',
      '₿ Eigenes Bitcoin-Mining-Rechenzentrum (ASIC-Racks, Strom-PPA, Abwärme, Live-BTC-Kurs & Halving)'
    ]
  },
  {
    version: '10.2.0',
    title: '4 neue Branchen & Modern Clean 2D',
    highlights: [
      '🚚 Logistik & Spedition, ₿ Bitcoin-Mining, 📦 E-Commerce D2C & 🎮 Indie-Gaming-Studio',
      '✨ Modernes 2D-Design mit Glassmorphism-Topbar, 4 Haupt-Tabs & Dark Mode',
      '🏫 Schule: Nachhilfe, Probe-Klausur, Hausaufgaben-Turbo (0 AP) & bis zu 4 AP als Jugendlicher',
      '🛠️ Altersgerechte Sommer-Events (Sommerlager, Grillen & Lagerfeuer) & Neubau-Reserve-Fix'
    ]
  }
];

const SEEN_VERSION_KEY = 'gruenderwerk_seen_version_v1';

export function shouldShowChangelogModal() {
  try {
    return localStorage.getItem(SEEN_VERSION_KEY) !== CURRENT_APP_VERSION;
  } catch {
    return false;
  }
}

export function markChangelogSeen() {
  try {
    localStorage.setItem(SEEN_VERSION_KEY, CURRENT_APP_VERSION);
  } catch {
    // ignore
  }
}
