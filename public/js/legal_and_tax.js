// v16.0: Alle 13 deutschen Gesellschaftsformen (mit allen Vor- & Nachteilen) + Echtes Finanzamt & Prüfungen.
import { nextRandom, pushNews } from './engine.js';

// ==================== ALLE DEUTSCHEN GESELLSCHAFTSFORMEN ====================
export const LEGAL_FORMS_CATALOG = [
  {
    id: 'einzel', short: 'e.K.', emoji: '🧑', name: 'Einzelunternehmen (e.K.)',
    minCash: 0, setupFee: 60, liability: 'Unbeschränkt (auch Privatvermögen!)',
    taxFactor: 1.08, hypeBonus: 0, impactBonus: 0,
    pros: ['Sofort & fast kostenlos gründbar (ab 60 € Gewerbeanmeldung)', 'Kein Mindestkapital nötig', 'Einfache EÜR statt aufwendiger Bilanz (bis 800k € Umsatz)', 'Volle Entscheidungsfreiheit ohne Gesellschafter'],
    cons: ['Unbeschränkte Haftung mit dem gesamten Privatvermögen', 'Hohe Einkommensteuer-Progression (bis 45 %)', 'Schwerer Investoren oder Mitgründer aufzunehmen', 'Geringeres Prestige bei Großkunden']
  },
  {
    id: 'gbr', short: 'GbR', emoji: '🤝', name: 'GbR (Gesellschaft bürgerlichen Rechts)',
    minCash: 0, setupFee: 120, liability: 'Gesamtschuldnerisch & privat unbeschränkt',
    taxFactor: 1.05, hypeBonus: 1, impactBonus: 0,
    pros: ['Sehr einfache & günstige Gründung zu zweit oder im Team', 'Kein Stammkapital erforderlich', 'Flexibler Gesellschaftsvertrag (seit MoPeG auch eGbR)'],
    cons: ['Jeder Gesellschafter haftet privat für Fehler der anderen!', 'Nicht für große Investorenrunden geeignet', 'Streit unter Gründern kann schnell zur Auflösung führen']
  },
  {
    id: 'ohg', short: 'OHG', emoji: '⚖️', name: 'OHG (Offene Handelsgesellschaft)',
    minCash: 5000, setupFee: 450, liability: 'Unbeschränkt & gesamtschuldnerisch (Privatvermögen)',
    taxFactor: 1.02, hypeBonus: 3, impactBonus: 0,
    pros: ['Hohe Kreditwürdigkeit bei Banken durch persönliche Haftung aller Partner', 'Kein gesetzliches Mindestkapital', 'Klare Handelsregister-Struktur für Handelsbetriebe'],
    cons: ['Volle persönliche Haftung jedes Partners mit Privatvermögen', 'Bilanzierungspflicht (doppelte Buchführung)', 'Hohes Vertrauensverhältnis unter Partnern zwingend']
  },
  {
    id: 'kg', short: 'KG', emoji: '🏛️', name: 'KG (Kommanditgesellschaft)',
    minCash: 10000, setupFee: 700, liability: 'Komplementär unbeschränkt · Kommanditist beschränkt',
    taxFactor: 0.98, hypeBonus: 4, impactBonus: 0,
    pros: ['Kapitalgeber (Kommanditisten) haften nur mit ihrer Einlage', 'Unternehmer behält volle Geschäftsführung', 'Beliebt bei Familien- & Mittelstandsunternehmen'],
    cons: ['Komplementär haftet weiterhin privat unbeschränkt', 'Aufwendigere Verträge & Handelsregister-Eintragung', 'Kommanditisten haben weniger Mitspracherecht']
  },
  {
    id: 'gmbh_co_kg', short: 'GmbH & Co. KG', emoji: '🛡️', name: 'GmbH & Co. KG',
    minCash: 25000, setupFee: 2200, liability: 'Vollständig beschränkt (GmbH ist Komplementär)',
    taxFactor: 0.92, hypeBonus: 7, impactBonus: 0,
    pros: ['Kombiniert Haftungsbeschränkung der GmbH mit Steuervorteilen einer Personengesellschaft', 'Hohe Kreditwürdigkeit & ideal für große Immobilien-/Familienvermögen', 'Flexible Nachfolge- & Erbschaftsplanung'],
    cons: ['Zwei Gesellschaften zu verwalten (höhere Steuerberater-Kosten)', 'Komplexe Buchführung & doppelte Jahresabschlüsse', 'Hoher Gründungs- und Notaraufwand']
  },
  {
    id: 'ug', short: 'UG', emoji: '🐣', name: 'UG (haftungsbeschränkt)',
    minCash: 500, setupFee: 500, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 1.0, hypeBonus: 2, impactBonus: 0,
    pros: ['Haftungsbeschränkung schon ab 1 € Stammkapital (Mini-GmbH)', 'Günstige Gründung per Musterprotokoll', 'Später problemlos in eine GmbH umwandelbar'],
    cons: ['25 % des Jahresgewinns müssen als Rücklage angespart werden (bis 25k €)', 'Etwas geringeres Ansehen bei Banken als volle GmbH', 'Volle Bilanzierungs- & Offenlegungspflicht']
  },
  {
    id: 'gmbh', short: 'GmbH', emoji: '🏢', name: 'GmbH (Gesellschaft mit beschränkter Haftung)',
    minCash: 12500, setupFee: 1200, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 0.96, hypeBonus: 6, impactBonus: 0,
    pros: ['Goldstandard in Deutschland: hohes Vertrauen bei Banken, Kunden & Investoren', 'Privatvermögen ist bei Insolvenz geschützt', 'Attraktiver Körperschaftsteuersatz (~30 % gesamt) statt 45 % ESt'],
    cons: ['25.000 € Stammkapital (mind. 12.500 € bei Gründung einzuzahlen)', 'Notarpflicht bei Gründung & Anteilsverkäufen', 'Doppelte Buchführung & Offenlegung im Bundesanzeiger']
  },
  {
    id: 'vvgmbh', short: 'vvGmbH', emoji: '🏘️', name: 'vvGmbH (Vermögensverwaltende GmbH · § 9 GewStG)',
    minCash: 15000, setupFee: 1600, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 0.55, hypeBonus: 6, impactBonus: 0,
    pros: ['0 % Gewerbesteuer auf Mieteinnahmen (erweiterte Kürzung § 9 Nr. 1 GewStG)!', 'Nur ~15,8 % Körperschaftsteuer auf laufende Mieterträge', 'Ideal zum schnellen Aufbau eines Immobilien-Portfolios'],
    cons: ['Strenge Ausschließlichkeit: keine gewerbliche Tätigkeit erlaubt (sonst droht Gewerbesteuer-Infektion!)', 'Vorsicht bei >3 Objektverkäufen in 5 Jahren (gewerblicher Grundstückshandel)', 'Hoher Beratungsbedarf beim Steuerberater']
  },
  {
    id: 'holding', short: 'Holding', emoji: '👑', name: 'Holding-GmbH (§ 8b KStG)',
    minCash: 25000, setupFee: 2800, liability: 'Beschränkt & Risiko-Trennung zwischen Mutter & Tochter',
    taxFactor: 0.52, hypeBonus: 10, impactBonus: 0,
    pros: ['95 % steuerfreie Gewinnausschüttungen & Firmen-Exits (~1,5 % effektive Steuer nach § 8b KStG!)', 'Haftungsabschirmung: Vermögen liegt sicher in der Mutter-Holding', 'Perfekt für Multi-Branchen-Konzerne & Beteiligungen'],
    cons: ['Hohe laufende Steuerberatungs- & Bilanzkosten (mind. 2 Gesellschaften)', 'Lohnt sich erst ab nennenswerten Gewinnen oder Exit-Plänen', 'Komplexe Verrechnungspreise zwischen Mutter und Tochter']
  },
  {
    id: 'ag', short: 'AG', emoji: '🔔', name: 'AG (Aktiengesellschaft)',
    minCash: 50000, setupFee: 4500, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 0.94, hypeBonus: 14, impactBonus: 0,
    pros: ['Börsenfähig (IPO) — Zugang zu Milliarden an Kapitalmarkt-Geldern', 'Aktien extrem leicht handel- und übertragbar (ohne Notar!)', 'Höchstes internationales Prestige bei Großkonzernen'],
    cons: ['Mindestens 50.000 € Grundkapital Pflicht', 'Strenge Organpflichten (Vorstand, Aufsichtsrat, Hauptversammlung)', 'Sehr hohe Gründungs-, Prüfungs- und Publizitätskosten']
  },
  {
    id: 'se', short: 'SE', emoji: '🇪🇺', name: 'SE (Societas Europaea · Europäische AG)',
    minCash: 120000, setupFee: 9500, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 0.90, hypeBonus: 18, impactBonus: 0.05,
    pros: ['EU-weit einheitliche Spitzen-Rechtsform für internationale Konzerne', 'Sitzverlegung innerhalb Europas ohne Neugründung möglich', 'Flexibles dualistisches oder monistisches Leitungssystem'],
    cons: ['Mindestens 120.000 € Grundkapital erforderlich', 'Komplexe europäische Arbeitnehmer-Beteiligungsverhandlungen', 'Sehr hohe Beratungs- und Verwaltungskosten']
  },
  {
    id: 'eg', short: 'eG', emoji: '🌾', name: 'eG (Eingetragene Genossenschaft)',
    minCash: 3000, setupFee: 900, liability: 'Beschränkt auf Genossenschaftsvermögen',
    taxFactor: 0.90, hypeBonus: 5, impactBonus: 0.2,
    pros: ['Extrem krisenfest (niedrigste Insolvenzquote aller Rechtsformen in Deutschland!)', 'Demokratisch: 1 Mitglied = 1 Stimme, ideal für Energie-/Agrar-/Wohnprojekte', 'Starker Gemeinwohl- & Kundenbindungs-Effekt (+0,20 Gemeinwohl)'],
    cons: ['Mindestens 3 Gründungsmitglieder nötig', 'Pflichtmitgliedschaft & regelmäßige Prüfung durch Prüfungsverband', 'Langsamere Entscheidungen bei großen Investitionen']
  },
  {
    id: 'ggmbh', short: 'gGmbH', emoji: '🌿', name: 'gGmbH (Gemeinnützige GmbH)',
    minCash: 12500, setupFee: 1400, liability: 'Beschränkt auf Gesellschaftsvermögen',
    taxFactor: 0.25, hypeBonus: 9, impactBonus: 0.35,
    pros: ['Weitgehende Steuerbefreiung (KSt & GewSt) bei gemeinnützigen Zwecken!', 'Spendenbescheinigungen ausstellbar & höchstes gesellschaftliches Vertrauen', 'Riesiger Gemeinwohl-Schub (+0,35x Multiplikator!)'],
    cons: ['Strenge Mittelbindung: Gewinne dürfen NICHT privat ausgeschüttet werden!', 'Laufende strenge Prüfung der Gemeinnützigkeit durch das Finanzamt', 'Kein klassischer gewinnorientierter Investoren-Exit möglich']
  }
];

