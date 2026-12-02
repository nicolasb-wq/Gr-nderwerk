// GründerPhone v8 — Komplettes Smartphone-, Freunde-, Social-Media-, Online-Hustle-,
// GearShop-, NeoDepot- & MarktWetter-Modul (für alle Spielmodi & den Ultimativen Lebensweg ab 14!)

import { clamp } from './prng.js';

export const PHONE_TIERS = [
  {
    tier: 1,
    id: 'starter-phone',
    name: 'BasisPhone SE',
    emoji: '📱',
    price: 0,
    minAge: 14,
    freeActionsMax: 3,
    socialReachMult: 1.0,
    onlineEarnMult: 1.0,
    desc: 'Solides Einsteiger-Handy mit leichter Schramme im Panzerglas — für Chats, erste Posts & Kleinanzeigen!'
  },
  {
    tier: 2,
    id: 'creator-phone',
    name: 'CreatorPhone 16 Pro',
    emoji: '📸',
    price: 690,
    minAge: 15,
    freeActionsMax: 4,
    socialReachMult: 1.38,
    onlineEarnMult: 1.18,
    desc: '4K-Kamerasystem & 120Hz-Display: +38 % Social-Media-Reichweite, +18 % Online-Verdienst & 4 Gratis-Aktionen/Mon.!'
  },
  {
    tier: 3,
    id: 'titan-fold',
    name: 'TitanFold KI Ultra',
    emoji: '💎',
    price: 1590,
    minAge: 18,
    freeActionsMax: 5,
    socialReachMult: 1.75,
    onlineEarnMult: 1.35,
    desc: 'Faltbares Flaggschiff mit KI-Co-Pilot: +75 % Reichweite, 5 Gratis-Aktionen/Mon. & Profi-Marktanalysen!'
  }
];

export const GEAR_SHOP_ITEMS = [
  {
    id: 'ringlight-mic',
    name: 'Studio-Ringlicht & Podcast-Mikro',
    emoji: '🎙️',
    price: 160,
    roomBadge: '🎙️ Studio-Licht',
    socialBonus: 0.3,
    onlineBonus: 0.05,
    happiness: 4,
    desc: 'Sichtbar im Zimmer! +30 % mehr Follower pro ClipStrom-Post & klarer Sound.'
  },
  {
    id: 'coding-rig',
    name: 'Dual-Monitor Coding- & Schnitt-PC',
    emoji: '🖥️',
    price: 820,
    roomBadge: '🖥️ Dual-Setup',
    socialBonus: 0.1,
    onlineBonus: 0.38,
    happiness: 7,
    desc: 'Sichtbar auf deinem Schreibtisch! +38 % höherer Verdienst bei Freelance-Aufträgen & digitalen Produkten.'
  },
  {
    id: 'maker-3d-printer',
    name: 'Präzisions-3D-Drucker & Lötlabor',
    emoji: '🖨️',
    price: 540,
    roomBadge: '🖨️ 3D-Drucker',
    socialBonus: 0.1,
    onlineBonus: 0.28,
    flipBonus: 0.35,
    happiness: 6,
    desc: 'Sichtbar im Zimmer! +35 % Gewinn beim Flohmarkt-Flipping (Reparaturen!) & +28 % Online-Shop-Ertrag.'
  },
  {
    id: 'ergonomic-chair-bike',
    name: 'Ergonomie-Stuhl & Home-Fitness-Set',
    emoji: '🏋️',
    price: 390,
    roomBadge: '🏋️ Fitness-Ecke',
    socialBonus: 0,
    onlineBonus: 0.08,
    healthMonthly: 2,
    happiness: 6,
    desc: 'Schont Rücken & Nerven: Regeneriert jeden Monat automatisch +2 Gesundheit & +3 Energie!'
  }
];

