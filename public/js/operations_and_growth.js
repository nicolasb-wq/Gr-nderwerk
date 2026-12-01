// Erweiterte Unternehmens-Steuerung (v6):
// 1) Gezielte aktive Investorensuche + max. 1x jaehrlich eingehende Investoren-Anfragen
// 2) Rollen-, Positions- & Branchen-spezifische Mitarbeiter-Weiterbildungen
// 3) Eigene Mitarbeiter-Ideen (Produkt-Features, Tochter-Spin-offs & neue Geschaeftsideen)
// 4) Zusaetzliche Aktionspunkte (AP) & dauerhafte Kostensenkung durch gezielte Entwicklung (F&E)

import { isRealEstateSector, getSectorType } from './sector_profiles.js';
import { clamp } from './prng.js';

// ==================== 1. AKTIVE INVESTORENSUCHE ====================
export const INVESTOR_SEARCH_PROFILES = [
  {
    id: 'angel',
    name: 'Branchen-Business-Angel suchen',
    emoji: '👼',
    searchCost: 1500,
    apCost: 1,
    minValuation: 0,
    mult: 0.14,
    minTicket: 40000,
    maxTicket: 140000,
    liqPref: 0,
    desc: 'Erfahrene Unternehmerpersönlichkeit mit Branchennetzwerk (+2 Wissen, faire 0x-Klausel, moderates Ticket).'
  },
  {
    id: 'vc_growth',
    name: 'Wachstums-VC / Branchenfonds ansprechen',
    emoji: '🌱',
    searchCost: 4500,
    apCost: 1,
    minValuation: 220000,
    mult: 0.2,
    minTicket: 150000,
    maxTicket: 750000,
    liqPref: 1,
    desc: 'Großes Wachstumsticket über strukturierten Datenraum (ab 220.000 € Bewertung; Wahl zwischen fairem Deal & Turbo).'
  },
  {
    id: 'family_office',
    name: 'Family Office / Versorgungswerk gewinnen',
    emoji: '🏛️',
    searchCost: 6500,
    apCost: 1,
    minValuation: 420000,
    mult: 0.22,
    minTicket: 280000,
    maxTicket: 1500000,
    liqPref: 0,
    desc: 'Geduldiges Langfrist-Kapital ohne kurzfristigen Exit-Druck und ohne Erlösvorzug (ab 420.000 € Bewertung).'
  },
  {
    id: 'silent_mezzanine',
    name: 'Stille Beteiligung / Mezzanine strukturieren',
    emoji: '🤝',
    searchCost: 2800,
    apCost: 1,
    minValuation: 180000,
    mult: 0.12,
    minTicket: 55000,
    maxTicket: 250000,
    liqPref: 0,
    isSilent: true,
    desc: 'Eigenkapital-ähnliche Stärkung deiner Kasse mit 0 % Stimmrechts- und Anteilsabgabe (nur laufende Gewinnbeteiligung)!'
  }
];

