// Dynamische, mehrschichtige 3D-Clay-inspirierte Panorama-Illustrationen fuer Privatleben, Hauptberuf & Immobilien-Startup

export function renderPrivateLifeSceneSVG(life) {
  const homeId = life.homeId || 'wg';
  const carId = life.carId || 'bike';
  const hasPartner = life.relationshipStage >= 2;
  const kidsCount = life.children || 0;

  // Gebaeude-Darstellung skaliert dynamisch mit der Wohnstufe!
  let houseSvg = '';
  if (homeId === 'parents-home') {
    houseSvg = `
      <polygon points="278,100 400,40 522,100" fill="#d97706" stroke="#fff" stroke-width="3"/>
      <rect x="294" y="96" width="212" height="124" rx="14" fill="#fef3c7" stroke="#fff" stroke-width="3"/>
      <rect x="318" y="116" width="54" height="44" rx="8" fill="#bae6fd"/>
      <rect x="428" y="116" width="54" height="44" rx="8" fill="#fef08a"/>
      <rect x="380" y="156" width="42" height="64" rx="8" fill="#92400e"/>
      <text x="400" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#78350f">🏠 Warmes Elternhaus</text>
    `;
  } else if (homeId === 'student-dorm') {
    houseSvg = `
      <rect x="284" y="64" width="232" height="156" rx="14" fill="#e0f2fe" stroke="#fff" stroke-width="3"/>
      <rect x="304" y="84" width="42" height="36" rx="7" fill="#fef08a"/>
      <rect x="364" y="84" width="42" height="36" rx="7" fill="#bae6fd"/>
      <rect x="424" y="84" width="42" height="36" rx="7" fill="#fef08a"/>
      <rect x="304" y="132" width="42" height="36" rx="7" fill="#bae6fd"/>
      <rect x="424" y="132" width="42" height="36" rx="7" fill="#bae6fd"/>
      <rect x="368" y="162" width="60" height="58" rx="8" fill="#0284c7"/>
      <text x="400" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">🎓 Campus- &amp; Azubi-Wohnheim</text>
    `;
  } else if (homeId === 'wg') {
    houseSvg = `
      <rect x="290" y="72" width="220" height="148" rx="14" fill="#e2d9f3" stroke="#fff" stroke-width="3"/>
      <rect x="315" y="95" width="48" height="44" rx="8" fill="#fef3c7"/>
      <rect x="385" y="95" width="48" height="44" rx="8" fill="#cbd5e1"/>
      <rect x="448" y="95" width="40" height="44" rx="8" fill="#cbd5e1"/>
      <rect x="375" y="162" width="50" height="58" rx="8" fill="#7c3aed"/>
      <text x="400" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">gemütliches WG-Altbauhaus</text>
    `;
  } else if (homeId === 'city-apt') {
    houseSvg = `
      <rect x="275" y="56" width="250" height="164" rx="16" fill="#dbeafe" stroke="#fff" stroke-width="3"/>
      <rect x="295" y="78" width="90" height="52" rx="10" fill="#fef08a"/>
      <rect x="405" y="78" width="95" height="52" rx="10" fill="#bae6fd"/>
      <rect x="290" y="128" width="100" height="10" rx="5" fill="#64748b"/>
      <rect x="372" y="158" width="56" height="62" rx="10" fill="#2563eb"/>
    `;
  } else if (homeId === 'penthouse-rent') {
    houseSvg = `
      <rect x="260" y="42" width="280" height="178" rx="18" fill="#ede9fe" stroke="#fff" stroke-width="3"/>
      <rect x="280" y="58" width="240" height="64" rx="12" fill="#fde68a"/>
      <circle cx="310" cy="108" r="14" fill="#10b981"/>
      <circle cx="490" cy="108" r="14" fill="#10b981"/>
      <rect x="368" y="154" width="64" height="66" rx="10" fill="#4f46e5"/>
    `;
  } else if (homeId === 'townhouse-own') {
    houseSvg = `
      <polygon points="265,95 400,32 535,95" fill="#ea580c" stroke="#fff" stroke-width="3"/>
      <rect x="282" y="92" width="236" height="128" rx="14" fill="#fff7ed" stroke="#fff" stroke-width="3"/>
      <rect x="308" y="114" width="64" height="48" rx="9" fill="#fef08a"/>
      <rect x="428" y="114" width="64" height="48" rx="9" fill="#fef08a"/>
      <rect x="380" y="154" width="42" height="66" rx="8" fill="#059669"/>
      <rect x="350" y="52" width="95" height="24" rx="4" fill="#1e3a8a" transform="rotate(-24 395 64)"/>
    `;
  } else {
    // See-Villa
    houseSvg = `
      <rect x="220" y="76" width="360" height="144" rx="20" fill="#ffffff" stroke="#fde68a" stroke-width="3.5"/>
      <rect x="250" y="44" width="210" height="58" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
      <rect x="245" y="102" width="135" height="72" rx="12" fill="#bae6fd"/>
      <rect x="405" y="102" width="145" height="72" rx="12" fill="#fef08a"/>
      <ellipse cx="145" cy="212" rx="95" ry="22" fill="#38bdf8" opacity="0.65"/>
    `;
  }

  const carEmojiMap = {
    bike: '🚲',
    compact: '🚗',
    'company-ev': '⚡🚙',
    'family-suv': '🚐',
    'gt-sport': '🏎️'
  };
  const carIcon = carEmojiMap[carId] || '🚲';

  return `
    <svg viewBox="0 0 800 250" class="scene-banner-svg" role="img" aria-label="Dein Privatleben und Zuhause">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ddd6fe" />
          <stop offset="58%" stop-color="#fde2e4" />
          <stop offset="100%" stop-color="#dcfce7" />
        </linearGradient>
      </defs>
      <rect width="800" height="250" rx="22" fill="url(#skyGrad)" />
      <!-- Sanfte Sonne & Wolken -->
      <circle cx="690" cy="56" r="32" fill="#fde047" opacity="0.85" />
      <ellipse cx="130" cy="54" rx="48" ry="18" fill="#ffffff" opacity="0.75" />
      <ellipse cx="162" cy="48" rx="34" ry="16" fill="#ffffff" opacity="0.85" />
      <!-- Grüner Gartenboden -->
      <path d="M0 198 Q400 182 800 198 L800 250 L0 250 Z" fill="#86efac" />
      <rect x="0" y="216" width="800" height="34" fill="#bbf7d0" opacity="0.6" />
      <!-- Bäume -->
      <rect x="86" y="158" width="12" height="46" rx="5" fill="#78350f" />
      <circle cx="92" cy="144" r="32" fill="#22c55e" />
      <circle cx="76" cy="152" r="22" fill="#4ade80" />
      <rect x="694" y="158" width="12" height="46" rx="5" fill="#78350f" />
      <circle cx="700" cy="142" r="30" fill="#16a34a" />
      <!-- Dein aktuelles Wohnhaus -->
      ${houseSvg}
      <!-- Fahrzeug in der Einfahrt -->
      <g transform="translate(585, 198)">
        <rect x="-26" y="-26" width="84" height="36" rx="14" fill="rgba(255,255,255,0.9)" />
        <text x="16" y="-2" text-anchor="middle" font-size="22">${carIcon}</text>
      </g>
      <!-- Familie / Beziehung im Garten -->
      <g transform="translate(195, 198)">
        <rect x="-36" y="-28" width="${hasPartner ? 110 + kidsCount * 24 : 68}" height="36" rx="16" fill="rgba(255,255,255,0.92)" />
        <text x="${hasPartner ? 18 + kidsCount * 12 : -2}" y="-4" text-anchor="middle" font-size="20">
          🧑${hasPartner ? (life.relationshipStage >= 4 ? '💍❤️' : '❤️🧑') : ''}${'👶'.repeat(kidsCount)}
        </text>
      </g>
    </svg>
  `;
}

