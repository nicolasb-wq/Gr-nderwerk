// v22.0: Einsteiger-/Fokus-Modus, Klartext ohne Finanzchinesisch, Roter Faden (10 Kapitel),
// Optionales interaktives Tutorial, Nora-Steuer-Autopilot & ⚔️ Rivalen (Attack & Defend) + Gilden-Allianz

export const FINANCE_GLOSSARY = [
  {
    term: 'Cashflow',
    plain: 'Monats-Plus / Minus',
    desc: 'So viel Geld bleibt am Monatsende nach allen Ausgaben wirklich auf deinem Firmenkonto übrig (oder geht weg).'
  },
  {
    term: 'Umsatz',
    plain: 'Einnahmen',
    desc: 'Alles Geld, das deine Kunden im Monat bei dir bezahlen — bevor Miete, Gehälter und Steuern abgezogen werden.'
  },
  {
    term: 'Fixkosten',
    plain: 'Feste Monats-Ausgaben',
    desc: 'Kosten, die jeden Monat anfallen (z. B. Miete, Gehälter, Software) — egal ob viele oder wenige Kunden kaufen.'
  },
  {
    term: 'Bewertung / Valuation',
    plain: 'Firmenwert',
    desc: 'Geschätzter Verkaufswert deiner gesamten Firma. Je mehr Kunden, Gewinn und Ruf du hast, desto höher steigt er.'
  },
  {
    term: 'Liquidität',
    plain: 'Verfügbares Geld',
    desc: 'Dein echtes Geld auf dem Konto, das du sofort ausgeben kannst. Fällt es tief ins Minus, droht die Pleite.'
  },
  {
    term: 'UG / GmbH',
    plain: 'Geschützte Firmen-Art',
    desc: 'Trennt Firma und Privatvermögen: Geht die Firma pleite, verlierst du nicht automatisch dein privates Erspartes.'
  },
  {
    term: 'Holding',
    plain: 'Dach-Firma für Profis',
    desc: 'Eine übergeordnete Mutterfirma, mit der große Unternehmer beim Firmenverkauf massiv Steuern sparen können.'
  },
  {
    term: 'IAB (Investitionsabzugsbetrag)',
    plain: 'Steuer-Voraus-Rabatt',
    desc: 'Ein legaler Steuer-Trick: Du sparst heute schon Steuern für große Geräte oder Anlagen, die du erst später kaufst.'
  },
  {
    term: 'AfA (Abschreibung)',
    plain: 'Abnutzungs-Steuerrabatt',
    desc: 'Teure Anschaffungen (Laptops, Autos, Maschinen) drücken jedes Jahr deine Steuerlast, weil sie sich abnutzen.'
  },
  {
    term: 'Gewerbesteuer',
    plain: 'Stadt-Steuer auf Gewinn',
    desc: 'Eine Steuer, die deine Stadt oder Gemeinde auf deinen Firmengewinn erhebt — je nach Ort unterschiedlich hoch.'
  },
  {
    term: 'Wegzugssteuer',
    plain: 'Auswanderungs-Steuer',
    desc: 'Wenn du mit einer sehr wertvollen GmbH ins Ausland ziehst, will das deutsche Finanzamt vorher noch eine Gebühr.'
  },
  {
    term: 'Ruf / Strahlkraft',
    plain: 'Bekanntheit & Vertrauen',
    desc: 'Je bekannter und beliebter deine Firma ist, desto leichter kommen neue Kunden und starke Mitarbeiter zu dir.'
  }
];