export function getLegalFormDef(formId) {
  return LEGAL_FORMS_CATALOG.find((f) => f.id === formId) || LEGAL_FORMS_CATALOG.find((f) => f.id === 'ug');
}

export function switchLegalForm(state, formId) {
  const def = LEGAL_FORMS_CATALOG.find((f) => f.id === formId);
  if (!def) return { ok: false, message: 'Rechtsform nicht gefunden.' };
  if (state.legalForm === def.id) return { ok: false, message: `Deine Firma ist bereits eine ${def.short}!` };
  if (state.cash < def.minCash) {
    return { ok: false, message: `Für eine ${def.short} brauchst du mind. ${def.minCash.toLocaleString('de-DE')} € Kapital in der Firmenkasse.` };
  }
  if (state.cash < def.setupFee) {
    return { ok: false, message: `Notar- & Registergebühren kosten ${def.setupFee.toLocaleString('de-DE')} €.` };
  }
  state.cash -= def.setupFee;
  state.legalForm = def.id;
  if (def.hypeBonus) state.hype = Math.min(100, (state.hype || 0) + def.hypeBonus);
  if (def.impactBonus) state.extraImpact = +((state.extraImpact || 0) + def.impactBonus).toFixed(2);
  pushNews(state, `Handelsregister · ${def.short} ⚖️`, `${state.companyName} firmiert jetzt als ${def.name} (-${def.setupFee.toLocaleString('de-DE')} € Notar/Gebühren)!`);
  return { ok: true, confetti: true, message: `⚖️ Umwandlung in ${def.name} abgeschlossen (-${def.setupFee.toLocaleString('de-DE')} €)!` };
}

