// Plastische 3D-Shaded Charakter-Illustrationen fuer Gruender-Typen, Abteilungsleitungen & individuelle Mitarbeitende
import { hashString } from './prng.js';

const GENERATED_PORTRAITS = {
  'nacht-architekt': './assets/char_hacker.jpg',
  'buehnen-magnet': './assets/char_queen.jpg',
  'serien-profi': './assets/char_serial_pro.jpg',
  'bilanz-stratege': './assets/char_tax_strategist.jpg',
  'wandel-pionierin': './assets/char_eco_pioneer.jpg',
  'nova-ai-chief': './assets/char_nova_ai.jpg',
  'friend-tariq': './assets/char_friend_tech.jpg',
  'friend-zoey': './assets/char_friend_media.jpg',
  'friend-lukas': './assets/char_friend_craft.jpg',
  'friend-elena': './assets/char_friend_finance.jpg'
};

const PRESETS = {
  'serien-profi': { skin: '#f1c39d', hair: '#4a3525', hairStyle: 'short', shirt: '#e0f2fe', outer: '#d97706', glasses: false, beard: true, badge: '🧭' },
  'ideen-wirbel': { skin: '#f5ccb0', hair: '#be185d', hairStyle: 'wavy', shirt: '#fef08a', outer: '#db2777', glasses: true, beard: false, badge: '🎨' },
  'bilanz-stratege': { skin: '#f3cfb6', hair: '#1e293b', hairStyle: 'parted', shirt: '#e0e7ff', outer: '#3730a3', glasses: true, beard: false, badge: '📐' },
  'wandel-pionierin': { skin: '#d5956b', hair: '#1c1917', hairStyle: 'curly', shirt: '#dcfce7', outer: '#059669', glasses: false, beard: false, badge: '🌿' },
  'reichweiten-profi': { skin: '#eab389', hair: '#78350f', hairStyle: 'quiff', shirt: '#ffffff', outer: '#ea580c', glasses: false, beard: false, badge: '🎥' },
  'struktur-profi': { skin: '#f1c4a3', hair: '#451a03', hairStyle: 'bob', shirt: '#f8fafc', outer: '#0f172a', glasses: false, beard: false, badge: '📋' },
  'erfahrungs-anker': { skin: '#f4d3bc', hair: '#cbd5e1', hairStyle: 'bob', shirt: '#f3e8ff', outer: '#6d28d9', glasses: true, beard: false, badge: '🏛️' },

  // Abteilungs-Charaktere
  stratege: { skin: '#f3cab0', hair: '#312e81', hairStyle: 'bob', shirt: '#dbeafe', outer: '#1d4ed8', glasses: true, beard: false, badge: '📊' },
  expansion: { skin: '#d19066', hair: '#171717', hairStyle: 'short', shirt: '#d1fae5', outer: '#047857', glasses: false, beard: true, badge: '🌐' },
  medien: { skin: '#f5cfb6', hair: '#9f1239', hairStyle: 'wavy', shirt: '#ffe4e6', outer: '#be123c', glasses: false, beard: false, badge: '🎬' },
  technik: { skin: '#eec09b', hair: '#4a2e1b', hairStyle: 'quiff', shirt: '#1e293b', outer: '#0284c7', glasses: true, beard: false, badge: '⚙️' },
  reichweite: { skin: '#e6ae86', hair: '#701a75', hairStyle: 'curly', shirt: '#fae8ff', outer: '#a21caf', glasses: false, beard: false, badge: '📡' },
  kultur: { skin: '#ebb790', hair: '#57361a', hairStyle: 'short', shirt: '#fef3c7', outer: '#b45309', glasses: false, beard: true, badge: '🤝' },
  roesterei: { skin: '#d89a6e', hair: '#292524', hairStyle: 'quiff', shirt: '#ffedd5', outer: '#7c2d12', glasses: false, beard: true, badge: '☕' },
  gemeinwohl: { skin: '#f2c8ad', hair: '#92400e', hairStyle: 'wavy', shirt: '#dcfce7', outer: '#15803d', glasses: false, beard: false, badge: '🌻' },
  kanzlei: { skin: '#f2cab1', hair: '#94a3b8', hairStyle: 'parted', shirt: '#ffffff', outer: '#1e293b', glasses: true, beard: true, badge: '🏛️' }
};

const SKIN_TONES = ['#f6d2b8', '#ecc09c', '#dfa579', '#c68659', '#9f633d'];
const HAIR_COLORS = ['#1e1b18', '#4a2f1d', '#7c4722', '#b45309', '#be185d', '#312e81', '#64748b'];
const OUTER_COLORS = ['#4f46e5', '#0284c7', '#059669', '#d97706', '#db2777', '#7c3aed', '#0f766e'];
const HAIR_STYLES = ['short', 'bob', 'wavy', 'curly', 'quiff', 'parted'];

function buildHairPath(style, color) {
  switch (style) {
    case 'bob':
      return `<path d="M30 56 C30 22, 90 22, 90 56 L88 72 C84 62, 82 50, 80 44 C70 36, 50 36, 40 44 C38 50, 36 62, 32 72 Z" fill="${color}" />`;
    case 'wavy':
      return `<path d="M28 62 C26 20, 94 20, 92 62 C90 76, 84 82, 80 74 C82 54, 78 40, 60 38 C42 40, 38 54, 40 74 C36 82, 30 76, 28 62 Z" fill="${color}" />`;
    case 'curly':
      return `
        <circle cx="38" cy="38" r="13" fill="${color}" />
        <circle cx="60" cy="31" r="15" fill="${color}" />
        <circle cx="82" cy="38" r="13" fill="${color}" />
        <circle cx="33" cy="52" r="11" fill="${color}" />
        <circle cx="87" cy="52" r="11" fill="${color}" />`;
    case 'quiff':
      return `<path d="M34 48 C34 20, 76 14, 86 38 C86 44, 84 48, 82 48 C74 35, 46 35, 34 48 Z" fill="${color}" />`;
    default:
      return `<path d="M34 48 C36 23, 84 23, 86 48 C76 36, 46 36, 34 48 Z" fill="${color}" />`;
  }
}

