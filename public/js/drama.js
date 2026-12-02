// Phase B: Rivale mit Persönlichkeit, Glücks- & Krisenmomente, Wünsche & Ängste, Monats-Rückschau.
// Reine Logik (kein DOM). Ereignisse nutzen das bestehende state.pendingEventModal-Format
// ({ id, title, emoji, category, description, choices: [{ label, text, fx } | { label, gamble }] }).
import { computeMetrics, nextRandom, pushNews } from './engine.js';

const DRAMA_MIN_GAP = 4; // Monate zwischen zwei Glücks-/Krisenmomenten
const DRAMA_CHANCE = 0.5;

function hasBigCo(state) {
  const lc = state.lifecycle;
  return !lc?.enabled || Boolean(lc.hasBigCompany);
}

/** Skaliert Geldbeträge: im frühen Lebensweg kleiner, im Konzern größer. */
function money(state, base) {
  if (!hasBigCo(state)) return Math.round(base * 0.08 / 10) * 10;
  const m = computeMetrics(state);
  const scale = Math.min(6, Math.max(1, (m.valuation || 0) / 400000));
  return Math.round((base * scale) / 100) * 100;
}

function eur(n) {
  return `${Math.abs(n).toLocaleString('de-DE')} €`;
}

// ==================== GLÜCKS- & KRISENMOMENTE ====================
const DRAMA_EVENTS = [
  {
    id: 'viral-post',
    kind: 'luck',
    when: () => true,
    build: (s) => {
      const cost = money(s, 1500);
      return {
        emoji: '🚀', category: 'Glücksmoment', title: 'Dein Beitrag geht viral!',
        description: 'Über Nacht teilen tausende Menschen deinen Beitrag. Die Aufmerksamkeit ist riesig, aber sie verfliegt schnell.',
        choices: [
          { label: `Welle reiten: Sonderaktion starten (-${eur(cost)})`, text: hasBigCo(s) ? 'Die Aktion zündet! Neue Kunden strömen herein.' : 'Die Aktion zündet! Hunderte neue Follower feiern dich!', fx: { cash: -cost, hype: 15, customersAdd: hasBigCo(s) ? 12 : 0, funnelAdd: 20, fame: 10 } },
          { label: 'Gelassen bleiben und genießen', text: 'Ein schöner Moment. Etwas Rückenwind bleibt.', fx: { hype: 6, happiness: 6 } }
        ]
      };
    }
  },
  {
    id: 'shady-investor',
    kind: 'dilemma',
    when: (s) => hasBigCo(s),
    build: (s) => {
      const amount = money(s, 25000);
      return {
        emoji: '🕶️', category: 'Dilemma', title: 'Ein dubioser Investor klopft an',
        description: 'Er bietet schnelles Geld ohne viele Fragen. Die Herkunft des Kapitals ist allerdings unklar.',
        choices: [
          { label: `Annehmen (+${eur(amount)}, Risiko!)`, gamble: { chance: 0.55,
            win: { text: 'Glück gehabt: Das Geld ist sauber und kommt genau richtig.', fx: { cash: amount, fame: 5 } },
            lose: { text: 'Die Presse deckt die Herkunft auf. Rufschaden und Anwaltskosten!', fx: { cash: Math.round(amount * 0.3), hype: -20, happiness: -10 } } } },
          { label: 'Höflich ablehnen', text: 'Du schläfst ruhig. Dein Netzwerk respektiert deine Haltung.', fx: { knowledge: 1, happiness: 4, fame: 5 } }
        ]
      };
    }
  },
  {
    id: 'water-damage',
    kind: 'crisis',
    when: () => true,
    build: (s) => {
      const insured = Boolean(s.engagement?.mp45?.insurance);
      const cost = insured ? 0 : money(s, 4000);
      return {
        emoji: '💧', category: 'Krise', title: hasBigCo(s) ? 'Wasserschaden im Büro!' : 'Wasserschaden in deinem Zimmer!',
        description: 'Ein Rohr ist geplatzt. Technik und Unterlagen sind in Gefahr.',
        choices: [
          { label: `Sofort Notdienst rufen (-${eur(cost)})`, text: 'Schnell gehandelt, Schaden begrenzt.', fx: { cash: -cost, knowledge: 1 } },
          { label: 'Auf die Versicherung warten (Risiko)', gamble: { chance: 0.5,
            win: { text: 'Die Versicherung zahlt alles. Glück gehabt!', fx: { happiness: 3 } },
            lose: { text: 'Die Versicherung lehnt ab, der Schaden ist inzwischen größer.', fx: { cash: -Math.round(cost * 2.2), happiness: -8 } } } }
        ]
      };
    }
  },
  {
    id: 'mentor-tip',
    kind: 'luck',
    when: () => true,
    build: () => ({
      emoji: '🧓', category: 'Glücksmoment', title: 'Eine erfahrene Gründerin bietet dir Rat an',
      description: 'Sie hat drei Firmen aufgebaut und verkauft. Für einen Kaffee teilt sie ihre wichtigsten Lektionen.',
      choices: [
        { label: 'Zuhören und mitschreiben', text: 'Unbezahlbare Einsichten! Du verstehst jetzt viel mehr.', fx: { knowledge: 3, fame: 5 } },
        { label: 'Um eine Vorstellung in ihrem Netzwerk bitten', text: 'Sie stellt dich zwei spannenden Kontakten vor.', fx: { funnelAdd: 15, hype: 5 } }
      ]
    })
  },
  {
    id: 'press-portrait',
    kind: 'luck',
    when: (s) => hasBigCo(s),
    build: () => ({
      emoji: '📰', category: 'Glücksmoment', title: 'Die Lokalzeitung will ein Porträt über dich',
      description: 'Ein großer Artikel mit Foto, ein halber Tag Aufwand.',
      choices: [
        { label: 'Zusagen und groß inszenieren', text: 'Der Artikel erscheint auf Seite 1 des Lokalteils!', fx: { hype: 12, funnelAdd: 25, fame: 10 } },
        { label: 'Absagen, keine Zeit', text: 'Du bleibst fokussiert. Vielleicht ein anderes Mal.', fx: { knowledge: 1 } }
      ]
    })
  },
  {
    id: 'burnout-warning',
    kind: 'crisis',
    when: (s) => (s.privateLife?.happiness ?? 100) < 55 || (s.lifecycle?.enabled && (s.lifecycle.energy ?? 100) < 35),
    build: (s) => {
      const cost = money(s, 2000);
      return {
        emoji: '🥵', category: 'Krise', title: 'Warnsignal: Du bist am Limit',
        description: 'Schlafprobleme, Gereiztheit, Kopfschmerzen. Dein Körper sendet deutliche Signale.',
        choices: [
          { label: `Eine Woche Auszeit nehmen (-${eur(cost)})`, text: 'Erholt und mit klarem Kopf kehrst du zurück.', fx: { cash: -cost, happiness: 20, energy: 25, health: 10 } },
          { label: 'Durchziehen (Risiko)', gamble: { chance: 0.4,
            win: { text: 'Du hältst durch und schließt ein wichtiges Projekt ab.', fx: { cash: Math.round(cost * 1.5), fame: 5 } },
            lose: { text: 'Du brichst zusammen und fällst zwei Wochen aus.', fx: { happiness: -15, energy: -20, health: -15, hype: -5 } } } }
        ]
      };
    }
  },
  {
    id: 'rival-poach',
    kind: 'rival',
    when: (s) => hasBigCo(s) && s.rival?.active && (s.employees?.length || 0) >= 1,
    build: (s) => {
      const cost = money(s, 3000);
      return {
        emoji: '🎣', category: `Rivale: ${s.rival.name}`, title: `${s.rival.boss} will dein bestes Teammitglied abwerben!`,
        description: 'Das Angebot ist großzügig. Dein Team beobachtet genau, wie du reagierst.',
        choices: [
          { label: `Gegenangebot machen (-${eur(cost)})`, text: 'Sie bleibt und ist motivierter als je zuvor.', fx: { cash: -cost, knowledge: 1, fame: 5 } },
          { label: 'Persönliches Gespräch über Vision (Risiko)', gamble: { chance: 0.6,
            win: { text: 'Deine Vision überzeugt. Sie bleibt, ganz ohne Gehaltserhöhung!', fx: { happiness: 5, fame: 10 } },
            lose: { text: 'Sie geht trotzdem und nimmt Kunden mit.', fx: { customersPct: -0.06, rivalCustomersPct: 0.08, hype: -4 } } } }
        ]
      };
    }
  },
  {
    id: 'rival-price-war',
    kind: 'rival',
    when: (s) => hasBigCo(s) && s.rival?.active && (s.customers || 0) > 5,
    build: (s) => {
      const cost = money(s, 5000);
      return {
        emoji: '⚔️', category: `Rivale: ${s.rival.name}`, title: `${s.rival.name} startet einen Preiskampf!`,
        description: `${s.rival.boss} senkt die Preise um 20 % und verspottet dich öffentlich.`,
        choices: [
          { label: `Mitziehen mit Rabattaktion (-${eur(cost)})`, text: 'Du hältst deine Kunden, aber es kostet.', fx: { cash: -cost, rivalCustomersPct: -0.05 } },
          { label: 'Mit Qualität kontern (Risiko)', gamble: { chance: 0.55,
            win: { text: 'Die Kunden schätzen Qualität. Der Rivale verliert Marktanteile!', fx: { hype: 10, customersPct: 0.06, rivalCustomersPct: -0.12, fame: 15 } },
            lose: { text: 'Der Preis siegt. Ein Teil deiner Kunden wechselt.', fx: { customersPct: -0.1, rivalCustomersPct: 0.1 } } } },
          { label: 'Ignorieren', text: 'Ein paar Kunden wechseln, du bleibst gelassen.', fx: { customersPct: -0.05, rivalCustomersPct: 0.05 } }
        ]
      };
    }
  },
  {
    id: 'logistics-maut-spike',
    kind: 'crisis',
    when: (s) => hasBigCo(s) && s.ideaId === 'logistik-spedition',
    build: (s) => {
      const cost = money(s, 4500);
      return {
        emoji: '🛣️', category: 'Logistik-Krise', title: 'LKW-Maut & Dieselpreis ziehen kräftig an!',
        description: 'Auf der Autobahn steigen die Kilometerkosten spürbar. Deine Disponenten schlagen Alarm.',
        choices: [
          { label: `⚡ Gleitklausel ziehen & E-Sprinter nachrüsten (-${eur(cost)})`, text: 'Sauber gelöst! Die Kunden akzeptieren die faire Anpassung und deine Flotte wird effizienter.', fx: { cash: -cost, knowledge: 2, hype: 6, fame: 10 } },
          { label: '🤝 Preise stabil halten, um Kunden zu binden (Risiko)', gamble: { chance: 0.5,
            win: { text: 'Deine Loyalität spricht sich herum — zwei neue Großverlader unterschreiben!', fx: { customersAdd: 8, hype: 8, fame: 12 } },
            lose: { text: 'Die Marge schmilzt diesen Monat empfindlich weg.', fx: { cash: -Math.round(cost * 1.4), happiness: -5 } } } }
        ]
      };
    }
  },
  {
    id: 'btc-halving-cycle',
    kind: 'dilemma',
    when: (s) => hasBigCo(s) && s.ideaId === 'bitcoin-mining',
    build: (s) => {
      const cost = money(s, 5500);
      return {
        emoji: '₿', category: 'Bitcoin-Mining · Zyklus', title: 'Halving & Difficulty-Sprung im Netzwerk!',
        description: 'Die Block-Belohnung halbiert sich — ineffiziente Konkurrenten müssen abschalten. Deine Chance?',
        choices: [
          { label: `❄️ Effizienz-Upgrade & Überschuss-PPA sichern (-${eur(cost)})`, text: 'Deine J/TH-Effizienz ist spitze! Während andere abschalten, wächst dein Marktanteil.', fx: { cash: -cost, hype: 10, rivalCustomersPct: -0.1, knowledge: 2, fame: 15 } },
          { label: '⚡ Volle Hashrate durchlaufen lassen (Risiko)', gamble: { chance: 0.55,
            win: { text: 'Der Bitcoin-Kurs zieht stark an — Rekordertrag im Pool!', fx: { cash: Math.round(cost * 2.2), hype: 12, fame: 18 } },
            lose: { text: 'Hohe Stromrechnung bei schwachem Kurs — ein teurer Monat.', fx: { cash: -Math.round(cost * 1.3), happiness: -6 } } } }
        ]
      };
    }
  },
  {
    id: 'ecom-influencer-drop',
    kind: 'luck',
    when: (s) => hasBigCo(s) && s.ideaId === 'ecom-marke',
    build: (s) => {
      const cost = money(s, 2500);
      return {
        emoji: '📦', category: 'E-Commerce · Drop', title: 'Top-Creator will eine Limited Edition mit dir droppen!',
        description: 'Dein Lager müsste kurzfristig aufgestockt werden — dafür winkt ein ausverkaufter Drop.',
        choices: [
          { label: `🔥 Drop starten (-${eur(cost)})`, text: 'In 18 Minuten ausverkauft! Riesiger Marken-Schub.', fx: { cash: -cost, hype: 14, customersAdd: 14, fame: 15 } },
          { label: '📦 Kleiner Test-Batch (0 €)', text: 'Kein Risiko, aber solides Wachstum.', fx: { funnelAdd: 14, hype: 5 } }
        ]
      };
    }
  },
  {
    id: 'gaming-steam-sale',
    kind: 'luck',
    when: (s) => hasBigCo(s) && s.ideaId === 'gaming-studio',
    build: (s) => ({
      emoji: '🎮', category: 'Gaming-Studio · Launch', title: 'Dein Spiel landet auf der Steam-Startseite!',
      description: 'Tausende Spieler setzen dein Spiel auf die Wishlist. Ein kostenloses Content-Update könnte den Hype verdoppeln.',
      choices: [
        { label: '✨ Kostenloses Community-Update veröffentlichen', text: '96 % „Äußerst positiv“! Die Spieler feiern dein Studio.', fx: { hype: 16, customersAdd: 18, fame: 18 } },
        { label: '💎 Mini-DLC direkt verkaufen (+4.500 €)', text: 'Schneller Umsatz, die Community bleibt zufrieden.', fx: { cash: 4500, hype: 4, fame: 8 } }
      ]
    })
  },
  {
    id: 'media-pr-scandal',
    kind: 'crisis',
    when: (s) => hasBigCo(s) && s.month >= 8,
    build: (s) => {
      const cost = money(s, 3000);
      return {
        emoji: '📺', category: 'Medien & Krisen-PR', title: 'Kritischer Artikel in der Wirtschaftspresse!',
        description: 'Ein ehemaliger Geschäftspartner streut Gerüchte. Wie reagierst du?',
        choices: [
          { label: `🎤 Offensiver Transparenz-Livestream (Risiko!)`, gamble: { chance: 0.6,
            win: { text: 'PR-Meisterstück! Du drehst den Skandal in kostenlose Werbung (+15 Hype)!', fx: { hype: 15, fame: 20, happiness: 5 } },
            lose: { text: 'Ein unglückliches Zitat geht viral — kurzfristiger Gegenwind.', fx: { hype: -10, happiness: -6 } } } },
          { label: `📑 PR-Agentur einschalten (-${eur(cost)})`, text: 'Professionell eingefangen — der Sturm legt sich sofort.', fx: { cash: -cost, knowledge: 1 } }
        ]
      };
    }
  },
  {
    id: 'aunt-inheritance',
    kind: 'luck',
    when: (s) => s.month >= 12,
    build: () => ({
      emoji: '💌', category: 'Privatleben · Familie', title: 'Überraschung: Großtante Erna hinterlässt dir ein Sparbuch!',
      description: 'Der Notar ruft an — deine Großtante mochte deinen Fleiß und hat dir 4.500 € vermacht.',
      choices: [
        { label: '📈 Direkt ins private Ersparte legen (+4.500 €)', text: 'Ein wunderbares privates Polster in Ehren an Tante Erna!', fx: { savings: 4500, happiness: 6 } },
        { label: '🌿 Die Hälfte an ein lokales Jugendprojekt spenden (+2.250 €)', text: 'Großzügig! Dein Gemeinwohl und dein Ruf im Kiez steigen.', fx: { savings: 2250, impactAdd: 0.12, fame: 15, happiness: 10 } }
      ]
    })
  },
  {
    id: 'child-school-play',
    kind: 'luck',
    when: (s) => (s.privateLife?.children || 0) >= 1,
    build: () => ({
      emoji: '🎭', category: 'Privatleben · Familie', title: 'Heute Abend ist die Schul-Aufführung deines Kindes!',
      description: 'Gleichzeitig bittet ein wichtiger Geschäftspartner um ein spätes Abend-Meeting.',
      choices: [
        { label: '❤️ Zur Aufführung gehen — Familie geht vor!', text: 'Strahlende Kinderaugen in der ersten Reihe — unbezahlbar!', fx: { happiness: 14, fame: 5 } },
        { label: '💼 Zum Geschäfts-Meeting gehen (+2.500 €)', text: 'Guter Deal, aber zu Hause hängt der Haussegen kurz schief.', fx: { cash: 2500, happiness: -8 } }
      ]
    })
  },
  {
    id: 'salon-wedding-rush',
    kind: 'luck',
    when: (s) => hasBigCo(s) && s.ideaId === 'frisoer-salon',
    build: () => ({
      emoji: '✂️', category: 'Salon-Highlight', title: 'Große Promi-Hochzeit bucht deinen kompletten Salon!',
      description: 'Braut, Familie und 14 Gäste wollen Styling & Pflege — inklusive Social-Media-Erwähnung.',
      choices: [
        { label: '✨ Exklusiv-Tag öffnen (+3.200 €)', text: 'Traumhafte Fotos gehen lokal viral! Neue Stammkunden buchen wochenlang im Voraus.', fx: { cash: 3200, hype: 14, customersAdd: 12, fame: 15 } },
        { label: '📅 Reguläre Kunden vorziehen', text: 'Deine treuen Stammkunden danken es dir mit hoher Loyalität.', fx: { happiness: 6, fame: 5 } }
      ]
    })
  },
  {
    id: 'auto-warranty-claim',
    kind: 'crisis',
    when: (s) => hasBigCo(s) && s.ideaId === 'autohandel',
    build: (s) => {
      const cost = money(s, 3200);
      return {
        emoji: '🚗', category: 'Autohaus · Gewährleistung', title: 'Kunde meldet Getriebeschaden nach 4 Monaten!',
        description: 'Bei einem verkauften Gebrauchtwagen greift die gesetzliche Sachmängelhaftung.',
        choices: [
          { label: `🔧 Kulant in eigener Werkstatt reparieren (-${eur(cost)})`, text: 'Der Kunde ist begeistert von deiner Fairness und schreibt eine 5-Sterne-Bewertung!', fx: { cash: -cost, hype: 8, fame: 10 } },
          { label: '⚖️ Gutachten anfordern & streiten (Risiko)', gamble: { chance: 0.45,
            win: { text: 'Das Gutachten bestätigt Verschleiß — keine Zahlung nötig.', fx: { knowledge: 1 } },
            lose: { text: 'Du verlierst den Streit und zahlst Reparatur + Anwaltskosten!', fx: { cash: -Math.round(cost * 1.8), hype: -10 } } } }
        ]
      };
    }
  },
  {
    id: 'taxi-mega-fair',
    kind: 'luck',
    when: (s) => hasBigCo(s) && s.ideaId === 'taxi-zentrale',
    build: () => ({
      emoji: '🚕', category: 'Taxi-Zentrale · Boom', title: 'Internationale Messe & Stadion-Konzert am selben Wochenende!',
      description: 'Die ganze Stadt sucht dringend Taxis und Flughafen-Shuttles.',
      choices: [
        { label: '⚡ Volle Sonderschicht fahren (+4.200 €)', text: 'Rekord-Wochenende! Zwei Top-Hotels schließen direkt Rahmenverträge mit dir ab.', fx: { cash: 4200, customersAdd: 10, hype: 10, fame: 12 } },
        { label: '🤝 Normale Schichten & Team schonen', text: 'Guter Umsatz und entspannte Fahrer.', fx: { cash: 1800, happiness: 5 } }
      ]
    })
  },
  {
    id: 'farm-weather-harvest',
    kind: 'dilemma',
    when: (s) => hasBigCo(s) && s.ideaId === 'landwirtschaft',
    build: () => ({
      emoji: '🚜', category: 'Agrar · Erntezeit', title: 'Goldener Herbst — Rekordernte steht auf den Feldern!',
      description: 'Die Bio-Qualität ist spitze, aber in 48 Stunden zieht ein Gewitter auf.',
      choices: [
        { label: '🌾 Nachtschicht mit Lohn-Mähdrescher (-1.800 €)', text: 'Alles trocken eingebracht! Regional-Supermärkte zahlen Spitzenpreise (+6.500 €).', fx: { cash: 4700, hype: 8, fame: 14 } },
        { label: '🍀 Mit eigenen Maschinen auf gutes Wetter hoffen (Risiko)', gamble: { chance: 0.55,
          win: { text: 'Das Gewitter zieht vorbei — volle Rekordernte ohne Extrakosten (+6.500 €)!', fx: { cash: 6500, happiness: 8, fame: 15 } },
          lose: { text: 'Hagel schlägt ein Teil der Ernte nieder (-2.500 €).', fx: { cash: -2500, happiness: -6 } } } }
      ]
    })
  },
  {
    id: 'lucky-find',
    kind: 'luck',
    when: (s) => !hasBigCo(s),
    build: () => ({
      emoji: '🍀', category: 'Glücksmoment', title: 'Flohmarkt-Fund!',
      description: 'Zwischen altem Krempel entdeckst du einen gut erhaltenen Retro-Computer.',
      choices: [
        { label: 'Weiterverkaufen', text: 'Ein Sammler zahlt gut!', fx: { cash: 180, fame: 5 } },
        { label: 'Behalten und daran tüfteln', text: 'Du lernst eine Menge über Technik.', fx: { knowledge: 2, happiness: 5 } }
      ]
    })
  }
];

