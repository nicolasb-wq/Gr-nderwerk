// Deterministischer Seed-PRNG (Mulberry32) fuer Gruppen-Challenges (?gruppe=CODE)
export function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seedInput) {
  let state = typeof seedInput === 'number' ? seedInput >>> 0 : hashString(String(seedInput || 'STARTUP'));
  if (state === 0) state = 123456789;
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatCompactEUR(value) {
  const num = Number(value) || 0;
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1e15) {
    return `${sign}${(abs / 1e15).toLocaleString('de-DE', { maximumFractionDigits: 2 })} Brd. €`;
  }
  if (abs >= 1e12) {
    return `${sign}${(abs / 1e12).toLocaleString('de-DE', { maximumFractionDigits: 2 })} Bio. €`;
  }
  if (abs >= 1e9) {
    return `${sign}${(abs / 1e9).toLocaleString('de-DE', { maximumFractionDigits: 2 })} Mrd. €`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toLocaleString('de-DE', { maximumFractionDigits: 2 })} Mio. €`;
  }
  if (abs >= 10_000) {
    return `${sign}${Math.round(abs / 1_000).toLocaleString('de-DE')} Tsd. €`;
  }
  const rounded = Math.round(num);
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(rounded);
}

export function formatEUR(value) {
  const num = Number(value) || 0;
  if (Math.abs(num) >= 1e12) return formatCompactEUR(num);
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(Math.round(num));
}

export function formatNumber(value) {
  return new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0));
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
