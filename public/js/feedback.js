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

export async function submitFeedbackToServer(entry) {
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
}
