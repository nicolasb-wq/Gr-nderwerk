// GründerPhone v8 — Rechtes ausklappbares Smartphone-Gerät & App-Screens
// Enthält: Schmale rechte Lasche (dauerhaft sichtbar) + Ausklapp-Smartphone mit:
// Homescreen, FunkChat & Telefon, ClipStrom Social Media, Online-Hustle, GearShop, NeoDepot & KiezMap/MarktWetter

import {
  PHONE_TIERS,
  GEAR_SHOP_ITEMS,
  FRIEND_CONTACTS,
  SOCIAL_POST_FORMATS,
  FLIPPING_DEALS,
  FREELANCE_GIGS,
  DIGITAL_PRODUCTS,
  getPhoneTierObj,
  getMarketWeatherObj,
  computeGearMultipliers,
  computePhonePassiveIncome,
  computeDepotTotal
} from './smartphone.js';
import { getAgeYears, getSeasonLabel } from './youth_and_lifecycle.js';
import { renderCharacterAvatar } from './avatars.js';
import { formatEUR, formatCompactEUR, formatNumber } from './prng.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSmartphoneDrawer(g, m, mpState = null) {
  const ph = g.smartphone;
  if (!ph) return '';
  const tierObj = getPhoneTierObj(ph.tier);
  const gear = computeGearMultipliers(ph);
  const passive = computePhonePassiveIncome(ph);
  const depotSum = computeDepotTotal(ph);
  const weather = getMarketWeatherObj(ph.marketWeather.currentId);
  const isLc = Boolean(g.lifecycle?.enabled);
  const ageYears = isLc ? getAgeYears(g.lifecycle.ageMonths) : 28;
  const unread = ph.unreadCount || 0;

  // 1) Lasche nur noch anzeigen, wenn das Handy ausgeklappt ist (geöffnet wird per Topbar-Icon 📱)
  const edgeTabHtml = !ph.isOpen ? '' : `
    <button
      type="button"
      class="phone-edge-tab ${ph.isOpen ? 'open' : ''}"
      data-action="toggle-phone"
      title="${ph.isOpen ? 'GründerPhone einklappen' : 'GründerPhone öffnen (Chat, Social Media, Online-Geld, Depot & Stadtkarte)'}"
    >
      <span class="phone-tab-icon">${tierObj.emoji}</span>
      <span class="phone-tab-label">Phone</span>
      <span class="phone-tab-sub">⚡${ph.freeActionsLeft}/${gear.freeActionsMax}</span>
      ${unread > 0 ? `<span class="phone-unread-badge">${unread}</span>` : ''}
    </button>
  `;

  if (!ph.isOpen) {
    return edgeTabHtml;
  }

  // 2) Ausgeklapptes Smartphone-Gerät rechts
  let appBody = '';
  if (ph.activeApp === 'chat') appBody = renderChatApp(g, ph, isLc, ageYears, mpState);
  else if (ph.activeApp === 'mpchat') appBody = renderMultiplayerChatApp(mpState);
  else if (ph.activeApp === 'social') appBody = renderSocialApp(g, ph, gear, passive);
  else if (ph.activeApp === 'hustle') appBody = renderHustleApp(g, ph, gear, passive, ageYears);
  else if (ph.activeApp === 'shop') appBody = renderShopApp(g, ph, ageYears);
  else if (ph.activeApp === 'depot') appBody = renderDepotApp(g, ph, depotSum, weather, ageYears);
  else if (ph.activeApp === 'map') appBody = renderKiezMapApp(g, m, ph, weather, isLc);
  else appBody = renderPhoneHomeApp(g, ph, tierObj, gear, passive, depotSum, weather, mpState);

  return `
    ${edgeTabHtml}
    <aside class="smartphone-shell ${ph.nightMode ? 'phone-dark' : ''}" aria-label="GründerPhone">
      <div class="phone-bezel">
        <!-- Notch & Statusbar -->
        <div class="phone-statusbar">
          <span>${getSeasonLabel(g.month)}</span>
          <div class="phone-notch"></div>
          <span>⚡ ${ph.freeActionsLeft}/${gear.freeActionsMax} · 🔋${isLc ? `${g.lifecycle.energy}%` : '98%'}</span>
        </div>

        <!-- App Top-Leiste -->
        <div class="phone-app-header">
          ${
            ph.activeApp !== 'home'
              ? `<button type="button" class="phone-nav-mini" data-action="phone-app" data-app="home">‹ Home</button>`
              : `<span style="font-size:0.76rem;font-weight:800;">${tierObj.emoji} ${esc(tierObj.name)}</span>`
          }
          <div style="display:flex;gap:5px;align-items:center;">
            <button type="button" class="phone-nav-mini" data-action="toggle-phone-night" title="Tageslicht / Nachtschicht-Modus umschalten">
              ${ph.nightMode ? '☀️' : '🌙'}
            </button>
            <button type="button" class="phone-nav-mini" data-action="toggle-phone" title="Einklappen">✕</button>
          </div>
        </div>

        <!-- Scrollbarer App-Screen -->
        <div class="phone-screen-body">
          ${appBody}
        </div>

        <!-- Untere Schnell-Dock-Bar im Handy -->
        <div class="phone-bottom-dock">
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'home' ? 'active' : ''}" data-action="phone-app" data-app="home" title="Homescreen">🏠</button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'chat' ? 'active' : ''}" data-action="phone-app" data-app="chat" title="FunkChat & Telefon">
            💬${(ph.parentChat.unread || 0) + ph.friends.reduce((s, f) => s + (f.unread || 0), 0) + (ph.pendingChatPrompt ? 1 : 0) > 0 ? '<span class="mini-dot"></span>' : ''}
          </button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'social' ? 'active' : ''}" data-action="phone-app" data-app="social" title="ClipStrom Social Media">
            📸${ph.social.pendingSponsor ? '<span class="mini-dot"></span>' : ''}
          </button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'hustle' ? 'active' : ''}" data-action="phone-app" data-app="hustle" title="Online Geld verdienen">💻</button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'depot' ? 'active' : ''}" data-action="phone-app" data-app="depot" title="NeoDepot (ETF & Aktien)">📈</button>
        </div>
      </div>
    </aside>
  `;
}