export const FRIEND_CONTACTS = [
  {
    id: 'tariq',
    name: 'Tariq Al-Mansoor',
    nickname: 'Tariq (Coding & KI)',
    emoji: '💻',
    portrait: './assets/char_friend_tech.jpg',
    specialty: 'tech',
    roleIfHired: 'dev',
    equityAskPct: 14,
    discountedSalary: 2200,
    networkPerk: 'Schickt dir lukrative IT-Freelance-Gigs & senkt Tech-Entwicklungskosten als Co-Founder!',
    bio: 'Baut seit der 7. Klasse eigene Server und KI-Modelle im Keller.'
  },
  {
    id: 'zoey',
    name: 'Zoey Lindner',
    nickname: 'Zoey (Creator & Design)',
    emoji: '🎬',
    portrait: './assets/char_friend_media.jpg',
    specialty: 'creative',
    roleIfHired: 'marketer',
    equityAskPct: 12,
    discountedSalary: 2000,
    networkPerk: 'Pusht deine ClipStrom-Videos durch Cross-Promo (+40 % Follower-Boost) & liebt Markenaufbau!',
    bio: 'Kennt jeden Trend drei Wochen bevor er viral geht — immer mit Ansteckmikro unterwegs.'
  },
  {
    id: 'lukas',
    name: 'Lukas Bergmann',
    nickname: 'Lukas (Bau & Handwerk)',
    emoji: '🛠️',
    portrait: './assets/char_friend_craft.jpg',
    specialty: 'craft',
    roleIfHired: 'support',
    equityAskPct: 12,
    discountedSalary: 2100,
    networkPerk: 'Gibt dir Tipps für sanierungsbedürftige Off-Market-Häuser & hilft bei Umbauten (-10 % Sanierung)!',
    bio: 'Vom Werkunterricht direkt auf die Baustelle — sieht sofort, ob ein Dachstuhl gesund ist.'
  },
  {
    id: 'elena',
    name: 'Elena Conti',
    nickname: 'Elena (Finanzen & Immo)',
    emoji: '📊',
    portrait: './assets/char_friend_finance.jpg',
    specialty: 'business',
    roleIfHired: 'sales',
    equityAskPct: 14,
    discountedSalary: 2300,
    networkPerk: 'Teilt Börsen-/ETF-Analysen, vermittelt Bankkontakte & verhandelt knallharte B2B-Deals!',
    bio: 'Rechnet Renditen im Kopf schneller aus als jede Tabellenkalkulation.'
  }
];

export const SOCIAL_POST_FORMATS = [
  {
    id: 'daily-clip',
    name: '📱 Kurz-Clip aus dem Alltag / Kiez',
    apCost: 0,
    freeSlotCost: 1,
    energyCost: 4,
    baseFollowers: 45,
    viralChance: 0.16,
    desc: 'Schnell gefilmt (0 AP, 1 Handy-Aktion): Solides organisches Wachstum.'
  },
  {
    id: 'deep-tutorial',
    name: '🎓 Fach-Tutorial / Lern- & Bau-Einblick',
    apCost: 0,
    freeSlotCost: 1,
    energyCost: 7,
    baseFollowers: 75,
    viralChance: 0.22,
    trustGain: 4,
    desc: 'Zeigt echte Kompetenz (0 AP, 1 Handy-Aktion): Zieht treue Follower & seriöse Sponsoren an!'
  },
  {
    id: 'mega-stream',
    name: '🔴 Großer Live-Stream / 24h-Projekt-Challenge',
    apCost: 1,
    freeSlotCost: 0,
    energyCost: 14,
    baseFollowers: 240,
    viralChance: 0.38,
    cashTips: 45,
    desc: 'Voller Einsatz (1 AP): Hohe Viral-Chance, Live-Spenden & massiver Community-Schub!'
  }
];

export const FLIPPING_DEALS = [
  { id: 'retro-console', title: 'Defekte Retro-Spielkonsole im Karton', emoji: '🕹️', buyCost: 35, baseSell: 95, skillType: 'tech' },
  { id: 'vintage-bike', title: 'Verrostetes Marken-Rennrad aus Kellerfund', emoji: '🚲', buyCost: 55, baseSell: 145, skillType: 'craft' },
  { id: 'camera-lens', title: 'Analoge Spiegelreflex-Kamera vom Flohmarkt', emoji: '📷', buyCost: 45, baseSell: 125, skillType: 'creative' },
  { id: 'sneaker-pair', title: 'Limitierte Sneaker (reinigungsbedürftig)', emoji: '👟', buyCost: 40, baseSell: 115, skillType: 'business' },
  { id: 'cracked-tablet', title: 'Tablet mit gesprungenem Displayglas', emoji: '📱', buyCost: 65, baseSell: 175, skillType: 'tech' },
  { id: 'designer-chair', title: '60er-Jahre Holzstuhl zum Abschleifen', emoji: '🪑', buyCost: 30, baseSell: 105, skillType: 'craft' }
];

export const FREELANCE_GIGS = [
  {
    id: 'thumbnail-pack',
    title: '5 YouTube-Thumbnails & Banner gestalten',
    emoji: '🎨',
    apCost: 0,
    freeSlotCost: 1,
    energyCost: 8,
    basePay: 85,
    interest: 'creative',
    minAge: 14
  },
  {
    id: 'text-translate',
    title: 'Website-Texte & Produktbeschreibungen lektorieren',
    emoji: '✍️',
    apCost: 0,
    freeSlotCost: 1,
    energyCost: 7,
    basePay: 75,
    interest: 'law_science',
    minAge: 14
  },
  {
    id: 'discord-script',
    title: 'Kleines Automatisierungs-Skript / Bot programmieren',
    emoji: '🤖',
    apCost: 0,
    freeSlotCost: 1,
    energyCost: 9,
    basePay: 125,
    interest: 'tech',
    minAge: 14
  },
  {
    id: 'full-landingpage',
    title: 'Komplette Kunden-Website & Shop-Auftrag (Großprojekt)',
    emoji: '💻',
    apCost: 1,
    freeSlotCost: 0,
    energyCost: 15,
    basePay: 420,
    interest: 'tech',
    minAge: 15
  }
];