function maybeTriggerDrama(state, report) {
  const e = state.engagement;
  if (state.gameOver || state.pendingEventModal || state.pendingInvestorModal) return;
  if (state.month < 3 || state.month - (e.lastDramaMonth || 0) < DRAMA_MIN_GAP) return;
  if (nextRandom(state) > DRAMA_CHANCE) return;
  const pool = DRAMA_EVENTS.filter((ev) => ev.when(state) && ev.id !== e.lastDramaId);
  if (!pool.length) return;
  const def = pool[Math.floor(nextRandom(state) * pool.length)];
  const ev = def.build(state);
  state.pendingEventModal = { id: `drama-${def.id}-${state.month}`, ...ev };
  e.lastDramaMonth = state.month;
  e.lastDramaId = def.id;
  report.drama = def.kind;
}

// ==================== RIVALE MIT PERSÖNLICHKEIT ====================
const TRASH_TALK_LEAD = [
  'Glück hat jeder mal. Warte ab, bis wir richtig loslegen.',
  'Nette kleine Firma. Wie viel willst du dafür?',
  'Unsere Investoren lachen über deine Zahlen. Noch.'
];
const TRASH_TALK_TRAIL = [
  'Hast du schon über einen Plan B nachgedacht?',
  'Wir haben diesen Monat mehr Kunden gewonnen als du insgesamt hast.',
  'Ich hätte da einen Job für dich. Als Praktikant.'
];