// ==================== FINANZAMT & BETRIEBSPRÜFUNGEN ====================
export function ensureTaxOffice(state) {
  if (!state) return null;
  state.taxOffice ||= {
    compliance: 78,
    auditsPassed: 0,
    auditsFailed: 0,
    totalBackTaxes: 0,
    lastAuditMonth: 0,
    shieldUntilMonth: 0
  };
  return state.taxOffice;
}

export function runTaxOfficeAction(state, action) {
  const to = ensureTaxOffice(state);
  if (!to) return { ok: false, message: 'Nicht verfügbar.' };

  if (action === 'self-audit') {
    if (state.cash < 600) return { ok: false, message: 'Du brauchst 600 € für den Beleg- & Vorab-Steuercheck.' };
    state.cash -= 600;
    to.compliance = Math.min(100, to.compliance + 18);
    state.knowledge = (state.knowledge || 0) + 1;
    return { ok: true, message: `📋 Belege geprüft & sauber verbucht! Finanzamt-Compliance jetzt ${to.compliance}% (+1 Wissen).` };
  }

  if (action === 'binding-ruling') {
    if (state.cash < 1500) return { ok: false, message: 'Eine verbindliche Auskunft kostet 1.500 €.' };
    state.cash -= 1500;
    to.shieldUntilMonth = state.month + 12;
    to.compliance = Math.min(100, to.compliance + 10);
    return { ok: true, confetti: true, message: `⚖️ Verbindliche Auskunft erteilt! 12 Monate Rechtssicherheit vor überraschenden Nachforderungen.` };
  }

  if (action === 'trigger-voluntary-audit') {
    if (state.pendingEventModal) return { ok: false, message: 'Schließe zuerst das offene Ereignis ab.' };
    triggerTaxAuditEvent(state, true);
    return { ok: true, message: '🧾 Finanzamt-Prüfung gestartet — prüfe deinen Bescheid!' };
  }

  return { ok: false, message: 'Unbekannte Finanzamt-Aktion.' };
}

