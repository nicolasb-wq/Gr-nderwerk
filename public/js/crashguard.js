// CrashGuard & Freeze-Watchdog (v13.1):
// Fängt Laufzeitfehler, Promise-Rejections und UI-Hänger (>4s) ab,
// protokolliert sie lokal + auf dem Server (/api/crash-report) und verhindert weiße Bildschirme.

const CRASH_LOG_KEY = 'gruenderwerk_crash_log_v1';

export function getCrashLog() {
  try {
    const arr = JSON.parse(localStorage.getItem(CRASH_LOG_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function clearCrashLog() {
  try { localStorage.removeItem(CRASH_LOG_KEY); } catch {}
}

export function recordCrashReport(entry) {
  const full = {
    at: new Date().toISOString(),
    kind: entry.kind || 'error',
    version: entry.version || '13.1.0',
    screen: entry.screen || '',
    view: entry.view || '',
    action: entry.action || '',
    message: String(entry.message || 'Unbekannter Fehler').slice(0, 400),
    stack: String(entry.stack || '').slice(0, 1200)
  };
  try {
    const arr = getCrashLog();
    arr.unshift(full);
    localStorage.setItem(CRASH_LOG_KEY, JSON.stringify(arr.slice(0, 25)));
  } catch {
    // ignore storage errors
  }
  // An lokalen Server senden (falls aktiv), ohne selbst Fehler zu werfen
  try {
    if (typeof fetch === 'function') {
      fetch('./api/crash-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(full)
      }).catch(() => {});
    }
  } catch {
    // ignore
  }
  return full;
}

export function formatCrashReportForChat(report) {
  if (!report) return 'Keine Abstürze protokolliert.';
  return [
    '🚨 GründerWerk Absturz-/Hänger-Bericht',
    `Zeit: ${report.at} · Version: v${report.version} · Typ: ${report.kind}`,
    `Ort: screen=${report.screen || '-'} view=${report.view || '-'} action=${report.action || '-'}`,
    `Fehler: ${report.message}`,
    report.stack ? `Stack:\n${report.stack.split('\n').slice(0, 5).join('\n')}` : ''
  ].filter(Boolean).join('\n');
}

export function installCrashGuard({ getContext, onCrash }) {
  if (typeof window === 'undefined') return;

  const handle = (kind, message, stack = '', action = '') => {
    const ctx = (getContext ? getContext() : {}) || {};
    const rep = recordCrashReport({ kind, message, stack, action, ...ctx });
    if (onCrash) onCrash(rep);
  };

  window.addEventListener('error', (ev) => {
    handle('window-error', ev.message || String(ev.error || 'JS-Fehler'), ev.error?.stack || `${ev.filename}:${ev.lineno}`);
  });

  window.addEventListener('unhandledrejection', (ev) => {
    const r = ev.reason;
    handle('promise-rejection', r?.message || String(r || 'Promise-Fehler'), r?.stack || '');
  });

  // Freeze-Watchdog: Prüft alle 2 Sekunden auf echte Haupt-Thread-Hänger (>6s),
  // ignoriert aber Tab-Wechsel, Hintergrund-Drosselung und Energiesparmodus zuverlässig!
  let lastBeat = Date.now();
  let resumeGraceUntil = 0;
  const resetWatchdog = () => {
    lastBeat = Date.now();
    resumeGraceUntil = lastBeat + 3500;
  };
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', resetWatchdog);
  }
  window.addEventListener('focus', resetWatchdog);
  window.addEventListener('blur', resetWatchdog);
  window.addEventListener('pageshow', resetWatchdog);

  setInterval(() => {
    const now = Date.now();
    const gap = now - lastBeat;
    lastBeat = now;
    const isVisibleAndFocused =
      typeof document !== 'undefined' &&
      document.visibilityState === 'visible' &&
      (typeof document.hasFocus !== 'function' || document.hasFocus());
    if (isVisibleAndFocused && now > resumeGraceUntil && gap > 6000) {
      handle('freeze-detected', `Spiel-Oberfläche war ${Math.round(gap / 1000)} Sekunden blockiert`, '');
    }
  }, 2000);
}