export const TUTORIAL_STEPS = [
  {
    title: '1/5 · Willkommen im Fokus-Modus 🌱',
    icon: '👩‍💼',
    text: 'Hi, ich bin Nora! Damit dich nichts erschlägt, startest du im übersichtlichen Einsteiger-Modus ohne Finanzchinesisch. Oben kannst du jederzeit auf „⚡ Profi“ umschalten, wenn du alle Experten-Menüs sehen willst.'
  },
  {
    title: '2/5 · Dein Konto & Monats-Plus 💶',
    icon: '📊',
    text: 'Ganz oben siehst du dein verfügbares Geld und dein Monats-Plus (oder Minus). Wenn dir jemals ein Begriff unklar ist, klicke einfach oben auf „📖 Klartext“ — dort erkläre ich jedes Wort in einem Satz.'
  },
  {
    title: '3/5 · Aktionen & Monat beenden ⚡',
    icon: '⏭️',
    text: 'Jeden Monat hast du Aktionspunkte (AP) für Werbung, Einstellungen oder Upgrades. Sind sie verbraucht, klicke auf „Monat beenden“ — dann zahlen deine Kunden und deine Firma wächst!'
  },
  {
    title: '4/5 · Dein Roter Faden (10 Kapitel) 🧭',
    icon: '🎁',
    text: 'Die bunte Leiste oben ist dein Roter Faden: Sie zeigt dir immer genau 1 klares nächstes Ziel mit Sprung-Button. Schließt du ein Kapitel ab, kassierst du sofort Bonus-Geld und Ruf!'
  },
  {
    title: '5/5 · Rivalen (Attack & Defend) & Gilde ⚔️',
    icon: '🏰',
    text: 'Unter „⚔️ Rivalen & Allianz“ kannst du Konkurrenten Kunden abjagen, Schutzschilde gegen Angriffe bauen und einer Wirtschafts-Gilde für starke Dauer-Boni beitreten. Viel Spaß beim Gründen!'
  }
];