export function triggerTaxAuditEvent(state, forced = false) {
  const to = ensureTaxOffice(state);
  const lc = state.lifecycle;
  if (!to || (lc?.enabled && !lc.hasBigCompany)) return false;
  if (state.gameOver || state.pendingEventModal || state.pendingInvestorModal) return false;
  if (!forced) {
    if (state.month < 7 || state.month - (to.lastAuditMonth || 0) < 11) return false;
    if (to.shieldUntilMonth >= state.month) return false;
    const chance = to.compliance < 60 ? 0.35 : 0.16;
    if (nextRandom(state) > chance) return false;
  }

  to.lastAuditMonth = state.month;
  const scale = Math.max(1, Math.min(8, Math.round((state.cash || 30000) / 80000)));
  const penalty = Math.round((to.compliance >= 85 ? 1200 : to.compliance >= 65 ? 3600 : 8500) * scale);
  const advisorFee = Math.round(1400 * scale);

  const types = [
    { id: 'ust', title: 'Finanzamt: Umsatzsteuer-Sonderprüfung!', desc: `Eine Prüferin vom Finanzamt prüft eure Vorsteuerabzüge & Eingangsrechnungen (Compliance: ${to.compliance} %).` },
    { id: 'lohn', title: 'Finanzamt: Lohnsteuer-Außenprüfung!', desc: `Prüfung aller Gehaltsabrechnungen, Boni und Sachbezüge (Compliance: ${to.compliance} %).` },
    { id: 'bp', title: 'Finanzamt: Große Betriebsprüfung (3 Jahre)!', desc: `Das Finanzamt kündigt eine umfassende Betriebsprüfung eurer Bilanzen und Rücklagen an (Compliance: ${to.compliance} %).` },
    { id: 'kasse', title: 'Finanzamt: Unangekündigte Kassen-Nachschau!', desc: `Zwei Finanzbeamte stehen mit Ausweis in der Tür und wollen das Kassenbuch & Belege sehen (Compliance: ${to.compliance} %).` }
  ];
  const pick = types[Math.floor(nextRandom(state) * types.length)];
  const winChance = to.compliance >= 85 ? 0.85 : to.compliance >= 65 ? 0.6 : 0.3;

  state.pendingEventModal = {
    id: `tax-audit-${pick.id}-${state.month}`,
    emoji: '🧾',
    category: 'Finanzamt · Prüfung',
    title: pick.title,
    description: pick.desc,
    choices: [
      {
        label: `📑 Steuerberater-Verteidigung & saubere Aufbereitung (-${advisorFee.toLocaleString('de-DE')} €)`,
        gamble: {
          chance: Math.min(0.95, winChance + 0.15),
          win: { text: 'Prüfung ohne Beanstandung bestanden! Das Finanzamt lobt eure Buchführung (+2 Wissen, +15 Ruhm).', fx: { cash: -advisorFee, knowledge: 2, fame: 15 } },
          lose: { text: `Kleine Korrektur: Neben dem Berater wird eine reduzierte Nachzahlung (-${Math.round(penalty * 0.45).toLocaleString('de-DE')} €) fällig.`, fx: { cash: -(advisorFee + Math.round(penalty * 0.45)), knowledge: 1 } }
        }
      },
      {
        label: `💶 Bescheid akzeptieren & sofort zahlen (-${penalty.toLocaleString('de-DE')} €)`,
        text: `Nachzahlung beglichen — die Akte beim Finanzamt ist sauber geschlossen.`,
        fx: { cash: -penalty, knowledge: 1 }
      },
      {
        label: '⚖️ Einspruch & Klage vor dem Finanzgericht (Hohes Risiko!)',
        gamble: {
          chance: winChance * 0.75,
          win: { text: 'Sieg vor dem Finanzgericht! 0 € Nachzahlung + Steuererstattung (+2.500 €) & +25 Ruhm!', fx: { cash: 2500, fame: 25, knowledge: 3 } },
          lose: { text: `Einspruch abgewiesen! Volle Nachzahlung plus Säumniszuschlag (-${Math.round(penalty * 1.45).toLocaleString('de-DE')} €).`, fx: { cash: -Math.round(penalty * 1.45), happiness: -8 } }
        }
      }
    ]
  };
  return true;
}