export function getMarketShare(state) {
  if (!state.rival?.active) return null;
  const me = state.customers || 0;
  const rv = state.rival.customers || 0;
  if (me + rv <= 0) return 50;
  return Math.round((me / (me + rv)) * 100);
}

function processRival(state, report) {
  const e = state.engagement;
  if (!hasBigCo(state) || !state.rival?.active) return;
  const r = state.rival;
  // Der Rivale wächst stetig, bei starkem Hype des Spielers etwas langsamer
  const growth = 0.018 - Math.min(0.012, (state.hype || 0) / 8000);
  r.customers = Math.max(1, Math.round((r.customers || 0) * (1 + growth) + 1));
  const leading = (state.customers || 0) > r.customers;
  if (e.rivalLeading === undefined) e.rivalLeading = leading;
  if (leading && !e.rivalLeading) {
    e.fame += 20;
    report.rivalOvertake = true;
    pushNews(state, `${r.boss} 😤`, `Das war erst der Anfang. ${r.name} schlägt zurück!`);
  } else if (!leading && e.rivalLeading) {
    report.rivalOvertaken = true;
    pushNews(state, `${r.boss} 😎`, `${r.name} ist wieder die Nummer 1. Gewöhn dich dran.`);
  }
  e.rivalLeading = leading;
  if (state.month % 3 === 0) {
    const pool = leading ? TRASH_TALK_LEAD : TRASH_TALK_TRAIL;
    pushNews(state, `${r.boss} (${r.name})`, pool[Math.floor(nextRandom(state) * pool.length)]);
  }
}

