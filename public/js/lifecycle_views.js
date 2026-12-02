// UI-Views fuer den schwebenden Monatsabschluss (alle Modi) und den
// Ultimativen Lebens- & Startup-Weg (14 -> 85+ Jahre):
// - Floating Control Dock (unten rechts auf jeder Seite)
// - Lebens-Zentrale (Phase 1..5, Gesundheit, Kinder, Ehrenamt, Ruhestand, Biografie)
// - Schule, Elternhaus, Nebenjobs & Jugend-Startup (Phase 1)
// - Vorlieben, 13 moderne Wunschberufe, Ausbildung/Studium, 2. Bildungsweg & Grossgruendung

import { STARTUP_IDEAS } from './data.js';
import {
  LIFECYCLE_DIFFICULTIES,
  SCHOOL_SUBJECTS,
  SCHOOL_CLUBS,
  YOUTH_SIDE_JOBS,
  YOUTH_STARTUPS,
  MODERN_CAREERS,
  CIVIC_ROLES,
  getDifficultyConfig,
  getDegreeObj,
  getAgeYears,
  formatAgeLabel,
  getSeasonLabel,
  computeGpa,
  getPhaseMeta,
  getTopInterests,
  checkCareerEligibility,
  computeYouthStartupMetrics
} from './youth_and_lifecycle.js';
import { renderLifecycleHubSceneSVG, renderClayDioramaBanner, getSeasonTheme } from './scenes.js';
import { formatEUR, formatCompactEUR } from './prng.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderFloatingControlDock(g, m) {
  const isLc = Boolean(g.lifecycle?.enabled);
  const ageYears = isLc ? getAgeYears(g.lifecycle.ageMonths) : 28;
  const hasFreeAp = g.actionsLeft > 0;
  const showNova = !isLc || g.lifecycle.hasBigCompany;

  return `
    <div class="floating-control-dock" role="region" aria-label="Monats-Steuerung">
      ${
        showNova
          ? `<button type="button" class="dock-nova-btn" data-action="open-nova" title="Assistentin Nova öffnen">
              ${g.assistant.directTaskUsedMonth !== g.month ? '<span class="nova-pulse"></span>' : ''}
              <span>🤖 Nova</span>
            </button>`
          : ''
      }
      <div class="dock-ap-pill" title="Verbleibende Aktionspunkte in diesem Monat">
        ⚡ <strong>${g.actionsLeft}/${m.maxAp}</strong> AP
      </div>
      <div class="dock-ff-group" title="Jahresweise vorspulen — stoppt automatisch bei wichtigen Events & Prüfungen!">
        ${isLc ? `<button type="button" class="dock-ff-btn" data-action="fast-forward" data-months="3">+3M</button>` : ''}
        <button type="button" class="dock-ff-btn" data-action="fast-forward" data-months="12">⏩ 1J</button>
        <button type="button" class="dock-ff-btn" data-action="fast-forward" data-months="24">2J</button>
        <button type="button" class="dock-ff-btn" data-action="fast-forward" data-months="60">5J</button>
        <button type="button" class="dock-ff-btn" data-action="fast-forward" data-months="120">10J</button>
      </div>
      <button type="button" class="dock-end-month-btn ${hasFreeAp ? 'has-ap' : 'ready'}" data-action="end-month" title="Aktuellen Monat abschließen (${hasFreeAp ? `noch ${g.actionsLeft} AP verfügbar` : 'alle AP genutzt'})">
        <span>🗓️ Monat abschließen</span>
        ${hasFreeAp ? `<span class="dock-ap-hint">${g.actionsLeft} AP frei</span>` : '<span class="dock-ready-dot">✓</span>'}
      </button>
    </div>
  `;
}