export function renderEmploymentSceneSVG(job) {
  return `
    <svg viewBox="0 0 800 230" class="scene-banner-svg" role="img" aria-label="Dein Angestelltenverhältnis">
      <defs>
        <linearGradient id="officeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0e7ff" />
          <stop offset="100%" stop-color="#f1f5f9" />
        </linearGradient>
      </defs>
      <rect width="800" height="230" rx="22" fill="url(#officeGrad)" />
      <!-- Panoramafenster -->
      <rect x="40" y="28" width="240" height="125" rx="14" fill="#bae6fd" stroke="#ffffff" stroke-width="4" />
      <rect x="65" y="72" width="38" height="81" rx="4" fill="#93c5fd" />
      <rect x="115" y="54" width="46" height="99" rx="4" fill="#60a5fa" />
      <rect x="175" y="84" width="42" height="69" rx="4" fill="#93c5fd" />
      <!-- Schreibtisch & Monitor -->
      <rect x="330" y="138" width="210" height="14" rx="6" fill="#b45309" />
      <rect x="355" y="152" width="12" height="56" fill="#64748b" />
      <rect x="503" y="152" width="12" height="56" fill="#64748b" />
      <rect x="395" y="80" width="84" height="52" rx="8" fill="#1e293b" stroke="#ffffff" stroke-width="3" />
      <rect x="430" y="132" width="14" height="8" fill="#475569" />
      <!-- Tür zur Vorgesetzten -->
      <rect x="615" y="42" width="125" height="166" rx="12" fill="#cbd5e1" stroke="#ffffff" stroke-width="3" />
      <rect x="632" y="62" width="91" height="44" rx="8" fill="#fef3c7" />
      <text x="677" y="89" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">VORGESETZTE</text>
      <circle cx="718" cy="132" r="5" fill="#f59e0b" />
      <!-- Status-Badge -->
      <rect x="315" y="26" width="245" height="34" rx="17" fill="#ffffff" />
      <text x="437" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#4338ca">
        💼 ${job.employed ? `${job.hoursPct}% Teilzeit/Vollzeit${job.NettoText ? ` · ${job.NettoText}` : ''}` : 'Vollzeit-Unternehmer:in (gekündigt)'}
      </text>
    </svg>
  `;
}