export const DIGITAL_PRODUCTS = [
  {
    id: 'study-notes',
    name: 'Geprüfte Prüfungs-Lernzettel & Karteikarten-Paket',
    emoji: '📑',
    buildCost: 40,
    apCost: 1,
    baseMonthlyPassive: 38,
    interest: 'law_science'
  },
  {
    id: 'ui-template-kit',
    name: 'Design-Vorlagen, Video-LUTs & Sound-Pack',
    emoji: '🎨',
    buildCost: 90,
    apCost: 1,
    baseMonthlyPassive: 75,
    interest: 'creative'
  },
  {
    id: 'micro-saas-plugin',
    name: 'Nützliches Browser-Plugin / Notion- & KI-Vorlage',
    emoji: '🧩',
    buildCost: 160,
    apCost: 1,
    baseMonthlyPassive: 135,
    interest: 'tech'
  }
];

export const MARKET_WEATHER_PHASES = [
  {
    id: 'balanced',
    name: '☀️ Stabiles Wachstum',
    short: 'Stabil',
    etfMonthlyMean: 0.0065,
    stockMonthlyMean: 0.008,
    coinMonthlyMean: 0.012,
    interestDelta: 0,
    onlineDemandMult: 1.0,
    desc: 'Gesunde Konjunktur: Solide ETF-Renditen (~8 % p.a.), faire Bauzinsen und stabile Online-Nachfrage.'
  },
  {
    id: 'tech-boom',
    name: '🚀 Digital- & KI-Euphorie',
    short: 'Tech-Boom',
    etfMonthlyMean: 0.011,
    stockMonthlyMean: 0.022,
    coinMonthlyMean: 0.045,
    interestDelta: 0.002,
    onlineDemandMult: 1.25,
    desc: 'Starker Rückenwind für Tech-Aktien, Online-Aufträge (+25 %) und digitale Startups!'
  },
  {
    id: 'rate-hike',
    name: '🏦 Zinswende & Inflation',
    short: 'Zins-Hoch',
    etfMonthlyMean: -0.002,
    stockMonthlyMean: -0.008,
    coinMonthlyMean: -0.035,
    interestDelta: 0.015,
    tagesgeldAnnual: 0.038,
    onlineDemandMult: 0.92,
    desc: 'Tagesgeld bringt 3,8 % Zinsen! Aktien schwächeln leicht — super Kaufkurse für deinen ETF-Sparplan!'
  },
  {
    id: 'green-spring',
    name: '🌿 Grüner Förder-Frühling & Niedrigzins',
    short: 'Förder-Boom',
    etfMonthlyMean: 0.0085,
    stockMonthlyMean: 0.012,
    coinMonthlyMean: 0.015,
    interestDelta: -0.008,
    onlineDemandMult: 1.1,
    desc: 'Günstige Finanzierungen, starke Nachfrage nach Energie/Handwerk und freundliche Börsen.'
  }
];

export function getPhoneTierObj(tier = 1) {
  return PHONE_TIERS.find((t) => t.tier === tier) || PHONE_TIERS[0];
}

export function getMarketWeatherObj(weatherId = 'balanced') {
  return MARKET_WEATHER_PHASES.find((w) => w.id === weatherId) || MARKET_WEATHER_PHASES[0];
}