export function processTaxOfficeMonth(state) {
  const to = ensureTaxOffice(state);
  if (!to) return;
  // Compliance driftet sanft Richtung Steuerberater-Qualität
  const hasAdvisor = (state.taxes?.advisorLevel || 0) >= 1;
  to.compliance = Math.max(25, Math.min(100, to.compliance + (hasAdvisor ? 1 : -1)));
  triggerTaxAuditEvent(state, false);
}

// ==================== 3. ASSISTENTIN NORAS SITUATIVE RECHTSFORM-EMPFEHLUNG (v20.0) ====================
export function getNoraLegalFormAdvice(state, metrics = {}) {
  const cash = Math.max(0, state?.cash || 0);
  const val = Math.max(0, metrics?.valuation || 0);
  const isImmo = Boolean(state?.isRealEstateStartup);
  const impact = metrics?.impactMultiplier || 1;
  const hasHoldings = (state?.globalEmpire?.stakes?.length || 0) >= 1 || (state?.spinoffs?.length || 0) >= 1;

  if (isImmo && cash >= 25000 && val < 400000) {
    return {
      recommendedId: 'vvgmbh',
      title: 'Noras Empfehlung: Vermögensverwaltende GmbH (vvGmbH)',
      reason: 'Da du im Immobilien-Sektor startest und ≥ 25.000 € Kasse hast, sparst du mit der vvGmbH dank § 9 Nr. 1 GewStG die komplette Gewerbesteuer (~15 % Steuerlast statt ~30 %)!',
      alternative: 'Wenn du bald Firmen aufkaufen oder verkaufen willst, prüfe später den Wechsel in die Holding.'
    };
  }
  if ((cash >= 160000 || val >= 600000 || hasHoldings) && cash >= 50000) {
    if (cash >= 350000 && val >= 2_500_000) {
      return {
        recommendedId: 'se',
        title: 'Noras Empfehlung: Europäische Gesellschaft (SE) oder AG',
        reason: 'Bei deiner Unternehmensgröße (> 2,5 Mio. € Bewertung & starke Kasse) öffnet die SE/AG den Zugang zu Börsengang, internationalen Investoren und Top-Konzern-Steuerstruktur.',
        alternative: 'Für steuerfreie Beteiligungsverkäufe (§ 8b KStG) bleibt die Holding-GmbH die beste Alternative.'
      };
    }
    return {
      recommendedId: 'holding',
      title: 'Noras Empfehlung: Holding-GmbH',
      reason: 'Bei deinem hohen Kapital und Wachstumspotenzial schützt die Holding dein Vermögen und macht Gewinnausschüttungen & Firmen-Exits zu 95 % steuerfrei (§ 8b KStG)!',
      alternative: 'Für noch schlankere Verwaltung reicht die klassische GmbH.'
    };
  }
  if (impact >= 1.65 && cash >= 15000) {
    return {
      recommendedId: 'ggmbh',
      title: 'Noras Empfehlung: Gemeinnützige GmbH (gGmbH)',
      reason: `Dein starker Gemeinwohl-Fokus (${impact.toFixed(2)}×) passt perfekt zur gGmbH: drastisch reduzierte Steuerlast (~75 % Steuervorteil) und maximales Kundenvertrauen!`,
      alternative: 'Wenn du frei Gewinne privat ausschütten möchtest, nimm stattdessen die normale GmbH.'
    };
  }
  if (cash >= 26000) {
    return {
      recommendedId: 'gmbh',
      title: 'Noras Empfehlung: Klassische GmbH',
      reason: 'Du hast genug Kapital (≥ 25.000 € Stammkapital) für die GmbH: volle Haftungsbeschränkung fürs Privatvermögen, höchste Seriosität bei Banken, Kunden & Investoren!',
      alternative: 'Wenn du dein Kapital komplett im laufenden Betrieb behalten willst, starte günstiger mit der UG.'
    };
  }
  if (cash >= 2500) {
    return {
      recommendedId: 'ug',
      title: 'Noras Empfehlung: UG (haftungsbeschränkt)',
      reason: 'Mit deiner aktuellen Kasse unter 25.000 € schützt die UG dein Privatvermögen schon ab geringem Startkapital — und du kannst später nahtlos in eine GmbH umwandeln!',
      alternative: 'Wenn du gar keine Notarkosten zahlen willst und kaum Haftungsrisiko siehst, geht auch das Einzelunternehmen.'
    };
  }
  return {
    recommendedId: 'einzel',
    title: 'Noras Empfehlung: Einzelunternehmen (schlanker Start)',
    reason: 'Bei sehr knappem Startkapital (< 2.500 €) kostet das Einzelunternehmen 0 € Notar und lässt dich sofort loslegen — sobald Rücklagen da sind, solltest du wegen der Haftung in eine UG/GmbH wechseln.',
    alternative: 'Sobald 1.500–2.500 € da sind, wechsle für Haftungsschutz in die UG.'
  };
}