// ==================== WÜNSCHE & ÄNGSTE ====================
const WISHES = [
  { id: 'cash', icon: '💰', when: () => true, make: (s) => { const t = money(s, 5000); return { label: `Mehr Geld: +${eur(t)} Guthaben`, start: s.cash || 0, target: t }; }, value: (s) => s.cash || 0 },
  { id: 'hype', icon: '📣', when: (s) => (s.hype || 0) < 85, make: (s) => ({ label: 'Bekannt werden: Hype um 10 steigern', start: s.hype || 0, target: 10 }), value: (s) => s.hype || 0 },
  { id: 'knowledge', icon: '📚', when: () => true, make: (s) => ({ label: 'Dazulernen: +3 Wissen', start: s.knowledge || 0, target: 3 }), value: (s) => s.knowledge || 0 },
  { id: 'happy', icon: '😊', when: (s) => (s.privateLife?.happiness ?? 100) < 85, make: (s) => ({ label: 'Glücklicher werden: Zufriedenheit +8', start: s.privateLife?.happiness ?? 0, target: 8 }), value: (s) => s.privateLife?.happiness ?? 0 },
  { id: 'team', icon: '👥', when: (s) => hasBigCo(s), make: (s) => ({ label: 'Team vergrößern: 1 neue Person einstellen', start: s.employees?.length || 0, target: 1 }), value: (s) => s.employees?.length || 0 },
  { id: 'customers', icon: '🤝', when: (s) => hasBigCo(s), make: (s) => ({ label: 'Mehr Kunden: +10 Kunden', start: s.customers || 0, target: 10 }), value: (s) => s.customers || 0 }
];