export const STORY_CHAPTERS = [
  {
    id: 'ch1-first-month',
    chapter: 1,
    title: 'Der erste Monat',
    icon: '🚀',
    noraTip: 'Schau dich kurz um, starte eine erste Aktion und klicke dann auf „Monat beenden“.',
    jump: { view: 'tower' },
    reward: { cash: 2500, rep: 4 },
    check: (g) => (g.month || 1) >= 2,
    progress: (g) => `Monat ${g.month || 1} / 2`
  },
  {
    id: 'ch2-customers',
    chapter: 2,
    title: 'Die ersten 15 Kunden',
    icon: '📣',
    noraTip: 'Kunden bringen dein Geld rein! Mache Werbung oder nutze das Marketing-Büro in deiner Zentrale.',
    jump: { view: 'hype' },
    reward: { cash: 4000, rep: 5 },
    check: (g) => (g.customers || 0) >= 15,
    progress: (g) => `${Math.round(g.customers || 0)} / 15 Kunden`
  },
  {
    id: 'ch3-first-hire',
    chapter: 3,
    title: 'Verstärkung fürs Team',
    icon: '👥',
    noraTip: 'Allein schaffst du nicht alles. Stelle deinen ersten Mitarbeiter im Team-Bereich ein!',
    jump: { view: 'people' },
    reward: { cash: 5500, rep: 6 },
    check: (g) => (g.employees?.length || 0) >= 1,
    progress: (g) => `${g.employees?.length || 0} / 1 Mitarbeiter`
  },
  {
    id: 'ch4-profit',
    chapter: 4,
    title: 'Im grünen Bereich',
    icon: '📈',
    noraTip: 'Erreiche ein positives Monats-Plus — mehr Einnahmen als feste Ausgaben.',
    jump: { view: 'costs' },
    reward: { cash: 8000, rep: 8 },
    check: (_g, m) => (m?.netCashflow || 0) > 0,
    progress: (_g, m) => `${Math.round(m?.netCashflow || 0) >= 0 ? '+' : ''}${Math.round(m?.netCashflow || 0)} € / Monat`
  },
  {
    id: 'ch5-rival-action',
    chapter: 5,
    title: 'Erstes Rivalen-Duell',
    icon: '⚔️',
    noraTip: 'Öffne „⚔️ Rivalen & Allianz“: Greife einen Rivalen an oder baue deinen ersten Schutzschild!',
    jump: { modal: 'rivals' },
    reward: { cash: 10000, rep: 10 },
    check: (g) => {
      const r = g.v22?.rivals;
      return Boolean(r && ((r.wins || 0) + (r.attacksDone || 0) + (r.defensesBuilt || 0) >= 1));
    },
    progress: (g) => `${(g.v22?.rivals?.attacksDone || 0) + (g.v22?.rivals?.defensesBuilt || 0)} / 1 Aktion`
  },
  {
    id: 'ch6-guild',
    chapter: 6,
    title: 'Verbündete finden (Gilde)',
    icon: '🏰',
    noraTip: 'Gemeinsam seid ihr stärker: Tritt unter „⚔️ Rivalen & Allianz“ einer Wirtschafts-Gilde bei.',
    jump: { modal: 'rivals' },
    reward: { cash: 14000, rep: 10 },
    check: (g) => Boolean(g.v22?.guild?.id),
    progress: (g) => (g.v22?.guild?.id ? '1 / 1 Beigetreten' : '0 / 1 Gilde')
  },
  {
    id: 'ch7-team4',
    chapter: 7,
    title: 'Ein echtes Team',
    icon: '🌟',
    noraTip: 'Baue deine Mannschaft auf mindestens 4 Mitarbeiter aus, damit deine Kunden happy bleiben.',
    jump: { view: 'people' },
    reward: { cash: 25000, rep: 12 },
    check: (g) => (g.employees?.length || 0) >= 4,
    progress: (g) => `${g.employees?.length || 0} / 4 Mitarbeiter`
  },
  {
    id: 'ch8-cash100k',
    chapter: 8,
    title: '100.000 € Sicherheits-Polster',
    icon: '💰',
    noraTip: 'Spare 100.000 € auf deinem Firmenkonto an — damit bist du gegen jede Krise gewappnet.',
    jump: { view: 'tower' },
    reward: { cash: 35000, rep: 15 },
    check: (g) => (g.cash || 0) >= 100000,
    progress: (g) => `${Math.min(100, Math.round(((g.cash || 0) / 100000) * 100))}%`
  },
  {
    id: 'ch9-million',
    chapter: 9,
    title: 'Millionen-Firma',
    icon: '🏆',
    noraTip: 'Erreiche 1.000.000 € Firmenwert oder 75 Ruf — jetzt spielt deine Firma in der oberen Liga!',
    jump: { view: 'penthouse' },
    reward: { cash: 75000, rep: 18 },
    check: (g, m) => (m?.valuation || 0) >= 1000000 || (g.reputation || 0) >= 75,
    progress: (g, m) => `${Math.min(100, Math.round(Math.max((m?.valuation || 0) / 1000000, (g.reputation || 0) / 75) * 100))}%`
  },
  {
    id: 'ch10-empire',
    chapter: 10,
    title: 'Wirtschafts-Legende',
    icon: '👑',
    noraTip: 'Kröne deinen Aufstieg mit 5.000.000 € Firmenwert — danach warten Profi-Modus, Weltkarte & Dynastie!',
    jump: { view: 'penthouse' },
    reward: { cash: 250000, rep: 25 },
    check: (_g, m) => (m?.valuation || 0) >= 5000000,
    progress: (_g, m) => `${Math.min(100, Math.round(((m?.valuation || 0) / 5000000) * 100))}%`
  }
];

export const RIVAL_ATTACKS = [
  {
    id: 'poach-customers',
    icon: '🎯',
    name: 'Kunden abwerben',
    cost: 2500,
    ap: 1,
    baseChance: 0.72,
    desc: 'Starte ein unwiderstehliches Wechsel-Angebot und schnappe dem Rivalen Kunden weg.'
  },
  {
    id: 'price-raid',
    icon: '⚡',
    name: 'Preis-Offensive',
    cost: 4000,
    ap: 1,
    baseChance: 0.64,
    desc: 'Unterbiete den Rivalen gezielt: Hohe Cash-Beute & starker Schaden an seiner Markt-Stärke.'
  },
  {
    id: 'viral-strike',
    icon: '📣',
    name: 'Viral-Kampagne',
    cost: 3000,
    ap: 1,
    baseChance: 0.78,
    desc: 'Stiehl dem Rivalen das Rampenlicht: +Ruf für dich und neue begeisterte Fans.'
  }
];