export function renderCharacterAvatar(key, emojiFallback = '🚀', bg = '#dcd7fe') {
  if (GENERATED_PORTRAITS[key]) {
    return `<img src="${GENERATED_PORTRAITS[key]}" alt="" class="clay-avatar-img" loading="lazy" />`;
  }

  let p = PRESETS[key];
  if (!p) {
    const h = hashString(String(key || 'emp'));
    p = {
      skin: SKIN_TONES[h % SKIN_TONES.length],
      hair: HAIR_COLORS[(h >>> 3) % HAIR_COLORS.length],
      hairStyle: HAIR_STYLES[(h >>> 6) % HAIR_STYLES.length],
      shirt: '#ffffff',
      outer: OUTER_COLORS[(h >>> 9) % OUTER_COLORS.length],
      glasses: (h & 3) === 0,
      beard: (h & 7) === 1,
      badge: emojiFallback
    };
  }

  const uid = `av-${hashString(`${key}-${bg}`).toString(36)}`;

  return `
    <svg viewBox="0 0 120 120" class="clay-avatar-svg" aria-hidden="true">
      <defs>
        <radialGradient id="${uid}-bg" cx="32%" cy="22%" r="80%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85" />
          <stop offset="100%" stop-color="${bg}" />
        </radialGradient>
        <radialGradient id="${uid}-skin" cx="36%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.38" />
          <stop offset="42%" stop-color="${p.skin}" />
          <stop offset="100%" stop-color="#a86d49" />
        </radialGradient>
        <linearGradient id="${uid}-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.outer}" />
          <stop offset="100%" stop-color="#1e1b4b" />
        </linearGradient>
        <filter id="${uid}-sh" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1e1b4b" flood-opacity="0.18" />
        </filter>
      </defs>

      <rect width="120" height="120" rx="22" fill="url(#${uid}-bg)" />
      <circle cx="26" cy="24" r="18" fill="#ffffff" opacity="0.26" />

      <g filter="url(#${uid}-sh)">
        <!-- Oberkoerper -->
        <path d="M20 122 C22 85, 98 85, 100 122 Z" fill="url(#${uid}-jacket)" />
        <path d="M45 90 L60 115 L75 90 Z" fill="${p.shirt}" />
        <!-- Hals -->
        <rect x="51" y="71" width="18" height="19" rx="8" fill="url(#${uid}-skin)" />
        <!-- Ohren -->
        <circle cx="34" cy="56" r="6.2" fill="url(#${uid}-skin)" />
        <circle cx="86" cy="56" r="6.2" fill="url(#${uid}-skin)" />
        <!-- Kopf -->
        <rect x="35" y="27" width="50" height="53" rx="25" fill="url(#${uid}-skin)" />
        <!-- Wangen-Glanz -->
        <ellipse cx="44" cy="61" rx="5" ry="2.8" fill="#fb7185" opacity="0.24" />
        <ellipse cx="76" cy="61" rx="5" ry="2.8" fill="#fb7185" opacity="0.24" />
        <!-- Haare -->
        ${buildHairPath(p.hairStyle, p.hair)}
        <!-- Augenbrauen -->
        <path d="M43 46 Q49 43 54 46" fill="none" stroke="${p.hair}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M66 46 Q71 43 77 46" fill="none" stroke="${p.hair}" stroke-width="2.2" stroke-linecap="round" />
        <!-- Augen -->
        <circle cx="49" cy="53" r="3.6" fill="#1e1b4b" />
        <circle cx="71" cy="53" r="3.6" fill="#1e1b4b" />
        <circle cx="47.8" cy="51.7" r="1.2" fill="#ffffff" />
        <circle cx="69.8" cy="51.7" r="1.2" fill="#ffffff" />
        <!-- Nase (3D Clay) -->
        <ellipse cx="60" cy="58" rx="3.2" ry="2.4" fill="#bd7b52" opacity="0.45" />
        ${
          p.glasses
            ? `<rect x="40" y="47" width="17" height="12" rx="5" fill="rgba(255,255,255,0.18)" stroke="#334155" stroke-width="2.2"/>
               <rect x="63" y="47" width="17" height="12" rx="5" fill="rgba(255,255,255,0.18)" stroke="#334155" stroke-width="2.2"/>
               <line x1="57" y1="53" x2="63" y2="53" stroke="#334155" stroke-width="2.2"/>`
            : ''
        }
        ${
          p.beard
            ? `<path d="M41 64 C44 79, 76 79, 79 64 C70 69, 50 69, 41 64 Z" fill="${p.hair}" opacity="0.88"/>`
            : ''
        }
        <!-- Mund -->
        <path d="M52 65 Q60 72 68 65" fill="none" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round" />
      </g>

      <circle cx="96" cy="96" r="15" fill="#ffffff" opacity="0.94" />
      <text x="96" y="101.5" text-anchor="middle" font-size="15.5">${p.badge}</text>
    </svg>
  `;
}