const FEARS = [
  { id: 'broke', icon: '😨', label: 'Angst vor der Pleite', hint: 'Halte dein Guthaben über 3 Monatskosten.', active: (s, m) => hasBigCo(s) && (s.cash || 0) < (m.totalCashOutflow || 0) * 3 },
  { id: 'burnout', icon: '🥵', label: 'Angst vor dem Ausbrennen', hint: 'Halte deine Zufriedenheit über 50.', active: (s) => (s.privateLife?.happiness ?? 100) < 50 },
  { id: 'rival', icon: '😤', label: 'Angst, vom Rivalen abgehängt zu werden', hint: 'Hab mehr Kunden als der Rivale.', active: (s) => hasBigCo(s) && s.rival?.active && (s.rival.customers || 0) > (s.customers || 0) },
  { id: 'standstill', icon: '🐌', label: 'Angst vor Stillstand', hint: 'Erreiche regelmäßig Ziele oder Wünsche.', active: (s) => s.month - (s.engagement.lastAchievementMonth || 0) > 6 }
];

const FEAR_CONQUER_MONTHS = 12;

function newWish(state) {
  const e = state.engagement;
  const pool = WISHES.filter((w) => w.when(state) && w.id !== e.wish?.id);
  const def = pool[(e.wishSeq || 0) % pool.length];
  e.wishSeq = (e.wishSeq || 0) + 1;
  e.wish = { id: def.id, icon: def.icon, ...def.make(state), reward: money(state, 800), fame: 10 };
}