export const RIVAL_DEFENSES = [
  {
    id: 'loyalty-shield',
    icon: '🛡️',
    name: 'Kundenbindungs-Schild',
    cost: 3000,
    months: 4,
    strength: 40,
    desc: 'Stammkunden-Bonus: Wehrt 40 % stärker gegen Rivalen-Angriffe ab (4 Monate).'
  },
  {
    id: 'legal-wall',
    icon: '⚖️',
    name: 'Marken- & Rechtsschutz',
    cost: 5500,
    months: 6,
    strength: 65,
    desc: 'Anwalts-Abwehr gegen unfaire Konkurrenz: +65 % Schutzschild (6 Monate).'
  },
  {
    id: 'pr-bunker',
    icon: '🏰',
    name: 'PR-Schutzwall',
    cost: 9000,
    months: 6,
    strength: 90,
    desc: 'Fast undurchdringlicher Ruf-Schild (+90 % Abwehr für 6 Monate & sofort +5 Ruf).'
  }
];

export const GUILD_CATALOG = [
  {
    id: 'hanse-bund',
    icon: '⚓',
    name: 'Hanse-Bund',
    tagline: 'Starke Handels-Allianz für stabile Einnahmen',
    perkLabel: '+8 % Monats-Einnahmen & +15 % Abwehr (steigt mit Gilden-Level)',
    incomeBonus: 0.08,
    costReduction: 0,
    attackBonus: 0.05,
    defenseBonus: 15
  },
  {
    id: 'innovations-pakt',
    icon: '🚀',
    name: 'Innovations-Pakt',
    tagline: 'Offensiv-Gilde für schnelle Eroberer',
    perkLabel: '+18 % Angriffs-Erfolg & +5 % Einnahmen (steigt mit Gilden-Level)',
    incomeBonus: 0.05,
    costReduction: 0,
    attackBonus: 0.18,
    defenseBonus: 5
  },
  {
    id: 'mittelstands-gilde',
    icon: '🏰',
    name: 'Mittelstands-Gilde',
    tagline: 'Festung gegen Krisen & Rivalen',
    perkLabel: '+25 % Schutzschild & -8 % feste Ausgaben (steigt mit Gilden-Level)',
    incomeBonus: 0.03,
    costReduction: 0.08,
    attackBonus: 0.06,
    defenseBonus: 25
  }
];

function createDefaultRivals() {
  return [
    { id: 'rival-local', name: 'Kiez-Konkurrenz GmbH', icon: '🏪', power: 25, maxPower: 100, marketShare: 14, tier: 'Leicht' },
    { id: 'rival-region', name: 'RegioPro AG', icon: '🏢', power: 55, maxPower: 100, marketShare: 26, tier: 'Mittel' },
    { id: 'rival-giant', name: 'Apex Markt-Gigant', icon: '🦁', power: 85, maxPower: 100, marketShare: 42, tier: 'Stark' }
  ];
}

export function ensureV22State(g) {
  if (!g) return null;
  if (!g.v22) {
    g.v22 = {
      uiMode: 'beginner',
      plainLanguage: true,
      noraTaxAutopilot: true,
      tutorial: {
        active: false,
        completed: false,
        dismissed: false,
        step: 0
      },
      story: {
        claimedChapters: [],
        collapsed: false
      },
      rivals: {
        list: createDefaultRivals(),
        defenseShield: 0,
        defenseMonths: 0,
        defenseName: '',
        wins: 0,
        losses: 0,
        attacksDone: 0,
        defensesBuilt: 0,
        lastActionMonth: 0,
        log: []
      },
      guild: {
        id: null,
        level: 1,
        xp: 0,
        contributions: 0
      }
    };
  }
  if (!g.v22.tutorial) g.v22.tutorial = { active: false, completed: false, dismissed: false, step: 0 };
  if (!g.v22.story) g.v22.story = { claimedChapters: [], collapsed: false };
  if (!Array.isArray(g.v22.story.claimedChapters)) g.v22.story.claimedChapters = [];
  if (!g.v22.rivals) {
    g.v22.rivals = {
      list: createDefaultRivals(),
      defenseShield: 0,
      defenseMonths: 0,
      defenseName: '',
      wins: 0,
      losses: 0,
      attacksDone: 0,
      defensesBuilt: 0,
      lastActionMonth: 0,
      log: []
    };
  }
  if (!Array.isArray(g.v22.rivals.list) || g.v22.rivals.list.length === 0) {
    g.v22.rivals.list = createDefaultRivals();
  }
  if (!Array.isArray(g.v22.rivals.log)) g.v22.rivals.log = [];
  if (!g.v22.guild) g.v22.guild = { id: null, level: 1, xp: 0, contributions: 0 };
  return g.v22;
}