// ==================== 2. POSITIONS- & ROLLENABHÄNGIGE WEITERBILDUNGEN ====================
export function getTrainingCoursesForEmployee(emp, ideaId) {
  const isImmo = isRealEstateSector(ideaId);
  const isHw = getSectorType(ideaId) === 'hardware_green';
  const courses = [];

  // A) Abteilungs- & Branchen-spezifische Fachkurse
  if (emp.role === 'dev') {
    if (isImmo) {
      courses.push(
        {
          id: 'immo_hoai_vob',
          name: '🏗️ HOAI-/VOB-Bauleitung & Nachtragsabwehr',
          cost: 2100,
          skillGain: 13,
          moraleGain: 6,
          fx: { renoCostBonus: 0.03 },
          desc: '+13 Skill & strengere Baukostenkontrolle bei Sanierung und Neubau.'
        },
        {
          id: 'immo_holz_bim',
          name: '🌲 Serieller Holz-Hybrid- & BIM-Planungskurs',
          cost: 2900,
          skillGain: 16,
          moraleGain: 8,
          fx: { ideaSpark: true },
          desc: '+16 Skill, +8 Laune & inspiriert eigene Sanierungs-/Neubau-Ideen!'
        }
      );
    } else if (isHw) {
      courses.push(
        {
          id: 'hw_cad_lean',
          name: '⚙️ Lean-Fertigung & Stücklisten-Optimierung',
          cost: 2100,
          skillGain: 13,
          moraleGain: 6,
          fx: { varCostCut: 0.03 },
          desc: '+13 Skill & senkt dauerhaft variable Material-/Stückkosten um 3 %!'
        },
        {
          id: 'hw_ce_patent',
          name: '🛡️ CE-Zertifizierung & Industriestandards',
          cost: 2700,
          skillGain: 15,
          moraleGain: 7,
          fx: { ideaSpark: true },
          desc: '+15 Skill & weckt Erfindergeist für neue Produktmodule.'
        }
      );
    } else {
      courses.push(
        {
          id: 'saas_cloud_arch',
          name: '🧱 Cloud-Architektur & Serverkosten-Tuning',
          cost: 2100,
          skillGain: 13,
          moraleGain: 6,
          fx: { overheadCut: 0.03 },
          desc: '+13 Skill & senkt laufende Server-/Basis-Fixkosten dauerhaft um 3 %!'
        },
        {
          id: 'saas_sec_scale',
          name: '🔐 Enterprise-Security & Produkt-Innovation',
          cost: 2800,
          skillGain: 16,
          moraleGain: 7,
          fx: { ideaSpark: true },
          desc: '+16 Skill & hohe Chance auf eigene Produkt-/Spin-off-Idee!'
        }
      );
    }
  } else if (emp.role === 'marketer') {
    courses.push(
      isImmo
        ? {
            id: 'mkt_immo_3d',
            name: '🏠 3D-Visualisierung, Staging & Exposé-Psychologie',
            cost: 1900,
            skillGain: 13,
            moraleGain: 7,
            fx: { convBonus: 0.03 },
            desc: '+13 Skill & +3 % höhere Abschlussquote im Vermarktungs-Pult.'
          }
        : {
            id: 'mkt_funnel_psych',
            name: '🎯 Performance-Funnel & Konversions-Psychologie',
            cost: 1900,
            skillGain: 13,
            moraleGain: 7,
            fx: { convBonus: 0.03 },
            desc: '+13 Skill & +3 % dauerhafte Werbe-Konversion.'
          },
      {
        id: 'mkt_brand_story',
        name: '🎬 Marken-Positionierung & Markt-Radar',
        cost: 2500,
        skillGain: 14,
        moraleGain: 8,
        fx: { ideaSpark: true },
        desc: '+14 Skill & entdeckt Marktlücken für neue Angebote!'
      }
    );
  } else if (emp.role === 'support') {
    courses.push(
      isImmo
        ? {
            id: 'sup_weg_cert',
            name: '🔑 Zertifizierter Verwalter (§ 26a WEG) & Mietrecht',
            cost: 2000,
            skillGain: 14,
            moraleGain: 6,
            fx: { churnCut: 0.008 },
            desc: '+14 Skill, rechtssichere Nebenkostenabrechnung & treuere Mieter:innen.'
          }
        : {
            id: 'sup_cs_master',
            name: '🎧 Customer-Success & proaktive Kundenbindung',
            cost: 1900,
            skillGain: 14,
            moraleGain: 6,
            fx: { churnCut: 0.008 },
            desc: '+14 Skill & senkt dauerhaft die monatliche Kündigungsrate!'
          },
      {
        id: 'sup_mediation',
        name: '🧘 Konflikt-Mediation & Stress-Resilienz',
        cost: 1500,
        skillGain: 10,
        moraleGain: 12,
        stressCut: 20,
        desc: '+10 Skill, +12 Zufriedenheit & baut sofort -20 Belastung ab.'
      }
    );
  } else if (emp.role === 'sales') {
    courses.push(
      isImmo
        ? {
            id: 'sal_offmarket',
            name: '🕵️ Off-Market-Eigentümerakquise & Ankaufstaktik',
            cost: 2300,
            skillGain: 15,
            moraleGain: 7,
            fx: { ideaSpark: true },
            desc: '+15 Skill, stärkere Kaufpreis-Verhandlung & neue Deal-Ideen!'
          }
        : {
            id: 'sal_enterprise',
            name: '💼 Key-Account-Abschluss & Rahmenverträge',
            cost: 2300,
            skillGain: 15,
            moraleGain: 7,
            fx: { ideaSpark: true },
            desc: '+15 Skill & mehr Neukunden pro Monat im Direktvertrieb.'
          }
    );
  } else if (emp.role === 'ai') {
    courses.push(
      isImmo
        ? {
            id: 'ai_dena_kfw',
            name: '☀️ dena-Energieeffizienz-Experte & KfW-Förderrecht',
            cost: 2600,
            skillGain: 16,
            moraleGain: 7,
            fx: { impactAdd: 0.08 },
            desc: '+16 Skill, höhere KfW-Tilgungszuschüsse & +0,08 Gemeinwohl!'
          }
        : {
            id: 'ai_agent_ops',
            name: '🤖 Autonome KI-Workflows & Prozess-Automatisierung',
            cost: 2600,
            skillGain: 16,
            moraleGain: 7,
            fx: { overheadCut: 0.04, ideaSpark: true },
            desc: '+16 Skill, -4 % Basis-Fixkosten & starke Spin-off-Impulse!'
          }
    );
  }

  // B) Positions- / Karriere-spezifische Weiterbildungen!
  if (emp.seniority === 0) {
    courses.push({
      id: 'pos_junior_bootcamp',
      name: '🚀 Junior-Praxis-Bootcamp (Schnellstart zur Fachkraft)',
      cost: 1200,
      skillGain: 14,
      moraleGain: 8,
      desc: 'Speziell für Juniors: +14 Skill zum fairen Einstiegspreis!'
    });
  }
  if (emp.seniority >= 1) {
    courses.push({
      id: 'pos_lead_academy',
      name: '🧭 Führungs-, Mentoring- & Team-Lead-Akademie',
      cost: 2900,
      skillGain: 12,
      moraleGain: 10,
      stressCut: 14,
      desc: 'Ab Fachkraft: +12 Skill, -14 Stress & Vorbereitung auf Führungsrollen.'
    });
  }
  if (emp.seniority >= 2) {
    courses.push({
      id: 'pos_exec_intrapreneur',
      name: '👑 Executive-MBA & Intrapreneurship (Prokura / Spin-offs)',
      cost: 4400,
      skillGain: 13,
      moraleGain: 14,
      fx: { guaranteedIdea: true },
      desc: 'Ab Senior/Lead: +13 Skill & Mitarbeiter:in legt sofort eine eigene Produkt- oder Firmenidee vor!'
    });
  }

  return courses;
}