function newFear(state) {
  const e = state.engagement;
  const pool = FEARS.filter((f) => f.id !== e.fear?.id && (hasBigCo(state) || !['broke', 'rival'].includes(f.id)));
  const def = pool[Math.floor(nextRandom(state) * pool.length)];
  e.fear = { id: def.id, safeMonths: 0 };
}

export function wishProgress(state) {
  const w = state.engagement?.wish;
  if (!w) return 0;
  const def = WISHES.find((d) => d.id === w.id);
  if (!def) return 0;
  return Math.min(w.target, Math.max(0, def.value(state) - w.start));
}

export function getFearInfo(state) {
  const f = state.engagement?.fear;
  if (!f) return null;
  const def = FEARS.find((d) => d.id === f.id);
  if (!def) return null;
  const m = computeMetrics(state);
  return { ...def, safeMonths: f.safeMonths, triggered: Boolean(def.active(state, m)) };
}

function processWishesAndFears(state, report) {
  const e = state.engagement;
  if (!e.wish) newWish(state);
  if (!e.fear) newFear(state);

  const w = e.wish;
  if (wishProgress(state) >= w.target) {
    state.cash += w.reward;
    e.fame += w.fame;
    if (state.privateLife) state.privateLife.happiness = Math.min(100, (state.privateLife.happiness || 0) + 6);
    e.lastAchievementMonth = state.month;
    report.wish = w;
    newWish(state);
  }

  const fear = getFearInfo(state);
  if (fear) {
    if (fear.triggered) {
      e.fear.safeMonths = 0;
      if (state.privateLife) state.privateLife.happiness = Math.max(0, (state.privateLife.happiness || 0) - 3);
      report.fearTriggered = fear;
    } else {
      e.fear.safeMonths += 1;
      if (e.fear.safeMonths >= FEAR_CONQUER_MONTHS) {
        e.fame += 30;
        state.cash += money(state, 2000);
        e.fearsConquered = (e.fearsConquered || 0) + 1;
        report.fearConquered = fear;
        newFear(state);
      }
    }
  }
}