function renderPhoneHomeApp(g, ph, tierObj, gear, passive, depotSum, weather, mpState = null) {
  const chatBadge = (ph.parentChat.unread || 0) + ph.friends.reduce((s, f) => s + (f.unread || 0), 0) + (ph.pendingChatPrompt ? 1 : 0);
  const socialBadge = ph.social.pendingSponsor ? 1 : 0;

  return `
    <div class="phone-widget-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.72rem;opacity:0.85;">🏦 Privat-Konto</span>
        <span style="font-size:0.7rem;font-weight:700;">${esc(weather.name)}</span>
      </div>
      <div style="font-size:1.25rem;font-weight:900;margin:2px 0;">${formatEUR(g.privateLife.savings)}</div>
      <div style="font-size:0.72rem;display:flex;justify-content:space-between;opacity:0.9;">
        <span>🌐 Online passiv: <strong>+${formatEUR(passive.total)}/M.</strong></span>
        <span>📈 Depot: <strong>${formatCompactEUR(depotSum)}</strong></span>
      </div>
    </div>

    <div class="phone-apps-grid">
      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#3b82f6,#1d4ed8);" data-action="phone-app" data-app="chat">
        <div class="tile-icon">💬${chatBadge > 0 ? `<span class="tile-badge">${chatBadge}</span>` : ''}</div>
        <strong>FunkChat</strong>
        <small>Freunde &amp; Tel.</small>
      </button>

      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#ec4899,#be185d);" data-action="phone-app" data-app="social">
        <div class="tile-icon">📸${socialBadge > 0 ? `<span class="tile-badge">${socialBadge}</span>` : ''}</div>
        <strong>ClipStrom</strong>
        <small>${formatNumber(ph.social.followers)} Fol.</small>
      </button>

      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#10b981,#047857);" data-action="phone-app" data-app="hustle">
        <div class="tile-icon">💻</div>
        <strong>Online-Jobs</strong>
        <small>Flips &amp; Shop</small>
      </button>

      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#8b5cf6,#5b21b6);" data-action="phone-app" data-app="depot">
        <div class="tile-icon">📈</div>
        <strong>NeoDepot</strong>
        <small>ETF &amp; Aktien</small>
      </button>

      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#f59e0b,#b45309);" data-action="phone-app" data-app="shop">
        <div class="tile-icon">🛒</div>
        <strong>GearShop</strong>
        <small>${ph.gearOwned.length}/4 Gear</small>
      </button>

      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#06b6d4,#0369a1);" data-action="phone-app" data-app="map">
        <div class="tile-icon">🗺️</div>
        <strong>KiezMap</strong>
        <small>Stadt &amp; Fotos</small>
      </button>
      <button type="button" class="phone-app-tile" style="--tile-bg:linear-gradient(135deg,#6366f1,#4338ca);grid-column:span 3;flex-direction:row;justify-content:center;gap:10px;padding:8px 12px;" data-action="phone-app" data-app="mpchat">
        <div class="tile-icon" style="margin:0;width:34px;height:34px;font-size:1.05rem;">🌐</div>
        <div style="text-align:left;"><strong>Spieler-Chat &amp; Koop-Funk</strong><small style="display:block;">${mpState?.user ? `Eingeloggt als ${esc(mpState.user.displayName)}` : 'Mit echten Spielern schreiben'}</small></div>
      </button>
    </div>

    <div class="phone-card-lite" style="margin-top:10px;">
      <strong style="font-size:0.76rem;display:block;margin-bottom:4px;">⚡ Clevere Handy-Zeit (${ph.freeActionsLeft}/${gear.freeActionsMax} frei):</strong>
      <div style="font-size:0.71rem;color:var(--text-muted);">
        Kurze Chats, Anrufe, Posts &amp; Flohmarkt-Deals kosten <strong>0 AP</strong>! Bessere Smartphones im 🛒 GearShop schalten noch mehr Aktionen &amp; Reichweite frei.
      </div>
    </div>
  `;
}