// ==================== 3. MITARBEITER-IDEENSCHMIEDE (FEATURES, SPIN-OFFS & NEUE FIRMENIDEEN) ====================
const IDEA_TEMPLATES_IMMO = [
  {
    kind: 'feature',
    badge: '💡 Objekt- & Verwaltungs-Innovation',
    title: 'Automatisches Mieterstrom- & Wärmepumpen-Abrechnungsmodul',
    pitch: 'Wir bündeln lokalen PV-Dachstrom direkt mit unseren Mietwohnungen — senkt Nebenkosten und bringt laufende Zusatzerlöse!',
    implementCost: 6500,
    effectSummary: '+2 Bau-/Sanierungsstufen, -6 % laufende Bewirtschaftungskosten & +0,12 Gemeinwohl',
    fx: { prodLvl: 2, varCostCut: 0.06, impact: 0.12 }
  },
  {
    kind: 'feature',
    badge: '💡 Bau- & Sanierungs-Innovation',
    title: 'Vorgefertigte Bad- & Strang-Sanierungskerne',
    pitch: 'Mit standardisierten Modulen halbieren wir den Handwerker-Leerstand bei Altbau-Sanierungen!',
    implementCost: 8500,
    effectSummary: '+2 Stufen, -8 % Basis-Fixkosten & +6 verwaltete Einheiten',
    fx: { prodLvl: 2, overheadCut: 0.08, custAdd: 6 }
  },
  {
    kind: 'spinoff',
    badge: '🚀 Tochter-Firma (Spin-off)',
    title: 'PropTech-Handwerker- & Sanierungsportal GmbH',
    spinoffName: 'WerkTakt Sanierungs-Portal GmbH',
    pitch: 'Ich möchte unsere interne Handwerker-Steuerung als eigenständige Plattform für andere Hausverwaltungen ausgründen!',
    spinoffSeedCost: 22000,
    internalCost: 9500,
    monthlyProfitShare: 2100,
    initialSpinoffVal: 95000
  },
  {
    kind: 'new_venture',
    badge: '🧭 Neue Schwester-Firmenidee',
    title: 'Kommunale Quartiers-Speicher & Ladeinfrastruktur KG',
    pitch: 'In unseren Wohnquartieren fehlen Schnelllader und Quartiersspeicher — als Lizenz- & Betreibermodell extrem gefragt!',
    licenseCost: 5000,
    monthlyLicenseIncome: 1350,
    instantSaleBonus: 16000
  }
];