// ==================== MONATS-RÜCKSCHAU ("Warum ist das passiert?") ====================
function buildReview(state, report) {
  const m = computeMetrics(state);
  const income = (m.revenue || 0) + (m.totalRentalIncome || 0);
  const costs = [
    ['Personal', m.totalPersonnelCost],
    ['Miete & Betrieb', (m.hqRent || 0) + (m.hqOperatingCost || 0)],
    ['Marketing', m.marketingRecurring],
    ['Zinsen & Tilgung', (m.bankLoanInterest || 0) + (m.mortgageInterest || 0) + (m.mortgagePrincipal || 0)],
    ['Steuern', m.estimatedMonthlyTax]
  ].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const notes = [];
  if (report.customersDelta > 0) notes.push(`+${report.customersDelta} Kunden gewonnen`);
  if (report.customersDelta < 0) notes.push(`${report.customersDelta} Kunden verloren${state.rival?.active ? ' (u. a. an den Rivalen)' : ''}`);
  if (costs[0]) notes.push(`Größter Kostenblock: ${costs[0][0]} (${eur(Math.round(costs[0][1]))})`);
  if (report.cashDelta < 0 && income < (m.totalCashOutflow || 0)) notes.push('Die laufenden Kosten liegen über den Einnahmen.');
  if (report.completed?.length) notes.push(`Zielprämien: +${eur(report.completed.reduce((s, g) => s + g.reward, 0))}`);
  if (report.streakReward) notes.push(`Serienbonus: +${eur(report.streakReward)}`);
  if (report.wish) notes.push(`Wunschprämie: +${eur(report.wish.reward)}`);
  if (report.perkCash > 0) notes.push(`Perks & ${report.synergyCount || 0} Synergie(n): +${eur(report.perkCash)}`);
  state.engagement.lastReview = {
    month: state.month,
    cashDelta: report.cashDelta,
    income: Math.round(income),
    outflow: Math.round(m.totalCashOutflow || 0),
    notes
  };
}