export function isPlainMode(g) {
  return Boolean(ensureV22State(g)?.plainLanguage);
}

export function isBeginnerMode(g) {
  return ensureV22State(g)?.uiMode !== 'pro';
}

export function labelPlain(g, proText, plainText) {
  return isPlainMode(g) ? plainText : proText;
}

export function getGuildBonuses(g) {
  const v = ensureV22State(g);
  const def = GUILD_CATALOG.find((x) => x.id === v?.guild?.id);
  if (!def) return { def: null, level: 0, incomeBonus: 0, costReduction: 0, attackBonus: 0, defenseBonus: 0 };
  const lvl = Math.max(1, Math.min(10, v.guild.level || 1));
  const mult = 1 + (lvl - 1) * 0.12;
  return {
    def,
    level: lvl,
    incomeBonus: def.incomeBonus * mult,
    costReduction: def.costReduction * mult,
    attackBonus: def.attackBonus * mult,
    defenseBonus: Math.round(def.defenseBonus * mult)
  };
}

export function getCurrentStoryChapter(g, m) {
  const v = ensureV22State(g);
  const claimed = v.story.claimedChapters;
  const next = STORY_CHAPTERS.find((ch) => !claimed.includes(ch.id));
  if (!next) {
    return { doneAll: true, chapter: null, ready: false, completedCount: STORY_CHAPTERS.length, total: STORY_CHAPTERS.length };
  }
  const ready = Boolean(next.check(g, m));
  return {
    doneAll: false,
    chapter: next,
    ready,
    progressText: next.progress(g, m),
    completedCount: claimed.length,
    total: STORY_CHAPTERS.length
  };
}

export function claimStoryChapter(g, m, chapterId) {
  const v = ensureV22State(g);
  const ch = STORY_CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return { ok: false, message: 'Kapitel nicht gefunden.' };
  if (v.story.claimedChapters.includes(ch.id)) return { ok: false, message: 'Belohnung bereits abgeholt!' };
  if (!ch.check(g, m)) return { ok: false, message: `Ziel noch nicht erreicht (${ch.progress(g, m)}).` };
  v.story.claimedChapters.push(ch.id);
  g.cash = Math.round((g.cash || 0) + ch.reward.cash);
  g.reputation = Math.min(100, Math.round((g.reputation || 0) + ch.reward.rep));
  return {
    ok: true,
    chapter: ch,
    message: `🎉 Kapitel ${ch.chapter} „${ch.title}“ abgeschlossen! +${ch.reward.cash.toLocaleString('de-DE')} € & +${ch.reward.rep} Ruf!`
  };
}