export function renderPropTechSceneSVG(projectsCount, unitsHeld) {
  return `
    <svg viewBox="0 0 800 220" class="scene-banner-svg" role="img" aria-label="Immobilien-Startup Projektentwicklung">
      <defs>
        <linearGradient id="propSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dbeafe" />
          <stop offset="100%" stop-color="#ecfdf5" />
        </linearGradient>
      </defs>
      <rect width="800" height="220" rx="22" fill="url(#propSky)" />
      <path d="M0 182 Q400 168 800 182 L800 220 L0 220 Z" fill="#86efac" />
      <!-- Baukran links -->
      <rect x="118" y="38" width="10" height="148" fill="#f59e0b" />
      <rect x="75" y="38" width="155" height="8" fill="#fbbf24" />
      <line x1="205" y1="46" x2="205" y2="96" stroke="#475569" stroke-width="2" />
      <rect x="182" y="96" width="46" height="26" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2" />
      <!-- Fertiges Holz-Hybrid-Quartier rechts -->
      <rect x="310" y="68" width="150" height="118" rx="12" fill="#fef3c7" stroke="#fff" stroke-width="3" />
      <rect x="328" y="86" width="38" height="32" rx="6" fill="#bae6fd" />
      <rect x="382" y="86" width="60" height="32" rx="6" fill="#bae6fd" />
      <rect x="328" y="130" width="38" height="32" rx="6" fill="#fde68a" />
      <rect x="382" y="130" width="60" height="32" rx="6" fill="#bbf7d0" />
      <rect x="495" y="52" width="185" height="134" rx="14" fill="#d1fae5" stroke="#fff" stroke-width="3" />
      <rect x="515" y="42" width="145" height="12" rx="4" fill="#1e3a8a" />
      <text x="588" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">
        🏗️ ${projectsCount} Bauprojekte · 🔑 ${unitsHeld} Mieteinheiten
      </text>
    </svg>
  `;
}

