// v21.0: Feedback, Anregungen & Erweiterungs-Vorschläge (lokal, Server-API & itch.io-kompatibel)

export const FEEDBACK_STORAGE_KEY = 'gruenderwerk_feedback_v1';

export const FEEDBACK_CATEGORIES = [
  { id: 'extension', icon: '🚀', label: 'Erweiterungs-Vorschlag', hint: 'Neue Branchen, Features, Mechaniken oder Spielmodi' },
  { id: 'suggestion', icon: '💡', label: 'Anregung / Verbesserung', hint: 'Balancing, Bedienung, Grafik oder neue Events' },
  { id: 'bug', icon: '🐛', label: 'Fehler / Bug melden', hint: 'Etwas hat nicht funktioniert oder sah komisch aus' },
  { id: 'praise', icon: '⭐', label: 'Lob & Bewertung', hint: 'Was dir an GründerWerk besonders gut gefällt' }
];

export function loadSubmittedFeedback() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveFeedbackEntry(entry) {
  const clean = {
    id: `fb_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
    createdAt: new Date().toISOString(),
    category: FEEDBACK_CATEGORIES.some((c) => c.id === entry?.category) ? entry.category : 'extension',
    rating: Math.max(1, Math.min(5, Math.round(Number(entry?.rating) || 5))),
    author: String(entry?.author || 'Anonym').trim().slice(0, 40) || 'Anonym',
    text: String(entry?.text || '').trim().slice(0, 1500),
    version: String(entry?.version || '21.0.0'),
    context: String(entry?.context || '').slice(0, 120)
  };
  if (clean.text.length < 4) {
    return { ok: false, message: 'Bitte schreibe mindestens ein paar Worte zu deiner Idee oder deinem Feedback!' };
  }
  try {
    const list = loadSubmittedFeedback();
    list.unshift(clean);
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    // ignore storage errors in restricted iframes
  }
  return { ok: true, entry: clean, message: '🙏 Vielen Dank! Dein Feedback wurde gespeichert!' };
}

export function formatFeedbackText(entry) {
  const cat = FEEDBACK_CATEGORIES.find((c) => c.id === entry.category) || FEEDBACK_CATEGORIES[0];
  const stars = '⭐'.repeat(entry.rating || 5);
  return [
    `🏛️ GründerWerk Feedback (v${entry.version})`,
    `Kategorie: ${cat.icon} ${cat.label}`,
    `Bewertung: ${stars} (${entry.rating}/5)`,
    `Von: ${entry.author}`,
    entry.context ? `Spielstand: ${entry.context}` : '',
    `---`,
    entry.text
  ].filter(Boolean).join('\n');
}

export const GOOGLE_FORM_CONFIG = {
  formId: '1FAIpQLScBm4cC1nOa3gQsQ2elhJebWkaYeabIikjGymRU2Kit8Z1Dtw',
  fields: {
    category: 'entry.2062898858',
    rating: 'entry.1809257891',
    author: 'entry.1065446495',
    text: 'entry.1452277542',
    version: 'entry.169215574',
    context: 'entry.809816665'
  }
};

function buildGoogleFormParams(entry) {
  const cat = FEEDBACK_CATEGORIES.find((c) => c.id === entry.category) || FEEDBACK_CATEGORIES[0];
  const f = GOOGLE_FORM_CONFIG.fields;
  const params = new URLSearchParams();
  params.set(f.category, `${cat.icon} ${cat.label}`);
  params.set(f.rating, `${entry.rating || 5}/5`);
  params.set(f.author, entry.author || 'Anonym');
  params.set(f.text, entry.text || '');
  params.set(f.version, entry.version || '21.0.0');
  params.set(f.context, entry.context || 'Startbildschirm');
  return params;
}

export function buildGoogleFormPrefillUrl(entry) {
  const params = buildGoogleFormParams(entry);
  params.set('usp', 'pp_url');
  return `https://docs.google.com/forms/d/e/${GOOGLE_FORM_CONFIG.formId}/viewform?${params.toString()}`;
}

export async function submitFeedbackToGoogleForm(entry) {
  if (typeof fetch !== 'function') return false;
  try {
    const url = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_CONFIG.formId}/formResponse`;
    const body = buildGoogleFormParams(entry).toString();
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body
    });
    return true;
  } catch {
    return false;
  }
}

export async function submitFeedbackToServer(entry) {
  const [googleSent, serverSent] = await Promise.all([
    submitFeedbackToGoogleForm(entry),
    (async () => {
      try {
        const res = await fetch('./api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry)
        });
        return res.ok;
      } catch {
        return false;
      }
    })()
  ]);
  return { googleSent, serverSent, ok: googleSent || serverSent };
}