/** Wird von processEngagementAfterMonth aufgerufen. */
export function processDramaAfterMonth(state, report) {
  processRival(state, report);
  processWishesAndFears(state, report);
  buildReview(state, report);
  maybeTriggerDrama(state, report);
}

export function initDrama(state) {
  const e = state.engagement;
  if (!e.wish) newWish(state);
  if (!e.fear) newFear(state);
}

// ==================== VORSCHAU: Effekte als lesbare Chips ====================
const FX_LABELS = {
  cash: ['💶', (v) => `${v > 0 ? '+' : '-'}${eur(v)}`],
  savings: ['🐷', (v) => `${v > 0 ? '+' : '-'}${eur(v)} privat`],
  hype: ['📣', (v) => `Hype ${v > 0 ? '+' : ''}${v}`],
  knowledge: ['📚', (v) => `Wissen ${v > 0 ? '+' : ''}${v}`],
  customersAdd: ['🤝', (v) => `${v > 0 ? '+' : ''}${v} Kunden`],
  customersPct: ['🤝', (v) => `Kunden ${v > 0 ? '+' : ''}${Math.round(v * 100)} %`],
  funnelAdd: ['🔎', (v) => `Interessenten +${v}`],
  happiness: ['😊', (v) => `Zufriedenheit ${v > 0 ? '+' : ''}${v}`],
  energy: ['⚡', (v) => `Energie ${v > 0 ? '+' : ''}${v}`],
  health: ['❤️', (v) => `Gesundheit ${v > 0 ? '+' : ''}${v}`],
  trust: ['👪', (v) => `Vertrauen ${v > 0 ? '+' : ''}${v}`],
  rivalCustomersPct: ['⚔️', (v) => `Rivale ${v > 0 ? '+' : ''}${Math.round(v * 100)} %`],
  fame: ['🏆', (v) => `Ruhm +${v}`],
  gradesDelta: ['🎒', (v) => `Noten ${v > 0 ? 'schlechter' : 'besser'}`],
  grantPerk: ['🃏', () => 'Dauerhafter Perk'],
  empMorale: ['😊', (v) => `Team-Moral ${v > 0 ? '+' : ''}${v}`],
  empSkill: ['⭐', (v) => `Skill +${v}`],
  empPromote: ['🚀', () => 'Beförderung (+300 €/M.)'],
  empQuit: ['👋', () => 'Person kündigt']
};

export function describeFx(fx = {}) {
  return Object.entries(fx)
    .filter(([k, v]) => FX_LABELS[k] && v)
    .map(([k, v]) => {
      const [icon, fmt] = FX_LABELS[k];
      const good = k === 'empQuit' ? false : (k === 'grantPerk' || k === 'empPromote') ? true : (k === 'rivalCustomersPct' || k === 'gradesDelta' ? v < 0 : v > 0);
      return { icon, text: fmt(v), good };
    });
}