export function runRivalAttack(g, rivalId, attackId) {
  const v = ensureV22State(g);
  const rival = v.rivals.list.find((r) => r.id === rivalId);
  const atk = RIVAL_ATTACKS.find((a) => a.id === attackId);
  if (!rival || !atk) return { ok: false, message: 'Rivale oder Aktion nicht gefunden.' };
  if ((g.actionsLeft || 0) < atk.ap) return { ok: false, message: `Nicht genug Aktionspunkte (${atk.ap} AP nötig).` };
  if ((g.cash || 0) < atk.cost) return { ok: false, message: `Zu wenig Geld (${atk.cost.toLocaleString('de-DE')} € nötig).` };

  g.actionsLeft = Math.max(0, (g.actionsLeft || 0) - atk.ap);
  g.cash = Math.round((g.cash || 0) - atk.cost);
  v.rivals.attacksDone = (v.rivals.attacksDone || 0) + 1;
  v.rivals.lastActionMonth = g.month || 1;

  const gb = getGuildBonuses(g);
  const myStrength = 25 + (g.employees?.length || 0) * 6 + (g.reputation || 0) * 0.45 + (g.hype || 0) * 0.3;
  const diff = (myStrength - rival.power) / 140;
  const chance = Math.max(0.2, Math.min(0.94, atk.baseChance + diff + gb.attackBonus));
  const roll = Math.random();
  const won = roll <= chance;

  let msg = '';
  if (won) {
    v.rivals.wins = (v.rivals.wins || 0) + 1;
    const custGain = atk.id === 'poach-customers' ? 14 : atk.id === 'viral-strike' ? 9 : 6;
    const cashGain = atk.id === 'price-raid' ? Math.round(atk.cost * 2.2 + rival.power * 75) : Math.round(atk.cost * 1.35 + rival.power * 35);
    const repGain = atk.id === 'viral-strike' ? 5 : 2;
    const dmg = atk.id === 'price-raid' ? 16 : 10;

    g.customers = Math.round((g.customers || 0) + custGain);
    g.cash = Math.round((g.cash || 0) + cashGain);
    g.reputation = Math.min(100, Math.round((g.reputation || 0) + repGain));
    rival.power = Math.max(10, rival.power - dmg);
    rival.marketShare = Math.max(3, rival.marketShare - 2);
    msg = `🏆 Sieg gegen ${rival.name}! +${custGain} Kunden, +${cashGain.toLocaleString('de-DE')} € Beute, +${repGain} Ruf (Rivale geschwächt).`;
  } else {
    v.rivals.losses = (v.rivals.losses || 0) + 1;
    msg = `🛡️ ${rival.name} hat deine ${atk.name} abgewehrt! Tipp: Stärke dein Team, tritt einer Gilde bei oder wähle erst einen leichteren Rivalen.`;
  }
  v.rivals.log.unshift({ month: g.month || 1, won, text: msg });
  v.rivals.log = v.rivals.log.slice(0, 12);
  return { ok: true, won, chance: Math.round(chance * 100), message: msg };
}

export function activateRivalDefense(g, defenseId) {
  const v = ensureV22State(g);
  const def = RIVAL_DEFENSES.find((d) => d.id === defenseId);
  if (!def) return { ok: false, message: 'Verteidigung nicht gefunden.' };
  if ((g.cash || 0) < def.cost) return { ok: false, message: `Zu wenig Geld (${def.cost.toLocaleString('de-DE')} € nötig).` };

  g.cash = Math.round((g.cash || 0) - def.cost);
  v.rivals.defenseShield = def.strength;
  v.rivals.defenseMonths = def.months;
  v.rivals.defenseName = def.name;
  v.rivals.defensesBuilt = (v.rivals.defensesBuilt || 0) + 1;
  if (def.id === 'pr-bunker') {
    g.reputation = Math.min(100, Math.round((g.reputation || 0) + 5));
  }
  const msg = `${def.icon} ${def.name} aktiviert! (+${def.strength}% Schutzschild für ${def.months} Monate)`;
  v.rivals.log.unshift({ month: g.month || 1, won: true, text: msg });
  v.rivals.log = v.rivals.log.slice(0, 12);
  return { ok: true, message: msg };
}

export function joinGuild(g, guildId) {
  const v = ensureV22State(g);
  const def = GUILD_CATALOG.find((x) => x.id === guildId);
  if (!def) return { ok: false, message: 'Gilde nicht gefunden.' };
  v.guild.id = def.id;
  if (!v.guild.level) v.guild.level = 1;
  return { ok: true, message: `🏰 Willkommen in der Gilde „${def.name}“! Deine Dauer-Boni sind ab sofort aktiv.` };
}