export function renderLifeHubView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const ageLabel = formatAgeLabel(lc.ageMonths);
  const phaseMeta = getPhaseMeta(lc.phase);
  const diff = getDifficultyConfig(lc.difficulty);
  const gpa = computeGpa(lc.school.grades);
  const deg = getDegreeObj(lc.school.highestDegree);
  const dream = MODERN_CAREERS.find((c) => c.id === lc.dreamCareerId) || MODERN_CAREERS[0];
  const dreamCheck = checkCareerEligibility(lc, dream);
  const ys = lc.youthStartup;
  const ym = computeYouthStartupMetrics(ys);
  const activeSideJob = YOUTH_SIDE_JOBS.find((j) => j.id === lc.sideJob.activeJobId);
  const topInterests = getTopInterests(lc.interests).slice(0, 3);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="rank-badge">${phaseMeta.emoji} ${esc(phaseMeta.badge)}</span>
              <span class="rank-badge" style="background:#eef2ff;color:var(--brand-indigo);">${esc(diff.short)} · Gen. ${lc.generation}</span>
              <span class="rank-badge" style="background:#ecfdf5;color:#047857;">${getSeasonLabel(g.month)} · 🎂 ${ageLabel}</span>
            </div>
            <h2 style="margin:6px 0 0;">🌱 Lebens-Zentrale von ${esc(g.founderName)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              lc.hasBigCompany
                ? `<button type="button" class="btn-cta" style="margin:0;padding:9px 16px;" data-action="open-view" data-view="tower">🏛️ Zum Firmen-Hauptquartier (${esc(g.companyName)})</button>`
                : ''
            }
            ${
              lc.school.inSchool
                ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="open-view" data-view="school">🎒 Schule, Jobs &amp; Jugend-Startup</button>`
                : `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="open-view" data-view="education">🎓 Berufe, Studium &amp; Gründung</button>`
            }
          </div>
        </div>

        ${renderLifecycleHubSceneSVG(lc, g.privateLife, g.founderName, ageLabel, g.smartphone, g.month)}

        <div class="immo-kpi-strip">
          <div class="immo-kpi-card">
            <span>PRIVAT-ERSPARTES</span>
            <strong style="color:var(--brand-indigo);">${formatEUR(g.privateLife.savings)}</strong>
            <small style="color:${m.priv.monthlySavingsDelta >= 0 ? '#059669' : '#e11d48'};font-weight:700;">
              ${m.priv.monthlySavingsDelta >= 0 ? '+' : ''}${formatEUR(m.priv.monthlySavingsDelta)}/Mon.
            </small>
          </div>
          <div class="immo-kpi-card">
            <span>GESUNDHEIT &amp; ENERGIE</span>
            <strong style="color:${lc.health < 45 ? '#e11d48' : '#059669'};">❤️ ${lc.health}% · ⚡ ${lc.energy}%</strong>
            <small style="color:var(--text-muted);">${lc.burnoutMonthsLeft > 0 ? '⚠️ Erschöpfungspause!' : `Glück ${g.privateLife.happiness}%`}</small>
          </div>
          <div class="immo-kpi-card">
            <span>${lc.school.inSchool ? 'SCHULE & SCHNITT' : 'ABSCHLUSS & BERUF'}</span>
            <strong>${lc.school.inSchool ? `Klasse ${lc.school.gradeClass} · Ø ${gpa.toFixed(2)}` : esc(deg.short)}</strong>
            <small style="color:var(--text-muted);">${lc.education.active ? `Ausb./Stud.: ${lc.education.monthsDone}/${lc.education.monthsTotal} M.` : g.job.employed ? esc(g.job.positionTitle) : `Ziel: ${dream.emoji} ${esc(dream.name)}`}</small>
          </div>
          <div class="immo-kpi-card">
            <span>${ageYears < 18 ? 'ELTERNHAUS & VERTRAUEN' : 'GESAMTVERMÖGEN'}</span>
            <strong>${ageYears < 18 ? `🤝 ${lc.parents.trust}% · +${lc.parents.allowance} €` : formatCompactEUR(m.totalFounderWealth)}</strong>
            <small style="color:var(--text-muted);">${ageYears < 18 ? (lc.parents.startupConsent ? '✅ Startup-OK' : '⏳ Startup-OK nötig') : `Gemeinwohl ${m.impactMultiplier}x`}</small>
          </div>
        </div>

        <div class="room-columns">
          <!-- Linke Spalte: Aktuelle Lebens-Schwerpunkte -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <h3>🧭 Deine nächsten Schritte (${esc(phaseMeta.label)})</h3>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${
                  lc.school.inSchool
                    ? `
                  <div class="life-action-banner">
                    <div>
                      <strong>🎒 Schule (${lc.school.gradeClass}. Klasse · Monat ${lc.school.monthInSchoolYear}/12)</strong>
                      <div style="font-size:0.78rem;color:var(--text-body);">
                        Aktueller Schnitt: <strong>${gpa.toFixed(2)}</strong> ${lc.school.blueLetterWarning ? '· ⚠️ Blauer Brief!' : ''} · ${activeSideJob ? `Nebenjob: ${activeSideJob.emoji} ${esc(activeSideJob.name)}` : 'Noch kein Nebenjob aktiv'}
                      </div>
                    </div>
                    <button type="button" class="btn-cta" style="margin:0;width:auto;padding:8px 14px;" data-action="open-view" data-view="school">Zur Schule →</button>
                  </div>`
                    : ''
                }

                <div class="life-action-banner">
                  <div>
                    <strong>🎯 Wunschberuf: ${dream.emoji} ${esc(dream.name)}</strong>
                    <div style="font-size:0.78rem;color:var(--text-body);">
                      ${dreamCheck.eligible ? '✅ Voraussetzungen erfüllt!' : `⏳ ${esc(dreamCheck.reasons[0])}`} · Top-Vorlieben: ${topInterests.map((i) => `${i.emoji} ${i.name}`).join(', ')}
                    </div>
                  </div>
                  <button type="button" class="btn-soft" data-action="open-view" data-view="education">Berufswelt →</button>
                </div>

                <div class="life-action-banner">
                  <div>
                    <strong>${ys && !ys.scaledToBig && !ys.soldFor ? `${ys.emoji} Jugend-Startup: ${esc(ys.companyName)}` : lc.hasBigCompany ? `🏛️ Unternehmen: ${esc(g.companyName)}` : '🚀 Startup & Unternehmertum'}</strong>
                    <div style="font-size:0.78rem;color:var(--text-body);">
                      ${
                        lc.hasBigCompany
                          ? `Kasse ${formatEUR(g.cash)} · Bewertung ${formatCompactEUR(m.valuation)} · Team ${g.employees.length}`
                          : ys && !ys.scaledToBig && !ys.soldFor
                            ? `Stufe ${ys.level} · ${ys.customers} Kunden · Gewinn ${ym.monthlyProfit >= 0 ? '+' : ''}${formatEUR(ym.monthlyProfit)}/Mon. · Wert ${formatEUR(ym.valuation)}`
                            : ageYears < 18
                              ? 'Spare über Nebenjobs 250–550 € an und hol dir das Eltern-OK für dein erstes Jugend-Startup!'
                              : 'Du bist volljährig! Gründe jetzt dein großes GründerWerk-Unternehmen (Tech, GreenTech oder Immobilien)!'
                      }
                    </div>
                  </div>
                  <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="open-view" data-view="${lc.hasBigCompany ? 'tower' : ageYears < 18 ? 'school' : 'education'}">
                    ${lc.hasBigCompany ? 'Zum HQ →' : 'Öffnen →'}
                  </button>
                </div>
              </div>
            </div>

            <!-- Gesundheit, Freizeit, Führerschein & Ehrenamt -->
            <div class="white-panel">
              <h3>❤️ Gesundheit, Mobilität &amp; Gesellschaft</h3>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="sport" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  🏃 Sport &amp; Fitness (-${ageYears < 18 ? 20 : 65} € · +10 Ges., +18 En.)
                </button>
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="vacation" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  🏖️ Urlaub / Auszeit (-${ageYears < 18 ? 150 : 1200} € · Burnout-Reset!)
                </button>
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="checkup" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  🩺 Vorsorge-Checkup (-180 € · +16 Gesundheit)
                </button>
                ${
                  !lc.hasDriversLicense && ageYears >= 17
                    ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="life-wellness" data-type="drivers-license" ${g.actionsLeft < 1 || g.privateLife.savings < 2400 ? 'disabled' : ''}>
                        🚗 Führerschein machen (-2.400 € · schaltet Autos frei!)
                      </button>`
                    : `<span class="rank-badge" style="align-self:center;">🚗 Führerschein: ${lc.hasDriversLicense ? '✅ Bestanden' : 'ab 17 Jahren'}</span>`
                }
              </div>

              ${
                ageYears >= 28
                  ? `
                <div style="border-top:1px solid var(--border-light);padding-top:10px;">
                  <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">🌍 Ehrenamt &amp; gesellschaftliche Rollen:</strong>
                  <div style="display:flex;flex-direction:column;gap:7px;">
                    ${CIVIC_ROLES.map((r) => {
                      const active = lc.civicRoles.includes(r.id);
                      const locked = ageYears < r.minAge;
                      return `
                        <button type="button" class="sidehustle-toggle ${active ? 'on' : ''}" style="margin:0;text-align:left;" data-action="toggle-civic" data-id="${r.id}" ${locked ? 'disabled' : ''}>
                          <div>
                            <strong style="display:block;font-size:0.83rem;">${r.emoji} ${esc(r.name)} ${locked ? `(ab ${r.minAge} J.)` : ''}</strong>
                            <span style="font-size:0.74rem;color:var(--text-muted);">${esc(r.desc)} (+${r.impactAdd.toFixed(2)}x Gemeinwohl${r.cost > 0 ? ` · -${r.cost} €/M.` : ''})</span>
                          </div>
                          <span>${active ? '✅' : '○'}</span>
                        </button>`;
                    }).join('')}
                  </div>
                </div>`
                  : ''
              }
            </div>

            <!-- Mitwachsende Kinder & Ruhestand / Nachfolge -->
            ${
              lc.childrenProfiles.length > 0
                ? `
              <div class="white-panel">
                <h3>👨‍👩‍👧 Deine Familie &amp; mitwachsende Kinder</h3>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${lc.childrenProfiles
                    .map((c) => {
                      const cy = Math.floor(c.ageMonths / 12);
                      const stage = cy < 6 ? 'Kleinkind' : cy < 15 ? 'Schulkind' : cy < 19 ? 'Teenager' : 'Erwachsen (Nachfolge-fähig!)';
                      return `<div class="stat-line"><span>🧒 <strong>${esc(c.name)}</strong> · ${cy} Jahre (${stage})</span><span class="rank-badge">Interesse: ${esc(c.interest)}</span></div>`;
                    })
                    .join('')}
                </div>
              </div>`
                : ''
            }

            ${
              ageYears >= 63
                ? `
              <div class="white-panel" style="border:2px solid #f59e0b;background:linear-gradient(135deg,#fffbeb,#ffffff);">
                <h3>🌅 Ruhestand, Rente &amp; Unternehmens-Nachfolge</h3>
                <p style="font-size:0.82rem;color:var(--text-body);margin-top:0;">
                  ${
                    lc.retired
                      ? `Du bist im Ruhestand! Monatliche Rente: <strong>+${formatEUR(lc.pensionMonthly)}</strong>.`
                      : `Beitragsjahre: <strong>${Math.round((lc.careerContributionMonths || 0) / 12)} Jahre</strong>. Wähle deinen Ruhestand ${lc.hasBigCompany ? 'inklusive Nachfolge für dein Unternehmen' : ''}:`
                  }
                </p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${
                    !lc.retired && !lc.hasBigCompany
                      ? `<button type="button" class="btn-cta" style="margin:0;width:auto;" data-action="enter-retirement" data-succ="none">🌅 In den Ruhestand wechseln</button>`
                      : ''
                  }
                  ${
                    lc.hasBigCompany && !lc.successionChoice
                      ? `
                    <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="enter-retirement" data-succ="family">👨‍👩‍👧 Familien-Nachfolge (an erwachsenes Kind)</button>
                    <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="enter-retirement" data-succ="mbo">🤝 Management-Buyout (Team übernimmt + Auszahlung)</button>
                    <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="enter-retirement" data-succ="foundation">🌍 Gemeinwohl-Stiftung (+0,90x Impact &amp; +1.800 €/M. Rente)</button>`
                      : ''
                  }
                  ${
                    ageYears >= 65
                      ? `<button type="button" class="btn-cta" style="margin:0;width:auto;background:linear-gradient(135deg,#4f46e5,#7c3aed);" data-action="finish-life-legacy">👑 Lebenswerk feierlich abschließen &amp; Biografie ansehen</button>`
                      : ''
                  }
                </div>
              </div>`
                : ''
            }
          </div>

          <!-- Rechte Spalte: Lebens-Biografie-Chronik -->
          <div class="white-panel">
            <h3>📖 Deine Lebens-Chronik (${lc.biographyLog.length} Meilensteine)</h3>
            <p style="font-size:0.78rem;color:var(--text-muted);margin-top:0;">
              Jede wichtige Etappe deines Lebens ab 14 Jahren wird hier festgehalten.
            </p>
            <div style="display:flex;flex-direction:column;gap:9px;max-height:580px;overflow-y:auto;padding-right:4px;">
              ${lc.biographyLog
                .map(
                  (ev) => `
                <div style="padding:10px 12px;border-radius:14px;background:var(--surface-soft);border-left:4px solid var(--brand-indigo);">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;color:var(--text-muted);">
                    <strong>${ev.emoji} ${esc(ev.title)}</strong>
                    <span>🎂 ${esc(ev.age)}</span>
                  </div>
                  <div style="font-size:0.8rem;color:var(--text-body);margin-top:3px;">${esc(ev.detail)}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderSchoolAndJobsView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const gpa = computeGpa(lc.school.grades);
  const deg = getDegreeObj(lc.school.highestDegree);
  const ys = lc.youthStartup;
  const ym = computeYouthStartupMetrics(ys);
  const diff = getDifficultyConfig(lc.difficulty);
  const mInYear = ((g.month - 1) % 12) + 1;
  const isHolidaySeason = [2, 11, 12].includes(mInYear);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">🎒 Schule, Elternhaus, Nebenjobs &amp; Jugend-Startup</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              🎂 ${formatAgeLabel(lc.ageMonths)} · ${lc.school.inSchool ? `${lc.school.gradeClass}. Klasse (Monat ${lc.school.monthInSchoolYear}/12) · Schnitt <strong>${gpa.toFixed(2)}</strong>` : `Abschluss: <strong>${esc(deg.label)}</strong>`} · Erspartes <strong>${formatEUR(g.privateLife.savings)}</strong>
            </span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-soft" data-action="open-view" data-view="education">🎯 Wunschberufe &amp; Vorlieben</button>
            <button type="button" class="btn-soft" data-action="open-view" data-view="life-hub">← Lebens-Zentrale</button>
          </div>
        </div>

        ${renderClayDioramaBanner({
          imgSrc: './assets/scene_school_class.jpg',
          badgeLeft: lc.school.inSchool ? `🎒 ${lc.school.gradeClass}. Klasse · Ø ${gpa.toFixed(2)}` : `🎓 ${deg.short}`,
          title: '🏫 Schule, Schulhof, Kiez-Nebenjobs & Jugend-Startup-Werkstatt',
          subtitle: 'Lerne für deinen Wunschberuf, verdiene Startkapital in der Stadt — oder verdiene direkt online über dein GründerPhone rechts!',
          seasonLabel: getSeasonTheme(g.month).label,
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        <div class="room-columns">
          <!-- Linke Spalte: Schule + Elternhaus -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            ${
              lc.school.inSchool
                ? `
              <div class="white-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <h3 style="margin:0;">📚 Schule · ${lc.school.gradeClass}. Klasse</h3>
                  <span class="rank-badge" style="background:${gpa <= 2.0 ? '#dcfce7' : gpa <= 3.5 ? '#eef2ff' : '#ffe4e6'};color:${gpa <= 2.0 ? '#065f46' : gpa <= 3.5 ? '#3730a3' : '#be123c'};">
                    Gesamtschnitt: ${gpa.toFixed(2)}
                  </span>
                </div>
                <p style="font-size:0.78rem;color:var(--text-muted);margin:6px 0 12px;">
                  Halbjahreszeugnis in Monat 6 · Jahreszeugnis &amp; Abschluss-Chance in Monat 12. Gute Noten schalten anspruchsvolle Wunschberufe frei!
                </p>

                <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
                  ${SCHOOL_SUBJECTS.map((s) => {
                    const gr = lc.school.grades[s.id] || 3.0;
                    const color = gr <= 2.0 ? '#059669' : gr <= 3.4 ? '#4f46e5' : '#e11d48';
                    return `
                      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;border-radius:12px;background:var(--surface-soft);">
                        <div>
                          <strong>${s.emoji} ${esc(s.name)}</strong>
                          <span style="margin-left:8px;font-weight:900;color:${color};">Note ${gr.toFixed(1)}</span>
                        </div>
                        <button type="button" class="btn-soft" style="padding:5px 11px;font-size:0.78rem;" data-action="school-study" data-subject="${s.id}" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                          📖 Lernen (1 AP)
                        </button>
                      </div>`;
                  }).join('')}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:7px;">
                  <strong style="font-size:0.84rem;">🏆 Lernen, Noten-Booster &amp; Wettbewerbe (bis zu 2×/Monat):</strong>
                  <span style="font-size:0.74rem;font-weight:700;color:#4f46e5;">⚡ Tipp: Energie ≥ 70 % + AG oder Lernplan = 4 AP/Monat!</span>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                  <button type="button" class="btn-soft" style="border-color:#10b981;color:#047857;" data-action="school-extra" data-type="homework-sprint" ${lc.school.homeworkSprintDoneThisMonth ? 'disabled' : ''}>
                    ⚡ Hausaufgaben-Turbo (0 AP · -0,22 Note)
                  </button>
                  <button type="button" class="btn-soft" style="border-color:#6366f1;color:#4338ca;" data-action="school-extra" data-type="tutoring" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 || g.privateLife.savings < 35 ? 'disabled' : ''}>
                    👩‍🏫 Nachhilfe-Stunde (-35 € · -0,45 Note!)
                  </button>
                  <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;" data-action="school-extra" data-type="exam-prep" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    📝 Probe-Klausur &amp; Lernplan (alle Fächer -0,18 · +4. AP)
                  </button>
                  <button type="button" class="btn-soft" data-action="school-extra" data-type="presentation" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    🎤 Referat übernehmen (-0,32 Note)
                  </button>
                  <button type="button" class="btn-soft" data-action="school-extra" data-type="study-group" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    👥 Lerngruppe (+alle Fächer &amp; Glück)
                  </button>
                  <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="school-extra" data-type="competition" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 || lc.school.competitionDoneYear === lc.school.gradeClass ? 'disabled' : ''}>
                    🧪 Jugend forscht / Gründer-Wettbewerb (1×/Jahr · Preisgeld!)
                  </button>
                </div>

                <strong style="font-size:0.84rem;display:block;margin-bottom:7px;">🎭 Schul-AG &amp; Verantwortung (stärkt jeden Monat Fach &amp; Vorliebe):</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:7px;">
                  ${SCHOOL_CLUBS.map((cl) => {
                    const active = lc.school.clubId === cl.id;
                    return `
                      <button type="button" class="mode-choice ${active ? 'active-casual' : ''}" style="padding:8px 10px;" data-action="join-club" data-id="${cl.id}">
                        <strong style="font-size:0.8rem;display:block;">${cl.emoji} ${esc(cl.name)} ${active ? '✅' : ''}</strong>
                        <span style="font-size:0.71rem;color:var(--text-muted);">${esc(cl.desc)}</span>
                      </button>`;
                  }).join('')}
                </div>

                ${
                  lc.school.gradeClass >= 9 && gpa <= 4.0
                    ? `
                  <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span style="font-size:0.78rem;color:var(--text-muted);">Du kannst jederzeit nach Erreichen deiner Wunsch-Klasse abgehen (oder bis zum Abitur weitermachen).</span>
                    <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="school-graduate">
                      🎓 Schule mit aktuellem Abschluss beenden
                    </button>
                  </div>`
                    : ''
                }
              </div>`
                : `
              <div class="white-panel">
                <h3>🎓 Schulzeit abgeschlossen (${esc(deg.label)})</h3>
                <p style="font-size:0.84rem;color:var(--text-body);">Abschlussschnitt: <strong>${(lc.school.finalGpa || gpa).toFixed(2)}</strong>. Gehe jetzt zu <strong>🎓 Berufe &amp; Studium</strong> für Ausbildung, Uni, 2. Bildungsweg oder Firmengründung!</p>
                <button type="button" class="btn-cta" style="margin:0;" data-action="open-view" data-view="education">🎓 Zu Berufe, Studium &amp; Gründung →</button>
              </div>`
            }

            <!-- Elternhaus -->
            <div class="white-panel">
              <h3>🏠 Elternhaus &amp; Vertrauen</h3>
              <div class="stat-line"><span>Wohnsituation</span><strong>${lc.parents.livingWithParents ? '🏠 Bei den Eltern (0 € Miete unter 18!)' : '🔑 Bereits ausgezogen'}</strong></div>
              <div class="stat-line"><span>Eltern-Vertrauen</span><strong style="color:${lc.parents.trust >= 65 ? '#059669' : '#e11d48'};">${lc.parents.trust} / 100</strong></div>
              <div class="stat-line"><span>Monatliches Taschengeld</span><strong style="color:var(--emerald);">+${lc.parents.allowance} €/Mon.</strong></div>
              <div class="stat-line"><span>Einwilligung fürs Jugend-Startup (§ 112 BGB)</span><strong>${lc.parents.startupConsent ? '✅ Erteilt!' : '⏳ Noch nicht erteilt'}</strong></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="btn-soft" data-action="parent-act" data-type="help-home" ${g.actionsLeft < 1 || lc.parents.helpedThisMonth ? 'disabled' : ''}>
                  🧹 Im Haushalt helfen (+9 Vertrauen, +Taschengeld · 1 AP)
                </button>
                ${
                  !lc.parents.startupConsent
                    ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="parent-act" data-type="ask-startup-consent">
                        ✍️ Um Startup-Einwilligung bitten
                      </button>`
                    : ''
                }
                ${
                  lc.parents.loanTaken === 0
                    ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="parent-act" data-type="ask-loan" ${lc.parents.trust < 75 ? 'disabled' : ''}>
                        🤝 500 € Starthilfe erbitten (ab 75 % Vertrauen)
                      </button>`
                    : ''
                }
              </div>
            </div>
          </div>

          <!-- Rechte Spalte: Nebenjobs + Altersgemäßes Jugend-Startup -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <h3 style="margin:0;">💶 Minijobs &amp; Nebenjobs (Stadt &amp; Nachbarschaft)</h3>
                ${
                  lc.sideJob.activeJobId
                    ? `<button type="button" class="btn-soft" style="padding:4px 10px;font-size:0.74rem;" data-action="pick-sidejob" data-id="">Beenden</button>`
                    : ''
                }
              </div>
              <p style="font-size:0.78rem;color:var(--text-muted);margin:5px 0 10px;">
                Verdiene dein eigenes Startkapital! Mit 15, 16 und 18 Jahren schalten sich immer besser bezahlte Jobs frei.
              </p>

              <div style="display:flex;flex-direction:column;gap:8px;">
                ${YOUTH_SIDE_JOBS.map((sj) => {
                  const active = lc.sideJob.activeJobId === sj.id;
                  const lockedAge = ageYears < sj.minAge;
                  const lockedGpa = sj.minGpaMax && lc.school.inSchool && gpa > sj.minGpaMax;
                  const pay = Math.round(sj.monthlyPay * diff.payMult);
                  return `
                    <div style="padding:9px 12px;border-radius:13px;border:2px solid ${active ? '#059669' : 'var(--border-light)'};background:${active ? '#ecfdf5' : 'var(--surface-soft)'};opacity:${lockedAge ? '0.62' : '1'};">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                        <div>
                          <strong>${sj.emoji} ${esc(sj.name)}</strong>
                          <span class="rank-badge" style="margin-left:5px;">${esc(sj.zone)} · ab ${sj.minAge} J.</span>
                        </div>
                        <strong style="color:#059669;">+${pay} €/Mon.</strong>
                      </div>
                      <div style="font-size:0.75rem;color:var(--text-body);margin:3px 0 7px;">${esc(sj.desc)}</div>
                      <button type="button" class="btn-soft" style="padding:5px 12px;font-size:0.76rem;" data-action="pick-sidejob" data-id="${sj.id}" ${active || lockedAge || lockedGpa ? 'disabled' : ''}>
                        ${active ? '✅ Aktiver Nebenjob' : lockedAge ? `🔒 Erst ab ${sj.minAge} Jahren` : lockedGpa ? `📚 Schnitt ≤ ${sj.minGpaMax} nötig` : 'Job annehmen'}
                      </button>
                    </div>`;
                }).join('')}
              </div>

              <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-light);">
                <button type="button" class="btn-soft" style="width:100%;border-color:#d97706;color:#92400e;" data-action="holiday-job" ${ageYears < 15 || !isHolidaySeason || g.actionsLeft < 1 ? 'disabled' : ''}>
                  🏭 Ferienjob machen (${isHolidaySeason ? 'Sommer-/Herbstferien aktiv! +980–1.350 € · 1 AP' : 'Verfügbar in Jul/Aug/Okt · ab 15 J.'})
                </button>
              </div>
            </div>

            <!-- Altersgemäßes Jugend-Startup -->
            <div class="white-panel" style="border:2px solid #c4b5fd;">
              <h3>🚀 Altersgemäßes Jugend-Startup</h3>
              ${
                ys && !ys.scaledToBig && !ys.soldFor
                  ? `
                <div style="padding:12px;border-radius:14px;background:#f5f3ff;margin-bottom:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:1.05rem;">${ys.emoji} ${esc(ys.companyName)}</strong>
                    <span class="rank-badge">Stufe ${ys.level} · ${ys.customers} Kunden</span>
                  </div>
                  <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">${esc(ys.name)} · Mini-Team: ${ys.helpers}/3 Schulfreund:innen</div>
                  <div class="stat-line" style="margin-top:8px;"><span>Monatsumsatz / Kosten</span><strong>+${formatEUR(ym.monthlyRevenue)} / -${formatEUR(ym.monthlyCost)}</strong></div>
                  <div class="stat-line"><span>Monatsgewinn aufs Privatkonto</span><strong style="color:${ym.monthlyProfit >= 0 ? '#059669' : '#e11d48'};">${ym.monthlyProfit >= 0 ? '+' : ''}${formatEUR(ym.monthlyProfit)}/Mon.</strong></div>
                  <div class="stat-line"><span>Aktuelle Bewertung</span><strong style="color:var(--brand-indigo);">${formatEUR(ym.valuation)}</strong></div>
                </div>

                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                  <button type="button" class="btn-soft" data-action="youth-startup-act" data-type="improve" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                    🛠️ Produkt verbessern (-${120 + ys.level * 90} € · 1 AP)
                  </button>
                  <button type="button" class="btn-soft" data-action="youth-startup-act" data-type="promote" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                    📣 Kiez- &amp; Schul-Werbung (-60 € · 1 AP)
                  </button>
                  <button type="button" class="btn-soft" data-action="youth-startup-act" data-type="hire-friend" ${g.actionsLeft < 1 || ys.helpers >= 3 ? 'disabled' : ''}>
                    🤝 Schulfreund:in holen (${ys.helpers}/3 · 1 AP)
                  </button>
                </div>

                <div style="border-top:1px solid var(--border-light);padding-top:10px;">
                  <strong style="font-size:0.82rem;display:block;margin-bottom:6px;">🎉 Ab 18 Jahren — Was wird aus deinem Jugend-Startup?</strong>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn-cta" style="margin:0;width:auto;padding:8px 14px;" data-action="transition-youth-startup" data-mode="scale-big" ${ageYears < 18 || lc.hasBigCompany ? 'disabled' : ''}>
                      🚀 Ins große GründerWerk-HQ skalieren (ab 18)
                    </button>
                    <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="transition-youth-startup" data-mode="sell-exit" ${ageYears < 18 ? 'disabled' : ''}>
                      💰 Mini-Exit verkaufen (~${formatEUR(ym.valuation)})
                    </button>
                  </div>
                </div>`
                  : ys && (ys.scaledToBig || ys.soldFor)
                    ? `<p style="font-size:0.84rem;color:#059669;font-weight:700;">
                        ✅ Dein Jugend-Startup „${esc(ys.companyName)}“ wurde erfolgreich ${ys.scaledToBig ? 'in dein großes GründerWerk-Unternehmen skaliert!' : `für ${formatEUR(ys.soldFor)} verkauft!`}
                      </p>`
                    : `
                <p style="font-size:0.8rem;color:var(--text-body);margin-top:0;">
                  Starte dein erstes altersgemäßes Projekt! ${ageYears < 18 ? (lc.parents.startupConsent ? '✅ Eltern-Einwilligung liegt vor!' : '⚠️ Hol dir links das Eltern-OK — oder starte heimlich auf eigenes Risiko!') : '✅ Du bist volljährig und frei in deiner Wahl!'}
                </p>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${YOUTH_STARTUPS.map((tpl) => {
                    const canAfford = g.privateLife.savings >= tpl.setupCost;
                    const needsConsent = ageYears < 18 && !lc.parents.startupConsent;
                    return `
                      <div style="padding:10px 12px;border-radius:13px;background:var(--surface-soft);border:1.5px solid var(--border-light);">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                          <strong>${tpl.emoji} ${esc(tpl.name)}</strong>
                          <span class="rank-badge">Start: ${tpl.setupCost} €</span>
                        </div>
                        <div style="font-size:0.75rem;color:var(--text-body);margin:3px 0 8px;">${esc(tpl.desc)}</div>
                        <div style="display:flex;gap:7px;flex-wrap:wrap;">
                          <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);padding:5px 12px;font-size:0.76rem;" data-action="found-youth-startup" data-id="${tpl.id}" data-secret="false" ${!canAfford || needsConsent ? 'disabled' : ''}>
                            ${needsConsent ? '🔒 Erst Eltern-OK holen' : !canAfford ? `Noch ${tpl.setupCost - g.privateLife.savings} € sparen` : `🚀 Offiziell gründen (-${tpl.setupCost} €)`}
                          </button>
                          ${
                            needsConsent && canAfford
                              ? `<button type="button" class="btn-soft" style="border-color:#e11d48;color:#be123c;padding:5px 12px;font-size:0.76rem;" data-action="found-youth-startup" data-id="${tpl.id}" data-secret="true">
                                  🤫 Heimlich starten (Risiko!)
                                </button>`
                              : ''
                          }
                        </div>
                      </div>`;
                  }).join('')}
                </div>`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderCareerAndEduView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const deg = getDegreeObj(lc.school.highestDegree);
  const topInterests = getTopInterests(lc.interests);
  const edu = lc.education;
  const activeEduCareer = edu.careerId ? MODERN_CAREERS.find((c) => c.id === edu.careerId) : null;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">🎯 Vorlieben, Moderne Berufswelt, Studium &amp; Großgründung</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              Abschluss: <strong>${esc(deg.label)}</strong> · Schnitt <strong>${(lc.school.finalGpa || computeGpa(lc.school.grades)).toFixed(2)}</strong>${edu.tmsPassed ? ' · 🧪 TMS bestanden (-0,6 NC)' : ''}${edu.hasMeister ? ' · 🏅 Meisterbrief' : ''}
            </span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${lc.school.inSchool ? `<button type="button" class="btn-soft" data-action="open-view" data-view="school">🎒 Zurück zur Schule</button>` : ''}
            <button type="button" class="btn-soft" data-action="open-view" data-view="life-hub">← Lebens-Zentrale</button>
          </div>
        </div>

        ${renderClayDioramaBanner({
          imgSrc: './assets/scene_campus_edu.jpg',
          badgeLeft: `🎓 ${deg.label}`,
          title: '🎓 Campus, Meister-Werkstatt & Moderne Berufswelt',
          subtitle: 'Alle 13 Wunschberufe, Duales Studium, 2. Bildungsweg, TMS-Test & Sprungbrett ins große GründerWerk-HQ!',
          seasonLabel: getSeasonTheme(g.month).label,
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        <div class="room-columns">
          <!-- Linke Spalte: Vorlieben + Laufende Ausbildung/Studium + 2. Bildungsweg -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <h3>✨ Deine entwickelten Vorlieben &amp; Talente</h3>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${topInterests
                  .map(
                    (it) => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;">
                      <span>${it.emoji} ${esc(it.name)}</span>
                      <span>${it.score} %</span>
                    </div>
                    <div style="height:8px;border-radius:999px;background:#e2e8f0;overflow:hidden;margin-top:3px;">
                      <div style="height:100%;width:${it.score}%;background:linear-gradient(90deg,#6366f1,#10b981);"></div>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            ${
              edu.active
                ? `
              <div class="white-panel" style="border:2px solid var(--brand-indigo);background:#f5f3ff;">
                <h3>🎓 Aktiv: ${edu.mode === 'second_chance' ? `2. Bildungsweg (${getDegreeObj(edu.targetDegree).short})` : activeEduCareer ? `${activeEduCareer.emoji} ${esc(activeEduCareer.name)}` : 'Ausbildung'}</h3>
                <div class="stat-line"><span>Fortschritt</span><strong>${edu.monthsDone} / ${edu.monthsTotal} Monate (${Math.round((edu.monthsDone / Math.max(1, edu.monthsTotal)) * 100)}%)</strong></div>
                <div class="stat-line"><span>Prüfungs-Vorbereitung</span><strong>${edu.examScore} / 100</strong></div>
                <div class="stat-line"><span>Monatliche Unterstützung (Azubi/BAföG)</span><strong style="color:#059669;">+${formatEUR(m.priv.educationIncome)}/Mon.</strong></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                  <button type="button" class="btn-soft" data-action="edu-act" data-type="study-exam" ${g.actionsLeft < 1 || edu.actionDoneThisMonth ? 'disabled' : ''}>
                    📖 Prüfungsphase pauken (+9 Punkte · 1 AP)
                  </button>
                  <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="edu-act" data-type="abroad" ${g.actionsLeft < 1 || edu.abroadDone || g.privateLife.savings < 2400 ? 'disabled' : ''}>
                    ${edu.abroadDone ? '✅ Auslandssemester absolviert' : '✈️ Auslandssemester (-2.400 € · +18 Glück & Karriere-Bonus)'}
                  </button>
                </div>
              </div>`
                : ''
            }

            <!-- Zweite Chancen & Qualifizierungen -->
            <div class="white-panel">
              <h3>🪜 Zweiter Bildungsweg, TMS &amp; Meister (Keine Sackgassen!)</h3>
              <p style="font-size:0.78rem;color:var(--text-muted);margin-top:0;">
                Jeder Wunschberuf bleibt erreichbar — hol Abschlüsse abends nach, verbessere deinen Medizin-/Psychologie-NC per TMS oder mach den Meisterbrief!
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn-soft" data-action="take-tms" ${edu.tmsPassed || ageYears < 17 || g.actionsLeft < 1 || g.privateLife.savings < 180 ? 'disabled' : ''}>
                  ${edu.tmsPassed ? '✅ TMS bestanden (-0,6 NC)' : '🧪 TMS-Eignungstest (-180 € · -0,6 NC · ab 17 J.)'}
                </button>
                ${
                  !lc.school.inSchool && !edu.active && deg.rank < 4
                    ? `
                  ${deg.rank < 2 ? `<button type="button" class="btn-soft" data-action="second-chance" data-degree="realschule">🌙 Mittlere Reife nachholen (12 M.)</button>` : ''}
                  ${deg.rank < 3 ? `<button type="button" class="btn-soft" data-action="second-chance" data-degree="fachabi">🌙 Fachabitur / FOS nachholen</button>` : ''}
                  <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="second-chance" data-degree="abitur">🌙 Abendgymnasium: Abitur nachholen</button>`
                    : ''
                }
                ${
                  !edu.hasMeister && edu.completedCareers.some((id) => MODERN_CAREERS.find((c) => c.id === id)?.canMeister)
                    ? `<button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="edu-act" data-type="meister" ${g.actionsLeft < 1 || g.privateLife.savings < 3500 ? 'disabled' : ''}>
                        🏅 Meisterbrief machen (-3.500 € · +22% Gehalt &amp; Uni-Zugang!)
                      </button>`
                    : ''
                }
              </div>
            </div>

            <!-- Großes GründerWerk-Unternehmen gründen (ab 18) -->
            ${
              !lc.hasBigCompany
                ? `
              <div class="white-panel" style="border:2px solid #10b981;background:linear-gradient(135deg,#ecfdf5,#ffffff);">
                <h3>🏛️ Großes GründerWerk-Unternehmen gründen (ab 18)</h3>
                <p style="font-size:0.79rem;color:var(--text-body);margin-top:0;">
                  Schalte den kompletten GründerWerk-Tower frei (Team, Steuern, Immobilien-Portfolio, 5-Phasen-Bauträger, Börsengang &amp; Nova)! Deine erlernten Berufs-Perks werden automatisch übernommen!
                </p>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">
                  ${STARTUP_IDEAS.map((idea) => {
                    const minCap = idea.isRealEstateStartup ? 15000 : 2500;
                    const canStart = ageYears >= 18 && g.privateLife.savings >= minCap;
                    return `
                      <div style="padding:9px 11px;border-radius:12px;background:#ffffff;border:1.5px solid var(--border-light);">
                        <strong style="font-size:0.84rem;display:block;">${idea.emoji} ${esc(idea.name)}</strong>
                        <div style="font-size:0.72rem;color:var(--text-muted);margin:2px 0 7px;">ab ${formatEUR(minCap)} Privat-EK${idea.isRealEstateStartup ? ' (+Bank-Objektpool!)' : ''}</div>
                        <button type="button" class="btn-soft" style="padding:5px 10px;font-size:0.75rem;border-color:#059669;color:#047857;" data-action="launch-big-co" data-id="${idea.id}" data-invest="${minCap}" ${!canStart ? 'disabled' : ''}>
                          ${ageYears < 18 ? '🔒 Ab 18 Jahren' : !canStart ? `Spare ${formatEUR(minCap)}` : `🚀 Jetzt gründen`}
                        </button>
                      </div>`;
                  }).join('')}
                </div>
              </div>`
                : ''
            }
          </div>

          <!-- Rechte Spalte: Alle 13 modernen Wunschberufe -->
          <div class="white-panel">
            <h3>💼 Moderne Berufswelt (13 Wunschberufe — alle erreichbar!)</h3>
            <p style="font-size:0.78rem;color:var(--text-muted);margin-top:0;">
              Wähle deinen Wunschberuf, prüfe die echten Schul-Voraussetzungen und schalte starke Gründer-Perks frei!
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;max-height:820px;overflow-y:auto;padding-right:4px;">
              ${MODERN_CAREERS.map((c) => {
                const isDream = lc.dreamCareerId === c.id;
                const isCompleted = edu.completedCareers.includes(c.id);
                const isWorking = lc.activeCareerId === c.id && g.job.employed;
                const chk = checkCareerEligibility(lc, c);
                const pathTxt =
                  c.pathType === 'uni'
                    ? 'Studium'
                    : c.pathType === 'dual'
                      ? 'Duales Studium'
                      : c.pathType === 'quereinstieg'
                        ? 'Quereinstieg'
                        : c.pathType === 'ausbildung_or_uni'
                          ? 'Ausbildung / Uni'
                          : 'Ausbildung';

                return `
                  <div style="padding:11px 13px;border-radius:14px;border:2px solid ${isWorking ? '#059669' : isDream ? 'var(--brand-indigo)' : 'var(--border-light)'};background:${isWorking ? '#ecfdf5' : isDream ? '#f5f3ff' : 'var(--surface-soft)'};">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
                      <div>
                        <strong style="font-size:0.93rem;">${c.emoji} ${esc(c.name)}</strong>
                        <div style="font-size:0.73rem;color:var(--text-muted);">${pathTxt} (${Math.round(c.trainingMonths / 12)} J.) · Einstieg ${formatEUR(c.entrySalary)} → bis ${formatEUR(c.topSalary)}/M.</div>
                      </div>
                      <span class="rank-badge" style="background:${isCompleted ? '#dcfce7' : chk.eligible ? '#e0e7ff' : '#fee2e2'};color:${isCompleted ? '#065f46' : chk.eligible ? '#3730a3' : '#991b1b'};">
                        ${isCompleted ? '✅ Qualifiziert' : chk.eligible ? '✅ Bereit' : `Min: ${chk.reqDeg.short} ≤ ${c.maxGpa.toFixed(1)}`}
                      </span>
                    </div>
                    <p style="font-size:0.76rem;color:var(--text-body);margin:5px 0;">${esc(c.desc)}</p>
                    <div style="font-size:0.73rem;font-weight:700;color:#4338ca;margin-bottom:7px;">✨ Gründer-Perk: ${esc(c.perkLabel)}</div>
                    ${!chk.eligible && !isCompleted ? `<div style="font-size:0.72rem;color:#be123c;margin-bottom:7px;">⚠️ ${esc(chk.reasons.join(' · '))}</div>` : ''}
                    <div style="display:flex;gap:7px;flex-wrap:wrap;">
                      <button type="button" class="btn-soft" style="padding:5px 10px;font-size:0.75rem;" data-action="set-dream-career" data-id="${c.id}" ${isDream ? 'disabled' : ''}>
                        ${isDream ? '🎯 Dein Wunschberuf' : '🎯 Als Wunschberuf wählen'}
                      </button>
                      ${
                        isCompleted
                          ? `<button type="button" class="btn-cta" style="margin:0;width:auto;padding:5px 12px;font-size:0.76rem;" data-action="start-career-job" data-id="${c.id}" ${isWorking ? 'disabled' : ''}>
                              ${isWorking ? '💼 Aktueller Hauptberuf' : '💼 In diesem Beruf arbeiten'}
                            </button>`
                          : !lc.school.inSchool && !edu.active
                            ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;padding:5px 12px;font-size:0.76rem;" data-action="start-career-edu" data-id="${c.id}" ${!chk.eligible ? 'disabled' : ''}>
                                🎓 ${pathTxt} starten
                              </button>`
                            : ''
                      }
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