function renderMultiplayerChatApp(mp) {
  if (!mp || !mp.user) {
    return `
      <div class="phone-card-lite" style="text-align:center;padding:16px 12px;">
        <div style="font-size:2rem;margin-bottom:6px;">🌐</div>
        <strong style="display:block;font-size:0.88rem;margin-bottom:4px;">Spieler-Chat &amp; Multiplayer</strong>
        <p style="font-size:0.75rem;margin:0 0 12px;">Melde dich mit deinem Nutzerkonto an, um mit anderen Spielern zu chatten und gemeinsame Firmen zu gründen.</p>
        <button type="button" class="phone-btn primary" style="width:100%;" data-action="open-modal" data-modal="multiplayer">👤 Konto anlegen / Einloggen</button>
      </div>
    `;
  }
  const ch = mp.activeChannel || 'global';
  const dmUsers = (mp.users || []).filter((u) => u.username !== mp.user.username);
  const coops = mp.coops || [];
  const msgs = mp.messages || [];
  const makeDm = (other) => `dm:${[mp.user.username, other].sort().join(':')}`;

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <strong style="font-size:0.78rem;">🌐 ${esc(mp.user.avatar)} ${esc(mp.user.displayName)}</strong>
      <div style="display:flex;gap:4px;">
        <button type="button" class="phone-nav-mini" data-action="mp-refresh-chat" title="Aktualisieren">🔄</button>
        <button type="button" class="phone-nav-mini" data-action="open-modal" data-modal="multiplayer">🤝 Koop</button>
      </div>
    </div>
    <div class="phone-contact-strip">
      <button type="button" class="phone-contact-pill ${ch === 'global' ? 'active' : ''}" data-action="mp-select-channel" data-channel="global">🌍 Global</button>
      ${coops.map((c) => `<button type="button" class="phone-contact-pill ${ch === `coop:${c.id}` ? 'active' : ''}" data-action="mp-select-channel" data-channel="coop:${esc(c.id)}">🤝 ${esc(c.name)}</button>`).join('')}
      ${dmUsers.slice(0, 8).map((u) => {
        const dmCh = makeDm(u.username);
        return `<button type="button" class="phone-contact-pill ${ch === dmCh ? 'active' : ''}" data-action="mp-select-channel" data-channel="${esc(dmCh)}">${esc(u.avatar)} ${esc(u.displayName)}</button>`;
      }).join('')}
    </div>
    <div class="phone-chat-log" style="max-height:230px;min-height:150px;">
      ${msgs.length === 0
        ? `<div style="text-align:center;font-size:0.74rem;padding:24px 8px;">Noch keine Nachrichten in diesem Kanal. Schreib die erste!</div>`
        : msgs.map((m) => {
            const mine = m.sender === mp.user.username;
            return `<div class="chat-bubble ${mine ? 'me' : 'them'}">
              <div style="font-size:0.64rem;font-weight:800;opacity:0.85;margin-bottom:2px;">${esc(m.avatar || '👤')} ${esc(m.senderName)}</div>
              <div>${esc(m.text)}</div>
            </div>`;
          }).join('')}
    </div>
    <div style="display:flex;gap:5px;margin-top:8px;">
      <input id="mp-chat-input" type="text" maxlength="260" placeholder="Nachricht schreiben..." style="flex:1;padding:7px 9px;border-radius:10px;border:1.5px solid #94a3b8;font-size:0.76rem;background:#ffffff;color:#0f172a;" />
      <button type="button" class="phone-btn primary" data-action="mp-send-msg">➤</button>
    </div>
  `;
}

function renderChatApp(g, ph, isLc, ageYears, mpState = null) {
  const sel = ph.selectedContactId || 'parents';
  const activeFriendMeta = FRIEND_CONTACTS.find((f) => f.id === sel);
  const activeFriendState = ph.friends.find((f) => f.id === sel);

  return `
    ${
      ph.pendingChatPrompt
        ? `
      <div class="phone-alert-box">
        <strong style="font-size:0.76rem;color:#be123c;display:block;">🚨 ${esc(ph.pendingChatPrompt.sender)}</strong>
        <div style="font-size:0.73rem;margin:4px 0 7px;">${esc(ph.pendingChatPrompt.text)}</div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="phone-btn primary" data-action="phone-scam" data-choice="report">🛡️ Blockieren &amp; melden (+2 Wissen)</button>
          <button type="button" class="phone-btn danger" data-action="phone-scam" data-choice="fall">💸 Überweisen</button>
        </div>
      </div>`
        : ''
    }

    <div style="display:flex;justify-content:flex-end;margin-bottom:6px;"><button type="button" class="phone-nav-mini" data-action="phone-app" data-app="mpchat">🌐 Echter Spieler-Chat →</button></div>
    <!-- Kontakt-Auswahlleiste -->
    <div class="phone-contact-strip">
      <button type="button" class="phone-contact-pill ${sel === 'parents' ? 'active' : ''}" data-action="phone-select-contact" data-id="parents">
        🏠 Eltern ${ph.parentChat.unread ? '🔴' : ''}
      </button>
      ${FRIEND_CONTACTS.map((fc) => {
        const fs = ph.friends.find((x) => x.id === fc.id);
        return `
          <button type="button" class="phone-contact-pill ${sel === fc.id ? 'active' : ''}" data-action="phone-select-contact" data-id="${fc.id}">
            ${fc.emoji} ${esc(fc.name.split(' ')[0])} ${fs?.unread ? '🔴' : ''}
          </button>`;
      }).join('')}
    </div>

    ${
      sel === 'parents'
        ? `
      <div class="phone-card-lite">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>🏠 Mama &amp; Papa</strong>
          ${isLc ? `<span class="rank-badge">Vertrauen ${g.lifecycle.parents.trust}%</span>` : ''}
        </div>
        <div class="phone-chat-log">
          ${ph.parentChat.messages
            .slice(-5)
            .map((msg) => `<div class="chat-bubble ${msg.from === 'me' ? 'me' : 'them'}">${esc(msg.text)}</div>`)
            .join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="parents" data-type="call" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            📞 Kurz durchklingeln (0 AP · +Glück &amp; Vertrauen)
          </button>
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="parents" data-type="sunday-dinner" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            🍝 Sonntagsessen besuchen (0 AP · +Energie &amp; Vertrauen)
          </button>
          ${
            !ph.depot.unlocked
              ? `<button type="button" class="phone-btn primary" data-action="phone-contact-act" data-id="parents" data-type="junior-depot" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
                  📈 Junior-ETF-Depot eröffnen lassen (+50 € Geschenk!)
                </button>`
              : ''
          }
        </div>
      </div>`
        : activeFriendMeta && activeFriendState
          ? `
      <div class="phone-card-lite">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px;">
          <div style="width:46px;height:46px;border-radius:14px;overflow:hidden;flex-shrink:0;border:2px solid #c7d2fe;">
            ${renderCharacterAvatar(`friend-${activeFriendMeta.id}`, activeFriendMeta.emoji, '#e0e7ff')}
          </div>
          <div style="flex:1;min-width:0;">
            <strong style="font-size:0.84rem;display:block;">${esc(activeFriendMeta.name)}</strong>
            <div style="font-size:0.7rem;color:var(--text-muted);">Freundschaft: <strong>${activeFriendState.affinity}/100</strong> ${activeFriendState.coFounderJoined ? '· 🤝 Co-Founder!' : ''}</div>
          </div>
        </div>
        <div style="font-size:0.71rem;color:#4338ca;background:#eef2ff;padding:6px 8px;border-radius:9px;margin-bottom:7px;">
          ✨ ${esc(activeFriendMeta.networkPerk)}
        </div>

        <div class="phone-chat-log">
          ${activeFriendState.messages
            .slice(-5)
            .map((msg) => `<div class="chat-bubble ${msg.from === 'me' ? 'me' : 'them'}">${esc(msg.text)}</div>`)
            .join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="call" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            📞 Anrufen &amp; austauschen (0 AP · +9 Freundschaft)
          </button>
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="hangout" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            ☕ In der Stadt treffen (-${isLc && ageYears < 18 ? 15 : 40} € · 0 AP · +14 Freundschaft &amp; Noten/Ideen!)
          </button>
          ${
            !activeFriendState.coFounderJoined
              ? `<button type="button" class="phone-btn primary" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="recruit-cofounder" ${activeFriendState.affinity < 72 || (isLc && (!g.lifecycle.hasBigCompany || ageYears < 18)) ? 'disabled' : ''}>
                  🤝 Als Co-Founder ins Firmen-Team holen (${activeFriendMeta.equityAskPct} % Anteil · ab 72 Freundschaft &amp; 18 J.)
                </button>`
              : ''
          }
        </div>
      </div>`
          : ''
    }
  `;
}

function renderSocialApp(g, ph, gear, passive) {
  const s = ph.social;
  return `
    <div class="phone-widget-card" style="background:linear-gradient(135deg,#db2777,#7c3aed);">
      <div style="display:flex;justify-content:space-between;font-size:0.72rem;">
        <span>📸 ClipStrom Creator</span>
        <span>Glaubwürdigkeit ${s.credibility}%</span>
      </div>
      <div style="font-size:1.28rem;font-weight:900;margin:2px 0;">${formatNumber(s.followers)} Follower</div>
      <div style="font-size:0.72rem;display:flex;justify-content:space-between;">
        <span>Affiliate passiv: <strong>+${formatEUR(passive.affiliate)}/M.</strong></span>
        <span>Boost: <strong>${gear.socialMult}x</strong></span>
      </div>
    </div>

    ${
      s.pendingSponsor
        ? `
      <div class="phone-alert-box" style="border-color:#f59e0b;background:#fffbeb;">
        <strong style="font-size:0.77rem;display:block;">💼 Marken-Anfrage: ${esc(s.pendingSponsor.brand)} (+${formatEUR(s.pendingSponsor.payout)})</strong>
        <div style="font-size:0.72rem;margin:4px 0 7px;">${esc(s.pendingSponsor.desc)}</div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="phone-btn primary" data-action="phone-sponsor" data-accept="true">✅ Deal annehmen (+${formatEUR(s.pendingSponsor.payout)})</button>
          <button type="button" class="phone-btn" data-action="phone-sponsor" data-accept="false">🛡️ Ablehnen (+Glaubwürdigkeit)</button>
        </div>
      </div>`
        : ''
    }

    <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
      ${SOCIAL_POST_FORMATS.map((fmt) => {
        const disabled = (fmt.apCost > 0 && g.actionsLeft < fmt.apCost) || (fmt.freeSlotCost > 0 && ph.freeActionsLeft < fmt.freeSlotCost);
        return `
          <div class="phone-card-lite">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.78rem;">${esc(fmt.name)}</strong>
              <span class="rank-badge">${fmt.apCost > 0 ? `${fmt.apCost} AP` : '0 AP'}</span>
            </div>
            <div style="font-size:0.71rem;color:var(--text-muted);margin:3px 0 7px;">${esc(fmt.desc)}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="phone-btn" data-action="phone-post" data-id="${fmt.id}" data-promo="false" ${disabled ? 'disabled' : ''}>
                📸 Privat posten
              </button>
              <button type="button" class="phone-btn primary" data-action="phone-post" data-id="${fmt.id}" data-promo="true" ${disabled ? 'disabled' : ''}>
                🚀 Mit Startup-Promo!
              </button>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderHustleApp(g, ph, gear, passive, ageYears) {
  return `
    <div class="phone-widget-card" style="background:linear-gradient(135deg,#059669,#0f766e);">
      <div style="display:flex;justify-content:space-between;font-size:0.72rem;">
        <span>💻 Online Geld verdienen</span>
        <span>Gear-Boost ${gear.onlineMult}x</span>
      </div>
      <div style="font-size:1.18rem;font-weight:900;margin:2px 0;">Shop passiv: +${formatEUR(passive.digitalShop)}/Mon.</div>
      <div style="font-size:0.71rem;">Gesamt online verdient: <strong>${formatEUR(ph.hustle.totalOnlineEarned)}</strong></div>
    </div>

    <div class="phone-section-title">🛍️ KiezKleinanzeigen Flipping (0 AP · ankaufen, reparieren &amp; verkaufen!)</div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${
        ph.hustle.availableFlips.length === 0
          ? `<div class="phone-card-lite" style="font-size:0.74rem;color:var(--text-muted);">Alle Schnäppchen dieses Monats weggeschnappt — nächsten Monat kommen neue!</div>`
          : ph.hustle.availableFlips
              .map((fid) => {
                const d = FLIPPING_DEALS.find((x) => x.id === fid);
                if (!d) return '';
                const estGain = Math.round(d.baseSell * gear.flipMult) - d.buyCost;
                return `
                  <div class="phone-card-lite" style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div>
                      <strong style="font-size:0.76rem;display:block;">${d.emoji} ${esc(d.title)}</strong>
                      <span style="font-size:0.7rem;color:#059669;font-weight:700;">Kauf ${d.buyCost} € → Gewinn ~+${estGain} €</span>
                    </div>
                    <button type="button" class="phone-btn primary" data-action="phone-hustle" data-mode="flip" data-id="${d.id}" ${ph.freeActionsLeft < 1 || g.privateLife.savings < d.buyCost ? 'disabled' : ''}>
                      Flip!
                    </button>
                  </div>`;
              })
              .join('')
      }
    </div>

    <div class="phone-section-title">🎯 Digitale Freelance-Aufträge (Sofort-Honorar)</div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${FREELANCE_GIGS.map((gig) => {
        const locked = ageYears < gig.minAge;
        const noRes = (gig.apCost > 0 && g.actionsLeft < gig.apCost) || (gig.freeSlotCost > 0 && ph.freeActionsLeft < gig.freeSlotCost);
        const estPay = Math.round(gig.basePay * gear.onlineMult);
        return `
          <div class="phone-card-lite" style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <strong style="font-size:0.75rem;display:block;">${gig.emoji} ${esc(gig.title)}</strong>
              <span style="font-size:0.7rem;color:var(--text-muted);">~+${estPay} € · ${gig.apCost > 0 ? '1 AP' : '0 AP (1 Handy-Slot)'}</span>
            </div>
            <button type="button" class="phone-btn" data-action="phone-hustle" data-mode="freelance" data-id="${gig.id}" ${locked || noRes ? 'disabled' : ''}>
              ${locked ? `ab ${gig.minAge}` : 'Start'}
            </button>
          </div>`;
      }).join('')}
    </div>

    <div class="phone-section-title">🧩 Eigener Digital-Shop (Passives Einkommen aufbauen · 1 AP)</div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${DIGITAL_PRODUCTS.map((prod) => {
        const owned = ph.hustle.digitalProducts.find((p) => p.id === prod.id);
        const cost = owned ? Math.round(prod.buildCost * (1 + owned.level * 0.6)) : prod.buildCost;
        return `
          <div class="phone-card-lite">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.75rem;">${prod.emoji} ${esc(prod.name)} ${owned ? `(St. ${owned.level})` : ''}</strong>
              <span style="font-size:0.7rem;font-weight:800;color:#059669;">+${owned ? Math.round(owned.monthlyIncome * gear.onlineMult) : Math.round(prod.baseMonthlyPassive * gear.onlineMult)} €/M.</span>
            </div>
            <button type="button" class="phone-btn primary" style="margin-top:5px;width:100%;" data-action="phone-hustle" data-mode="digital-product" data-id="${prod.id}" ${g.actionsLeft < 1 || g.privateLife.savings < cost ? 'disabled' : ''}>
              ${owned ? `🔼 Update veröffentlichen (-${cost} € · 1 AP)` : `🚀 Produkt bauen & launchen (-${cost} € · 1 AP)`}
            </button>
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderShopApp(g, ph, ageYears) {
  return `
    <div class="phone-section-title" style="margin-top:0;">📱 Smartphone-Modelle</div>
    <div style="display:flex;flex-direction:column;gap:7px;">
      ${PHONE_TIERS.map((t) => {
        const owned = ph.tier >= t.tier;
        const locked = ageYears < t.minAge;
        return `
          <div class="phone-card-lite">
            <div style="display:flex;justify-content:space-between;">
              <strong style="font-size:0.79rem;">${t.emoji} ${esc(t.name)}</strong>
              <span class="rank-badge">${owned ? '✅ Aktiv' : `${t.price} €`}</span>
            </div>
            <div style="font-size:0.71rem;color:var(--text-muted);margin:3px 0 6px;">${esc(t.desc)}</div>
            ${
              !owned
                ? `<button type="button" class="phone-btn primary" style="width:100%;" data-action="phone-buy" data-kind="phone" data-id="${t.tier}" ${locked || g.privateLife.savings < t.price ? 'disabled' : ''}>
                    ${locked ? `Erst ab ${t.minAge} Jahren` : `Kaufen (-${formatEUR(t.price)})`}
                  </button>`
                : ''
            }
          </div>`;
      }).join('')}
    </div>

    <div class="phone-section-title">🖥️ Zimmer- &amp; Creator-Equipment (erscheint sichtbar im Raum!)</div>
    <div style="display:flex;flex-direction:column;gap:7px;">
      ${GEAR_SHOP_ITEMS.map((it) => {
        const owned = ph.gearOwned.includes(it.id);
        return `
          <div class="phone-card-lite">
            <div style="display:flex;justify-content:space-between;">
              <strong style="font-size:0.78rem;">${it.emoji} ${esc(it.name)}</strong>
              <span class="rank-badge">${owned ? '✅ Im Raum' : `${it.price} €`}</span>
            </div>
            <div style="font-size:0.71rem;color:var(--text-muted);margin:3px 0 6px;">${esc(it.desc)}</div>
            ${
              !owned
                ? `<button type="button" class="phone-btn primary" style="width:100%;" data-action="phone-buy" data-kind="gear" data-id="${it.id}" ${g.privateLife.savings < it.price ? 'disabled' : ''}>
                    Aufstellen (-${formatEUR(it.price)})
                  </button>`
                : ''
            }
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderDepotApp(g, ph, depotSum, weather, ageYears) {
  const d = ph.depot;
  if (!d.unlocked) {
    return `
      <div class="phone-card-lite" style="text-align:center;padding:16px;">
        <div style="font-size:2rem;">🔒📈</div>
        <strong style="display:block;margin:6px 0;">Junior-Depot noch gesperrt</strong>
        <p style="font-size:0.75rem;color:var(--text-muted);">
          Unter 18 Jahren müssen deine Eltern zustimmen. Frag sie direkt in <strong>💬 FunkChat → Eltern</strong> (ab 60 % Vertrauen gibt es sogar 50 € Startgeschenk!).
        </p>
        <button type="button" class="phone-btn primary" data-action="phone-app" data-app="chat">Zu FunkChat → Eltern</button>
      </div>
    `;
  }

  const etfProfit = d.etfValue - d.etfInvested;
  return `
    <div class="phone-widget-card" style="background:linear-gradient(135deg,#312e81,#4f46e5);">
      <div style="display:flex;justify-content:space-between;font-size:0.72rem;">
        <span>📈 NeoDepot Vermögen</span>
        <span>${esc(weather.short)}</span>
      </div>
      <div style="font-size:1.3rem;font-weight:900;margin:2px 0;">${formatEUR(depotSum)}</div>
      <div style="font-size:0.72rem;">
        Letzter Monat: <strong style="color:${d.lastMonthReturnEur >= 0 ? '#6ee7b7' : '#fda4af'};">${d.lastMonthReturnEur >= 0 ? '+' : ''}${formatEUR(d.lastMonthReturnEur)}</strong>
      </div>
    </div>

    <div class="phone-card-lite" style="margin-top:8px;">
      <strong style="font-size:0.77rem;display:block;margin-bottom:5px;">🔄 Automatischer Welt-ETF-Sparplan (Zinseszins!):</strong>
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        ${[0, 25, 100, 300, 800]
          .map(
            (amt) => `
          <button type="button" class="phone-btn ${d.etfMonthlySavingsPlan === amt ? 'primary' : ''}" data-action="phone-depot" data-type="set-sparplan" data-asset="etf" data-amt="${amt}">
            ${amt === 0 ? 'Aus' : `${amt} €/M.`}
          </button>`
          )
          .join('')}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:7px;margin-top:8px;">
      <div class="phone-card-lite">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
          <strong>🌍 Welt-ETF (Basis)</strong>
          <strong>${formatEUR(d.etfValue)} <small style="color:${etfProfit >= 0 ? '#059669' : '#e11d48'};">(${etfProfit >= 0 ? '+' : ''}${formatEUR(etfProfit)})</small></strong>
        </div>
        <div style="display:flex;gap:5px;margin-top:6px;">
          <button type="button" class="phone-btn primary" data-action="phone-depot" data-type="invest" data-asset="etf" data-amt="200" ${g.privateLife.savings < 200 ? 'disabled' : ''}>+200 €</button>
          <button type="button" class="phone-btn primary" data-action="phone-depot" data-type="invest" data-asset="etf" data-amt="1000" ${g.privateLife.savings < 1000 ? 'disabled' : ''}>+1.000 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="etf" data-amt="500" ${d.etfValue <= 0 ? 'disabled' : ''}>Auszahlen</button>
        </div>
      </div>

      <div class="phone-card-lite">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
          <strong>🏦 Tagesgeld-Zinskonto</strong>
          <strong>${formatEUR(d.tagesgeld)}</strong>
        </div>
        <div style="display:flex;gap:5px;margin-top:6px;">
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="tagesgeld" data-amt="500" ${g.privateLife.savings < 500 ? 'disabled' : ''}>+500 € parken</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="tagesgeld" data-amt="0" ${d.tagesgeld <= 0 ? 'disabled' : ''}>Alles abheben</button>
        </div>
      </div>

      <div class="phone-card-lite">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
          <strong>🚀 Tech- &amp; Branchen-Aktien</strong>
          <strong>${formatEUR(d.stocksValue)}</strong>
        </div>
        <div style="display:flex;gap:5px;margin-top:6px;">
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="stocks" data-amt="300" ${g.privateLife.savings < 300 ? 'disabled' : ''}>+300 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="stocks" data-amt="1500" ${g.privateLife.savings < 1500 ? 'disabled' : ''}>+1.500 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="stocks" data-amt="0" ${d.stocksValue <= 0 ? 'disabled' : ''}>Verkaufen</button>
        </div>
      </div>

      <div class="phone-card-lite">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
          <strong>⚡ Trend-Coins (Hochrisiko!)</strong>
          <strong>${formatEUR(d.coinsValue)}</strong>
        </div>
        <div style="display:flex;gap:5px;margin-top:6px;">
          <button type="button" class="phone-btn danger" data-action="phone-depot" data-type="invest" data-asset="coins" data-amt="150" ${ageYears < 18 || g.privateLife.savings < 150 ? 'disabled' : ''}>${ageYears < 18 ? 'Ab 18 J.' : '+150 € zocken'}</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="coins" data-amt="0" ${d.coinsValue <= 0 ? 'disabled' : ''}>Cashout</button>
        </div>
      </div>
    </div>
  `;
}

function renderKiezMapApp(g, m, ph, weather, isLc) {
  const hasBigCo = !isLc || g.lifecycle.hasBigCompany;
  return `
    <div class="phone-kiez-map">
      <img src="./assets/scene_kiez_city.jpg" alt="3D Kiez-Stadtkarte" class="phone-kiez-img" loading="lazy" />
      ${
        isLc
          ? `<button type="button" class="kiez-pin" style="top:34%;left:18%;" data-action="open-view" data-view="${g.lifecycle.school.inSchool ? 'school' : 'education'}">
              ${g.lifecycle.school.inSchool ? '🎒 Schule' : '🎓 Campus'}
            </button>`
          : ''
      }
      <button type="button" class="kiez-pin" style="top:70%;left:36%;" data-action="open-view" data-view="privatelife">
        🏡 ${esc(m.priv.home.emoji)} Zuhause
      </button>
      ${
        hasBigCo
          ? `<button type="button" class="kiez-pin" style="top:20%;left:48%;" data-action="open-view" data-view="tower">
              🏛️ HQ
            </button>`
          : ''
      }
      ${
        hasBigCo && (g.isRealEstateStartup || m.pf.buildingCount > 0 || g.realEstate.devProjects.length > 0)
          ? `<button type="button" class="kiez-pin" style="top:24%;left:68%;" data-action="open-immo-hub">
              🏗️ ${m.pf.buildingCount} Häuser
            </button>`
          : ''
      }
    </div>

    <div class="phone-card-lite" style="margin-top:8px;">
      <strong style="font-size:0.77rem;display:block;">${esc(weather.name)} (noch ${ph.marketWeather.monthsLeft} M.)</strong>
      <div style="font-size:0.71rem;color:var(--text-muted);margin-top:2px;">${esc(weather.desc)}</div>
    </div>

    <div class="phone-section-title">📸 Polaroid-Erinnerungen (${ph.memories.length})</div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${ph.memories
        .slice(0, 8)
        .map(
          (mem) => `
        <div class="phone-polaroid-row">
          <span style="font-size:1.15rem;">${mem.emoji}</span>
          <div style="font-size:0.72rem;">
            <strong>${esc(mem.caption)}</strong>
            <div style="color:var(--text-muted);font-size:0.67rem;">${esc(mem.age || `Monat ${mem.month}`)}</div>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}