const IDEA_TEMPLATES_TECH_HW = [
  {
    kind: 'feature',
    badge: '💡 Neue Produkt-Funktion',
    title: 'Selbstlernender Onboarding- & Kostenspar-Assistent',
    pitch: 'Reduziert manuelle Einrichtungsarbeit um die Hälfte und begeistert Neukunden in den ersten 5 Minuten!',
    implementCost: 6000,
    effectSummary: '+2 Produkt-Stufen, -8 % variable Stückkosten & +10 Direktkunden',
    fx: { prodLvl: 2, varCostCut: 0.08, custAdd: 10 }
  },
  {
    kind: 'feature',
    badge: '💡 Architektur- & Effizienz-Modul',
    title: 'Schlanke Edge-Komprimierung & Auto-Support',
    pitch: 'Spart massiv Server-/Materialressourcen im laufenden Betrieb und fängt Support-Tickets automatisch ab!',
    implementCost: 7500,
    effectSummary: '+1 Produkt-Stufe, -10 % Basis-Fixkosten & niedrigere Kündigungsrate',
    fx: { prodLvl: 1, overheadCut: 0.1, churnCut: 0.01 }
  },
  {
    kind: 'spinoff',
    badge: '🚀 Tochter-Firma (Spin-off)',
    title: 'Autonome Mittelstands-Workflow-Spin-off GmbH',
    spinoffName: 'FlussKern Automatisierungs GmbH',
    pitch: 'Aus unserem internen Werkzeug lässt sich eine eigenständige B2B-Tochterfirma bauen — eure Firma behält 45 % Holding-Anteile!',
    spinoffSeedCost: 20000,
    internalCost: 9000,
    monthlyProfitShare: 1950,
    initialSpinoffVal: 90000
  },
  {
    kind: 'new_venture',
    badge: '🧭 Neue Markt- & Firmenidee',
    title: 'Branchenübergreifender Compliance- & Öko-Prüfdienst',
    pitch: 'Kunden fragen ständig nach automatisierten Nachhaltigkeits-Nachweisen — wir können das als Lizenzprodukt oder Direkt-Deal verwerten!',
    licenseCost: 4800,
    monthlyLicenseIncome: 1250,
    instantSaleBonus: 15000
  }
];

export function createEmployeeIdeaProposal(state, emp, randomFn) {
  const pool = isRealEstateSector(state.ideaId) ? IDEA_TEMPLATES_IMMO : IDEA_TEMPLATES_TECH_HW;
  const usedTitles = new Set((state.employeeIdeas || []).map((i) => i.title));
  const candidates = pool.filter((t) => !usedTitles.has(t.title));
  const tpl = (candidates.length > 0 ? candidates : pool)[Math.floor(randomFn() * (candidates.length || pool.length))];

  return {
    id: `eidea_${state.month}_${Math.floor(randomFn() * 99999)}`,
    empId: emp.id,
    empName: emp.name,
    empRole: emp.role,
    monthCreated: state.month,
    ...tpl
  };
}

// ==================== 4. F&E-UPGRADES FÜR ZUSÄTZLICHE AP & KOSTENSENKUNG ====================
export const AP_RD_TIERS = [
  {
    level: 1,
    name: '⚡ Prozess- & Entscheidungs-Automatisierung I',
    cost: 9500,
    minProductLevel: 2,
    apCost: 1,
    desc: 'Digitalisiert Routine-Freigaben und Berichtswesen → Dauerhaft +1 Aktionspunkt (AP) jeden Monat!'
  },
  {
    level: 2,
    name: '🤖 KI-Betriebs- & Projektsteuerung II',
    cost: 24000,
    minProductLevel: 6,
    apCost: 1,
    desc: 'Vernetzt Team, Einkauf und Kunden-/Objektsteuerung → Dauerhaft +1 weiterer AP jeden Monat!'
  },
  {
    level: 3,
    name: '🧠 Autonomes Operations-Betriebssystem III',
    cost: 56000,
    minProductLevel: 12,
    apCost: 1,
    desc: 'Vollintegrierte Echtzeit-Steuerung → Dauerhaft +1 weiterer AP jeden Monat (insg. +3 F&E-AP)!'
  }
];

export const COST_RD_UPGRADES = [
  {
    id: 'lean_overhead',
    maxLevel: 3,
    name: '🔧 Overhead- & Fixkosten-Verschlankung entwickeln',
    baseCost: 5500,
    savingPerLevelPct: 0.14, // bis -42% Basis-Fixkosten!
    desc: 'Senkt dauerhaft deine monatlichen Basis-Fixkosten & Infrastruktur-Gemeinkosten um -14 % je Entwicklungsstufe.'
  },
  {
    id: 'unit_efficiency',
    maxLevel: 3,
    name: '⚙️ Stück- & Bewirtschaftungskosten-Optimierung entwickeln',
    baseCost: 6200,
    savingPerLevelPct: 0.12, // bis -36% variable Kosten!
    desc: 'Senkt dauerhaft die variablen Stück- bzw. Hausbewirtschaftungskosten pro Einheit um -12 % je Stufe.'
  }
];

export function clampReduction(val, max = 0.55) {
  return clamp(+val.toFixed(3), 0, max);
}