export function renderRealEstatePortfolioSceneSVG(buildings = [], devProjects = [], pf = {}) {
  const shownBuildings = buildings.slice(0, 4);
  const activeDev = devProjects[0] || null;

  const energyColor = (cls) => {
    if (cls === 'A+' || cls === 'B') return '#059669';
    if (cls === 'C' || cls === 'D') return '#d97706';
    return '#dc2626';
  };

  return `
    <svg viewBox="0 0 840 232" class="scene-banner-svg" role="img" aria-label="Dein Immobilienbestand und Bauträger-Quartier">
      <defs>
        <linearGradient id="immoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c7d2fe" />
          <stop offset="55%" stop-color="#e0f2fe" />
          <stop offset="100%" stop-color="#ecfdf5" />
        </linearGradient>
      </defs>
      <rect width="840" height="232" rx="22" fill="url(#immoSky)" />
      <circle cx="760" cy="48" r="26" fill="#fde047" opacity="0.9" />
      <path d="M0 190 Q420 176 840 190 L840 232 L0 232 Z" fill="#86efac" />
      <rect x="0" y="206" width="840" height="26" fill="#64748b" opacity="0.22" />

      <!-- KPI-Banner oben links -->
      <rect x="20" y="16" width="490" height="34" rx="17" fill="rgba(255,255,255,0.92)" />
      <text x="36" y="38" font-size="12.5" font-weight="800" fill="#1e1b4b">
        🏘️ ${pf.buildingCount || 0} ${(pf.buildingCount || 0) === 1 ? 'Haus' : 'Häuser'} (${pf.totalUnits || 0} WE) · Kaltmiete +${(pf.monthlyColdRent || 0).toLocaleString('de-DE')} €/M. · DSCR ${pf.dscr || '—'}x
      </text>

      ${
        shownBuildings.length === 0
          ? `
        <g transform="translate(80, 74)">
          <rect x="0" y="20" width="320" height="96" rx="16" fill="rgba(255,255,255,0.86)" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="2" />
          <text x="160" y="62" text-anchor="middle" font-size="13.5" font-weight="800" fill="#334155">🔍 Noch kein Bestandshaus im Portfolio</text>
          <text x="160" y="84" text-anchor="middle" font-size="11.5" fill="#64748b">Prüfe ein Exposé per Gutachten, verhandle &amp; kaufe notariell an!</text>
        </g>`
          : shownBuildings
              .map((b, i) => {
                const x = 36 + i * 136;
                const h = Math.min(118, 78 + b.units * 2);
                const y = 192 - h;
                return `
              <g transform="translate(${x}, ${y})">
                <!-- Dach (inkl. Dachgeschoss-Gaube falls ausgebaut & PV falls saniert) -->
                <polygon points="-6,6 58,-22 122,6" fill="${b.renovatedGeg ? '#1e3a8a' : '#b45309'}" stroke="#fff" stroke-width="2" />
                ${b.atticBuilt ? `<rect x="38" y="-12" width="40" height="16" rx="4" fill="#fef08a" stroke="#fff" stroke-width="1.5" />` : ''}
                <rect x="0" y="6" width="116" height="${h}" rx="10" fill="${b.renovatedGeg ? '#ecfdf5' : '#fffbeb'}" stroke="#ffffff" stroke-width="3" />
                <!-- Fensterreihen -->
                <rect x="14" y="20" width="24" height="20" rx="4" fill="#bae6fd" />
                <rect x="46" y="20" width="24" height="20" rx="4" fill="#fef08a" />
                <rect x="78" y="20" width="24" height="20" rx="4" fill="#bae6fd" />
                <rect x="14" y="48" width="24" height="20" rx="4" fill="#fef08a" />
                <rect x="46" y="48" width="24" height="20" rx="4" fill="#bae6fd" />
                <rect x="78" y="48" width="24" height="20" rx="4" fill="#fef08a" />
                <!-- Energieklassen-Badge -->
                <rect x="8" y="-26" width="34" height="19" rx="6" fill="${energyColor(b.energyClass)}" />
                <text x="25" y="-13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">${b.energyClass}</text>
                <text x="58" y="${h + 20}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">${b.units} WE · ${b.rentPerSqm.toFixed(1)}€</text>
              </g>`;
              })
              .join('')
      }

      <!-- Rechts: 5-Phasen-Bauträger-Baufeld -->
      <g transform="translate(590, 56)">
        <rect x="0" y="0" width="226" height="136" rx="16" fill="rgba(255,255,255,0.9)" stroke="#ffffff" stroke-width="3" />
        <!-- Kran -->
        <rect x="26" y="16" width="8" height="104" fill="#f59e0b" />
        <rect x="12" y="16" width="98" height="7" fill="#fbbf24" />
        <line x1="92" y1="23" x2="92" y2="58" stroke="#475569" stroke-width="2" />
        <rect x="76" y="58" width="32" height="18" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5" />
        ${
          activeDev
            ? `
          <text x="118" y="38" font-size="11.5" font-weight="900" fill="#4338ca">🏗️ Phase ${activeDev.phase}/5</text>
          <text x="118" y="56" font-size="10.5" font-weight="700" fill="#1e293b">${activeDev.units} Neubau-WE</text>
          <text x="118" y="74" font-size="10" fill="#059669" font-weight="800">Vorvertrieb: ${activeDev.presalePct}%</text>
          <rect x="118" y="84" width="92" height="8" rx="4" fill="#e2e8f0" />
          <rect x="118" y="84" width="${Math.round((activeDev.phase / 5) * 92)}" height="8" rx="4" fill="#4f46e5" />
          <text x="118" y="112" font-size="9.5" fill="#64748b">${activeDev.phase === 5 ? '✅ Bereit zum Exit!' : 'Bauträger aktiv'}</text>
        `
            : `
          <text x="118" y="56" font-size="11.5" font-weight="800" fill="#334155">🏗️ Bauträger-Feld</text>
          <text x="118" y="76" font-size="10" fill="#64748b">Sichere ein Grundstück</text>
          <text x="118" y="92" font-size="10" fill="#64748b">für §34 / Quartiersbau</text>
        `
        }
      </g>
    </svg>
  `;
}

