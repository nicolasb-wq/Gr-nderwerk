// Release-Notes & automatische Update-Zusammenfassung ("Was ist neu?")
export const CURRENT_APP_VERSION = '22.0.0';

export const RELEASE_NOTES = [
  {
    version: '22.0.0',
    title: '🌱 Einsteiger-Modus, Klartext, Roter Faden, Tutorial & ⚔️ Rivalen/Gilden',
    highlights: [
      '🌱 Einsteiger-/Fokus-Modus vs. ⚡ Profi-Ansicht (1 Klick oben): Gegen Reizüberflutung — neue Spieler sehen zuerst die klaren Kern-Bereiche.',
      '📖 Klartext-Modus ohne Finanzchinesisch + 12-Begriffe-Wörterbuch in 1 Satz + 🤖 Nora-Steuer-Autopilot.',
      '🧭 Roter Faden (10 Kapitel): Nora begleitet dich Schritt für Schritt mit 1-Klick-Sprungbutton & sofortigen Belohnungen.',
      '🎓 Optionales 60-Sekunden-Tutorial (5 Schritte, jederzeit überspringbar oder über 🎓 neu startbar).',
      '⚔️ Rivalen-Arena (Attack & Defend) + 🏰 Wirtschafts-Allianzen (3 Gilden mit Level 1–10 Dauer-Boni).',
      '🛠️ Fix: Kein falscher „freeze-detected“-Alarm mehr nach Tab-Wechsel oder Ruhemodus.'
    ]
  },
  {
    version: '21.0.0',
    title: 'itch.io Release-Paket, In-Game Feedback & Erweiterungs-Vorschläge',
    highlights: [
      '💬 Neues Feedback- & Ideen-Center (überall erreichbar in Topbar, Startbildschirm & Urkunde): Reiche direkt Erweiterungs-Vorschläge, Anregungen, Bug-Meldungen & Sterne-Bewertungen ein (inkl. 1-Klick-Kopie für itch.io-Kommentare & .txt-Export)!',
      '🚀 Vollständige itch.io HTML5-Kompatibilität (iframe-sicherer Service Worker, relative Pfade & fertige ZIP-Pakete via npm run build:itch)',
      '💻 Verbesserte All-OS-Installer für Windows (x64/ARM64), macOS (Intel/Apple Silicon) & Linux mit automatischer Node.js LTS & Git Einrichtung'
    ]
  },
  {
    version: '20.0.1',
    title: 'Assistentin Nora, situative Rechtsform-Empfehlung, Vollbild-Layout & BitLife/Auswandern-Fix',
    highlights: [
      '🐛 Absturz beim Öffnen von „Auswandern, BitLife & Lizenzen“ behoben (fehlende Metrik-Referenz) — Auswandern, Wegzugssteuer & Familienrat funktionieren jetzt wieder 100 % stabil!',
      '🤖 Assistentin heißt jetzt Nora und gibt dir bei jeder Rechtsform-Wahl (Notariat & alle 13 Gesellschaftsformen) eine konkrete Empfehlung passend zu Kapital, Branche & Gemeinwohl!',
      '🖥️ Vollbild-Responsivität: Der Spielbereich, die Topbar, alle Räume & das Dock passen sich jetzt dynamisch an jede Bildschirmgröße an!'
    ]
  },
  {
    version: '19.0.0',
    title: 'Alternder Avatar, echtes Jahres-Vorspulen, Meister-/Studienpflicht, Umschulung & Live-Bestenliste',
    highlights: [
      '👤 Dein gewählter Avatar ist jetzt dauerhaft in der Topbar sichtbar und altert realistisch mit den Jahren (Jugend → Gründerzeit → Etabliert → Senior → Legende mit grauem/weißem Haar & Brille)!',
      '⏩ Jahresweises Vorspulen (1J / 2J / 5J / 10J) komplett repariert: überspringt jetzt zuverlässig die volle Jahreszahl ohne dauerndes Stoppen bei Klein-Events!',
      '🏅 Meisterpflicht, Studienpflicht & IHK-Fachkunde für zulassungspflichtige Branchen + 7 Umschulungen, 4 Fortbildungen & Branchenwechsel!',
      '🏥 Bei schwerer Krankheit oder Tod mit Kind hast du ab sofort immer die freie Wahl: Therapie, als Kind weiterspielen oder komplett neues Spiel starten!',
      '🏆 Globale Bestenliste für alle Spieler: Du bist ab sofort immer live mit deinem Spielernamen und deinem exakten Platz (#X von Y) gelistet — inkl. Live-Rang-Anzeige in der Topbar!'
    ]
  },
  {
    version: '18.0.0',
    title: 'Realismus- & Tiefen-Update: Auswandern, Familienrat, Kinder-Übernahme, Zeitarbeit & IT-Start',
    highlights: [
      '🌍 Auswandern mit Vor-/Nachteilen, Länder-Steuersätzen, Lebenshaltungskosten & deutscher Wegzugsbesteuerung (12 % bei Kapitalgesellschaft, 7-Jahres-Raten oder Firma in DE belassen)',
      '🗳️ Familienrat beim Auswandern: Partner:in & Kinder stimmen ab — mit Überzeugungs-Kompromissen (Schnupper-Urlaub / Privatschule) oder echtem Trennungsrisiko',
      '👶 Als eigenes Kind weiterspielen (ab 14+ im Familie-Tab oder beim Tod) — das volle Eltern-Erbe geht erst nach dem Tod BEIDER Eltern über!',
      '📈 Progressive Skalierungs-Preise & Caps, dynamische Kundenzufriedenheit über Kundenservice-Quote, 1–3 Initiativbewerbungen/Monat & sofortige Zeitarbeit (2,3× Gehalt)',
      '💻 Flexibler, 5-stufig upgradebarer Soft- & Hardware-Start (vom gebrauchten Laptop & Open-Source bis zum KI-Rechenzentrum & Autonomer KI-Suite)'
    ]
  },
  {
    version: '17.0.0',
    title: 'BitLife-20-Paket & 4 neue Branchen (Frisör, Autohändler, Taxi, Landwirt)',
    highlights: [
      '✂️ Frisör-Salon, 🚗 Autohändler, 🚕 Taxi-Zentrale & 🚜 Landwirt — alle 4 mit eigenen Räumen, Events & Spezial-Cockpits (jetzt 25 Branchen!)',
      '🎭 Neuer Privatleben-Tab „BitLife & Lizenzen“: 18 Lebens-Ribbons, Lebens-Timeline, 4 Charakter-Grundwerte & 5 Führerscheine/Lizenzen (inkl. Privatpilot & Meisterbrief)',
      '🌍 Auswandern in alle 11 Länder, 🩺 Arzt & Reha-Kur, 🌟 Buch-Tantiemen & TV-Talkshows sowie 🕶️ Grauzonen-Deals mit ⚖️ Anwalt & Gericht'
    ]
  },
  {
    version: '16.0.0',
    title: 'Jahres-Vorspulen (1J–10J), Finanzamt-Prüfungen & alle 13 Gesellschaftsformen',
    highlights: [
      '⏩ Jahresweise vorspulen direkt im Dock: 1 Jahr, 2 Jahre, 5 Jahre oder 10 Jahre (stoppt automatisch bei wichtigen Events!)',
      '🧾 Echtes Finanzamt & Prüfungen: Compliance-Score, USt-Sonderprüfung, Lohnsteuer-Prüfung, Große Betriebsprüfung & Kassen-Nachschau + Vorab-Check & Verbindliche Auskunft',
      '⚖️ Alle 13 deutschen Gesellschaftsformen (e.K., GbR, OHG, KG, GmbH & Co. KG, UG, GmbH, vvGmbH, Holding, AG, SE, eG, gGmbH) mit vollständigen Vor- & Nachteilen'
    ]
  },
  {
    version: '15.1.0',
    title: 'Weltkarte, M&A-Fusionen, 5 Zukunfts-Branchen, Billiarden-Skala & Familien-Interaktionen',
    highlights: [
      '🗺️ Interaktive Immobilien-Weltkarte (6 Kontinente, 7 Objekttypen): Grundstücke & Gebäude kaufen, sanieren, vermieten, abreißen, neubauen, verkaufen & zwischen Privat/Firma übertragen',
      '🤝 M&A- & Beteiligungs-Markt: In andere Unternehmen investieren (10 % / 25 %), 100 % aufkaufen & zu Megakonzernen fusionieren',
      '🚀 5 visionäre Zukunfts-Branchen (Raumfahrt & Satelliten, E-Mobilität & Gigafabrik, Neuro-Interface, Untergrund-Tunnel, Humanoide Roboter & KI) + 5 Mega-Projekte bis zur Mars-Kolonie',
      '💶 Kontostand-Skalierung bis Billiarde (Tsd. → Mio. → Mrd. → Bio. → Brd. €)',
      '👨‍👩‍👧‍👦 Erweiterte Familie: Gespräche, Familienurlaube, Weiterbildungen für dich, Partner:in & Kinder sowie Interaktion mit der vorherigen Generation (Eltern/Ahnen)'
    ]
  },
  {
    version: '14.0.1',
    title: 'Tiefes Privatleben: Familie, Alltag, Hobbys, Reisen & ETF-Vorsorge',
    highlights: [
      '🏡 Aufgeräumte 4-Tab-Struktur im Privatleben (Zuhause & Haushalt · Familie & Haustiere · Alltag, Hobbys & Reisen · Privat-Finanzen & Erbe)',
      '❤️ Partner:in mit eigenem Beruf & Haushaltseinkommen, Qualitätszeit, Ehevertrag & Kinder-Erziehung mit echten Talenten für Generation 2',
      '💪 Stress- & Burnout-Barometer, 4 dauerhafte Routinen (Sport, Ernährung, Meditation, Schlaf), 4 Haustiere & 6 levelbare Hobbys',
      '✈️ 5 Urlaube (Camping bis Weltreise), Führerschein & 8-Punkte-Bucket-List',
      '📈 Automatischer privater ETF-Sparplan (Zinseszins), Ferienhaus/Oldtimer/Kunst, BU-/Zusatzversicherung & Testament'
    ]
  },
  {
    version: '13.1.2',
    title: 'Absturz-Schutz, Selbstheilung & Freeze-Watchdog',
    highlights: [
      '🛡️ Render- & Klick-Error-Boundary: Einzelne Fehler frieren das Spiel nicht mehr ein — Notfall-Wiederherstellung rettet deinen Spielstand',
      '🖥️ Server-Crash-Schutz (uncaughtException/unhandledRejection): Der lokale Server bricht bei Netzwerk-/Dateifehlern nicht mehr ab',
      '🔄 Service-Worker JS-Fix (no-store): Verhindert Modul-Konflikte & Weißbildschirme nach Updates',
      '🚨 Automatischer Freeze-Watchdog & Crash-Protokoll (/api/crash-report + 1-Klick-Fehlerbericht im Update-Center)'
    ]
  },
  {
    version: '13.0.0',
    title: '45er-Suchtfaktor-Masterplan komplett & Online/Lokal-Multiplayer',
    highlights: [
      '🌐 Multiplayer funktioniert jetzt IMMER: Online-Server (mit eigener Server-URL & CORS) + automatischer Lokal-Fallback ohne Verbindungsfehler',
      '🏛️ Multi-Branchen-Holding (Tochterfirmen mit Konzern-Synergie) & feindliche M&A-Übernahmen gegen Rivalen',
      '💳 Kredit-Rating (AAA–B mit Zinsrabatt), 🛡️ Firmen-Schutzbrief (Versicherung), 🤝 Mitarbeiter-ESOP & ⭐ Team-Superstars',
      '🎲 Monatlicher High-Risk-Deal, 🏅 3-Stufen-Wochen-Missionen, 🤖 Auto-Pilot & 📺 Medien-Krisen-PR',
      '⚡ 1-Klick-Schnellstart, 🎲 Spiel-Seed kopieren, 📥 JSON-Backup-Import & sanfter Pausen-Hinweis'
    ]
  },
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