export function createInitialSmartphoneState(isLifecycle = false, startMonth = 1) {
  const startTier = isLifecycle ? 1 : 2;
  const tierObj = getPhoneTierObj(startTier);
  return {
    isOpen: false,
    activeApp: 'home', // 'home' | 'chat' | 'social' | 'hustle' | 'shop' | 'depot' | 'map'
    selectedContactId: isLifecycle ? 'parents' : 'tariq',
    tier: startTier,
    freeActionsLeft: tierObj.freeActionsMax,
    nightMode: false,
    unreadCount: 2,

    gearOwned: [], // IDs from GEAR_SHOP_ITEMS

    friends: FRIEND_CONTACTS.map((f, idx) => ({
      id: f.id,
      affinity: isLifecycle ? 54 + (idx === 0 ? 8 : 0) : 64,
      coFounderJoined: false,
      lastContactMonth: 0,
      unread: idx === 0 ? 1 : 0,
      messages: [
        {
          from: 'them',
          month: startMonth,
          text: isLifecycle
            ? `Hey! Wollen wir nach der Schule zusammen was starten oder für die nächste Prüfung lernen? 🙌`
            : `Hey! Viel Erfolg beim Aufbau — meld dich jederzeit, wenn wir gemeinsam Projekte anschieben wollen! 🚀`
        }
      ]
    })),

    parentChat: {
      unread: isLifecycle ? 1 : 0,
      messages: [
        {
          from: 'them',
          month: startMonth,
          text: isLifecycle
            ? 'Hallo Schatz! Denk an deine Hausaufgaben — und sag Bescheid, falls du einen Nebenjob in der Nachbarschaft anfängst! ❤️'
            : 'Hallo! Schön zu sehen, wie du deinen eigenen Weg gehst. Komm gern mal wieder sonntags zum Essen vorbei! ❤️'
        }
      ]
    },

    pendingChatPrompt: null,
    // z.B. Scam-Check, Einladung von Freunden oder Sponsoren-Anfrage!

    social: {
      handle: '@gruender_puls',
      followers: isLifecycle ? 48 : 420,
      credibility: 75, // 0..100 (sinkt bei Dubios-Sponsoring!)
      totalPosts: 0,
      monthlyAffiliateIncome: 0,
      pendingSponsor: null,
      // { brand, payout, shady, desc }
      lastViralMonth: -10
    },

    hustle: {
      availableFlips: ['retro-console', 'vintage-bike', 'sneaker-pair'],
      digitalProducts: [], // { id, level, monthlyIncome }
      totalOnlineEarned: 0
    },

    depot: {
      unlocked: !isLifecycle, // unter 18 braucht man Junior-Depot-Freigabe der Eltern!
      tagesgeld: 0,
      etfValue: 0,
      etfInvested: 0,
      etfMonthlySavingsPlan: 0, // monatlicher Sparplan in EUR
      stocksValue: 0,
      coinsValue: 0,
      lastMonthReturnEur: 0
    },

    marketWeather: {
      currentId: 'balanced',
      monthsLeft: 14
    },

    memories: [
      {
        month: startMonth,
        emoji: isLifecycle ? '🌱' : '🏛️',
        caption: isLifecycle ? 'Mit 14 im Jugendzimmer — der Beginn einer großen Reise!' : 'Tag 1 des eigenen Unternehmens!'
      }
    ]
  };
}

export function addPhoneMemory(state, emoji, caption) {
  if (!state.smartphone) return;
  const exists = state.smartphone.memories.some((m) => m.caption === caption);
  if (exists) return;
  state.smartphone.memories.unshift({
    month: state.month,
    age: state.lifecycle?.enabled ? `${Math.floor(state.lifecycle.ageMonths / 12)} J.` : `M.${state.month}`,
    emoji,
    caption
  });
  if (state.smartphone.memories.length > 36) state.smartphone.memories.length = 36;
}

export function computeGearMultipliers(phone) {
  let socialBonus = 0;
  let onlineBonus = 0;
  let flipBonus = 0;
  let healthMonthly = 0;
  for (const gid of phone?.gearOwned || []) {
    const item = GEAR_SHOP_ITEMS.find((g) => g.id === gid);
    if (item) {
      socialBonus += item.socialBonus || 0;
      onlineBonus += item.onlineBonus || 0;
      flipBonus += item.flipBonus || 0;
      healthMonthly += item.healthMonthly || 0;
    }
  }
  const tierObj = getPhoneTierObj(phone?.tier || 1);
  return {
    socialMult: +(tierObj.socialReachMult * (1 + socialBonus)).toFixed(2),
    onlineMult: +(tierObj.onlineEarnMult * (1 + onlineBonus)).toFixed(2),
    flipMult: +(1 + flipBonus).toFixed(2),
    healthMonthly,
    freeActionsMax: tierObj.freeActionsMax
  };
}

export function computePhonePassiveIncome(phone) {
  if (!phone) return { affiliate: 0, digitalShop: 0, depotInterest: 0, total: 0 };
  const followers = phone.social?.followers || 0;
  const credFactor = clamp((phone.social?.credibility || 75) / 80, 0.3, 1.3);
  const affiliate = followers >= 500 ? Math.round((followers / 500) * 14 * credFactor) : 0;
  const gear = computeGearMultipliers(phone);
  const digitalShop = Math.round(
    (phone.hustle?.digitalProducts || []).reduce((s, p) => s + (p.monthlyIncome || 0), 0) * gear.onlineMult
  );
  return {
    affiliate,
    digitalShop,
    total: affiliate + digitalShop
  };
}

export function computeDepotTotal(phone) {
  if (!phone?.depot) return 0;
  const d = phone.depot;
  return Math.round((d.tagesgeld || 0) + (d.etfValue || 0) + (d.stocksValue || 0) + (d.coinsValue || 0));
}