export function renderLifecycleHubSceneSVG(lc, life, founderName = 'Alex', ageLabel = '14 Jahre') {
  const phase = lc.phase || 'youth';
  const skyTop =
    phase === 'retirement' ? '#fde68a' : phase === 'mature' ? '#c7d2fe' : phase === 'career' ? '#bae6fd' : phase === 'education' ? '#ddd6fe' : '#e0f2fe';
  const skyBot =
    phase === 'retirement' ? '#fed7aa' : phase === 'youth' ? '#dcfce7' : '#f5f3ff';

  const centerBuilding =
    phase === 'youth'
      ? `
        <!-- Schule links & Elternhaus rechts -->
        <g transform="translate(80, 62)">
          <rect x="0" y="24" width="210" height="114" rx="14" fill="#fef9c3" stroke="#ffffff" stroke-width="3" />
          <polygon points="-8,26 105,-14 218,26" fill="#dc2626" stroke="#fff" stroke-width="2.5" />
          <rect x="22" y="48" width="38" height="32" rx="6" fill="#bae6fd" />
          <rect x="86" y="48" width="38" height="32" rx="6" fill="#bae6fd" />
          <rect x="150" y="48" width="38" height="32" rx="6" fill="#bae6fd" />
          <rect x="86" y="92" width="38" height="46" rx="6" fill="#7c2d12" />
          <text x="105" y="16" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">🎒 SCHULE · KLASSE ${lc.school.gradeClass}</text>
        </g>
        <g transform="translate(360, 72)">
          <polygon points="-8,30 92,-16 192,30" fill="#d97706" stroke="#fff" stroke-width="2.5" />
          <rect x="6" y="28" width="172" height="100" rx="14" fill="#fffbeb" stroke="#fff" stroke-width="3" />
          <rect x="28" y="48" width="44" height="36" rx="7" fill="#fef08a" />
          <rect x="112" y="48" width="44" height="36" rx="7" fill="#bae6fd" />
          <rect x="74" y="76" width="36" height="52" rx="6" fill="#92400e" />
          <text x="92" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff"></text>
          <text x="92" y="-22" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">🏠 Elternhaus</text>
        </g>
        <g transform="translate(600, 88)">
          <rect x="0" y="0" width="210" height="108" rx="16" fill="rgba(255,255,255,0.9)" stroke="#ffffff" stroke-width="3" />
          <text x="16" y="30" font-size="12" font-weight="900" fill="#4338ca">${lc.youthStartup ? `${lc.youthStartup.emoji} Jugend-Startup` : '💡 Jugendzimmer-Schreibtisch'}</text>
          <text x="16" y="52" font-size="11" font-weight="700" fill="#1e293b">${lc.youthStartup ? lc.youthStartup.companyName : 'Noch in Planung'}</text>
          <text x="16" y="74" font-size="10.5" fill="#059669" font-weight="800">${lc.youthStartup ? `${lc.youthStartup.customers} Kunden · Stufe ${lc.youthStartup.level}` : 'Spare via Nebenjobs!'}</text>
          <text x="16" y="94" font-size="10" fill="#64748b">Eltern-Vertrauen: ${lc.parents.trust}%</text>
        </g>
      `
      : phase === 'education'
        ? `
          <g transform="translate(90, 56)">
            <rect x="0" y="20" width="290" height="122" rx="16" fill="#ede9fe" stroke="#fff" stroke-width="3" />
            <polygon points="-10,22 145,-14 300,22" fill="#4f46e5" stroke="#fff" stroke-width="2.5" />
            <rect x="30" y="46" width="54" height="44" rx="8" fill="#fef08a" />
            <rect x="118" y="46" width="54" height="44" rx="8" fill="#bae6fd" />
            <rect x="206" y="46" width="54" height="44" rx="8" fill="#fef08a" />
            <text x="145" y="13" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">🎓 CAMPUS &amp; AUSBILDUNGSZENTRUM</text>
          </g>
          <g transform="translate(460, 74)">
            <rect x="0" y="0" width="330" height="114" rx="16" fill="rgba(255,255,255,0.92)" stroke="#fff" stroke-width="3" />
            <text x="20" y="32" font-size="13" font-weight="900" fill="#4338ca">🚀 Aufbruch ins Erwachsenenleben</text>
            <text x="20" y="56" font-size="11.5" font-weight="700" fill="#1e293b">${lc.education.active ? `Laufend: ${lc.education.monthsDone}/${lc.education.monthsTotal} Monate` : 'Bereit für Ausbildung, Studium oder Firma!'}</text>
            <text x="20" y="78" font-size="11" fill="#059669" font-weight="800">Führerschein: ${lc.hasDriversLicense ? '✅ Vorhanden' : '⏳ Ab 17 möglich'}</text>
            <text x="20" y="98" font-size="10.5" fill="#64748b">Gesundheit ${lc.health}% · Energie ${lc.energy}%</text>
          </g>
        `
        : `
          <g transform="translate(70, 52)">
            <rect x="0" y="28" width="120" height="120" rx="12" fill="#c7d2fe" stroke="#fff" stroke-width="3" />
            <rect x="136" y="8" width="150" height="140" rx="14" fill="#6366f1" stroke="#fff" stroke-width="3" />
            <rect x="158" y="30" width="34" height="24" rx="5" fill="#fef08a" />
            <rect x="208" y="30" width="34" height="24" rx="5" fill="#bae6fd" />
            <rect x="158" y="66" width="34" height="24" rx="5" fill="#bae6fd" />
            <rect x="208" y="66" width="34" height="24" rx="5" fill="#fef08a" />
            <rect x="302" y="42" width="110" height="106" rx="12" fill="#a7f3d0" stroke="#fff" stroke-width="3" />
            <text x="211" y="132" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">${phase === 'retirement' ? '🌅 LEBENSWERK' : '🏛️ KARRIERE &amp; IMPERIUM'}</text>
          </g>
          <g transform="translate(460, 68)">
            <rect x="0" y="0" width="340" height="122" rx="16" fill="rgba(255,255,255,0.92)" stroke="#fff" stroke-width="3" />
            <text x="20" y="30" font-size="13" font-weight="900" fill="#1e1b4b">${phase === 'retirement' ? '🌅 Ruhestand &amp; Vermächtnis' : '🌍 Dein komplettes Leben'}</text>
            <text x="20" y="54" font-size="11.5" font-weight="700" fill="#334155">Familie: ${lc.childrenProfiles.length} Kind(er) · Glück ${life.happiness}%</text>
            <text x="20" y="76" font-size="11" fill="#059669" font-weight="800">${lc.retired ? `Rente: +${lc.pensionMonthly.toLocaleString('de-DE')} €/Mon.` : lc.hasBigCompany ? '🏛️ Großes Unternehmen aktiv' : '💼 Fokus auf Beruf &amp; Privatvermögen'}</text>
            <text x="20" y="98" font-size="10.5" fill="#64748b">Gesundheit ${lc.health}% · Energie ${lc.energy}% · Gen. ${lc.generation}</text>
          </g>
        `;

  return `
    <svg viewBox="0 0 840 226" class="scene-banner-svg" role="img" aria-label="Lebens-Zentrale">
      <defs>
        <linearGradient id="lifeHubSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}" />
          <stop offset="100%" stop-color="${skyBot}" />
        </linearGradient>
      </defs>
      <rect width="840" height="226" rx="22" fill="url(#lifeHubSky)" />
      <circle cx="775" cy="46" r="26" fill="#fde047" opacity="0.9" />
      <path d="M0 188 Q420 174 840 188 L840 226 L0 226 Z" fill="#86efac" />
      <rect x="20" y="14" width="440" height="32" rx="16" fill="rgba(255,255,255,0.92)" />
      <text x="36" y="34" font-size="12.5" font-weight="800" fill="#1e1b4b">
        🌱 ${founderName} · 🎂 ${ageLabel} · ❤️ Gesundheit ${lc.health}% · ⚡ Energie ${lc.energy}%
      </text>
      ${centerBuilding}
    </svg>
  `;
}