export function contributeGuildProject(g) {
  const v = ensureV22State(g);
  if (!v.guild.id) return { ok: false, message: 'Tritt zuerst einer Gilde bei!' };
  const cost = 3500 + (v.guild.level || 1) * 2000;
  if ((g.cash || 0) < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für das Gilden-Projekt.` };

  g.cash = Math.round((g.cash || 0) - cost);
  v.guild.contributions = (v.guild.contributions || 0) + 1;
  v.guild.xp = (v.guild.xp || 0) + 50;
  g.reputation = Math.min(100, Math.round((g.reputation || 0) + 2));

  let leveledUp = false;
  const needed = (v.guild.level || 1) * 100;
  if (v.guild.xp >= needed && v.guild.level < 10) {
    v.guild.xp -= needed;
    v.guild.level += 1;
    leveledUp = true;
  }
  return {
    ok: true,
    leveledUp,
    message: leveledUp
      ? `🎉 Gilden-Level ${v.guild.level} erreicht! Alle deine Gilden-Boni wurden verstärkt (+2 Ruf)!`
      : `🏰 Gilden-Projekt gefördert (+50 Gilden-XP, +2 Ruf)!`
  };
}

export function processV22Monthly(g, m) {
  const v = ensureV22State(g);
  if (!v) return;

  // 1) Gilden-Boni anwenden (monatlicher Bonus-Cashflow)
  const gb = getGuildBonuses(g);
  if (gb.def && m) {
    const rev = Math.max(0, m.revenue || m.totalRevenue || 0);
    const fixed = Math.max(0, m.fixedCosts || 0);
    const bonusCash = Math.round(rev * gb.incomeBonus + fixed * gb.costReduction);
    if (bonusCash > 0) {
      g.cash = Math.round((g.cash || 0) + bonusCash);
    }
  }

  // 2) Nora-Steuer-Autopilot: kleine monatliche Steuer- & Rücklagen-Optimierung
  if (v.noraTaxAutopilot && m && (m.netCashflow || 0) > 0) {
    const saved = Math.min(2500, Math.round(m.netCashflow * 0.03));
    if (saved > 0) {
      g.cash = Math.round((g.cash || 0) + saved);
    }
  }

  // 3) Rivalen regenerieren leicht & starten gelegentlich Gegenangriffe (ab Monat 4)
  for (const r of v.rivals.list) {
    if (r.power < r.maxPower) r.power = Math.min(r.maxPower, r.power + 2);
  }
  if ((g.month || 1) >= 4 && Math.random() < 0.18) {
    const attacker = v.rivals.list[Math.floor(Math.random() * v.rivals.list.length)];
    const totalDefense = (v.rivals.defenseMonths > 0 ? v.rivals.defenseShield : 0) + gb.defenseBonus;
    const blockChance = Math.min(0.95, 0.25 + totalDefense / 115);
    if (Math.random() <= blockChance) {
      g.reputation = Math.min(100, Math.round((g.reputation || 0) + 2));
      const counterCash = 1200 + attacker.power * 20;
      g.cash = Math.round((g.cash || 0) + counterCash);
      v.rivals.log.unshift({
        month: g.month || 1,
        won: true,
        text: `🛡️ Angriff von ${attacker.name} abgewehrt! Gegen-Bonus: +${counterCash.toLocaleString('de-DE')} € & +2 Ruf.`
      });
    } else {
      const custLoss = Math.min(Math.round((g.customers || 0) * 0.08), 8);
      if (custLoss > 0) g.customers = Math.max(0, Math.round((g.customers || 0) - custLoss));
      v.rivals.log.unshift({
        month: g.month || 1,
        won: false,
        text: `⚠️ ${attacker.name} hat ${custLoss} Kunden abgeworben! Tipp: Aktiviere einen Schutzschild unter „⚔️ Rivalen“.`
      });
    }
    v.rivals.log = v.rivals.log.slice(0, 12);
  }

  if (v.rivals.defenseMonths > 0) {
    v.rivals.defenseMonths -= 1;
    if (v.rivals.defenseMonths === 0) {
      v.rivals.defenseShield = 0;
      v.rivals.defenseName = '';
    }
  }
}
