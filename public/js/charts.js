import { formatCompactEUR } from './prng.js';

export function renderCapTablePieSVG(capTable) {
  const slices = [
    { label: 'Dein Gründer-Anteil 🎨', pct: capTable.founderPct, color: '#5b4cf5' },
    ...(capTable.esopPct > 0
      ? [{ label: 'Mitarbeiter-Pool (ESOP) 🤝', pct: capTable.esopPct, color: '#f59e0b' }]
      : []),
    ...(capTable.publicFloatPct > 0
      ? [{ label: 'Börsen-Streubesitz 🔔', pct: capTable.publicFloatPct, color: '#0ea5e9' }]
      : []),
    ...capTable.investors.map((inv, idx) => ({
      label: `${inv.name} ${inv.emoji}`,
      pct: inv.pct,
      color: ['#10b981', '#ec4899', '#8b5cf6'][idx % 3]
    }))
  ].filter((s) => s.pct > 0.05);

  const cx = 78;
  const cy = 78;
  const r = 66;
  let angle = -Math.PI / 2;

  const paths =
    slices.length === 1
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${slices[0].color}" stroke="#ffffff" stroke-width="2.5" />`
      : slices
          .map((s) => {
            const sweep = (s.pct / 100) * Math.PI * 2;
            const x1 = cx + r * Math.cos(angle);
            const y1 = cy + r * Math.sin(angle);
            angle += sweep;
            const x2 = cx + r * Math.cos(angle);
            const y2 = cy + r * Math.sin(angle);
            const largeArc = sweep > Math.PI ? 1 : 0;
            return `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${s.color}" stroke="#ffffff" stroke-width="2.5" />`;
          })
          .join('');

  return `
    <div class="pie-wrap">
      <svg viewBox="0 0 156 156" width="142" height="142" aria-label="Gesellschafter-Struktur">
        ${paths}
      </svg>
      <div class="pie-legend">
        ${slices
          .map(
            (s) => `
          <div class="pie-legend-row">
            <span class="pie-dot" style="background:${s.color}"></span>
            <span class="pie-lbl">${s.label}</span>
            <strong>${s.pct.toFixed(1).replace('.', ',')} %</strong>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderHistoryChartSVG(history, series, { width = 440, height = 160 } = {}) {
  if (!history || history.length === 0) return '';
  const padL = 54;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const vals = [];
  series.forEach((s) => history.forEach((h) => vals.push(Number(h[s.key]) || 0)));
  const minVal = Math.min(0, ...vals);
  const maxVal = Math.max(100, ...vals) * 1.1;
  const span = Math.max(1, maxVal - minVal);

  const xFor = (i) => (history.length === 1 ? padL + plotW / 2 : padL + (i / (history.length - 1)) * plotW);
  const yFor = (v) => padT + plotH - ((v - minVal) / span) * plotH;

  const grids = [0, 0.5, 1]
    .map((t) => {
      const val = minVal + span * t;
      const y = yFor(val);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10">${formatCompactEUR(val)}</text>
      `;
    })
    .join('');

  const lines = series
    .map((s) => {
      const pts = history.map((h, i) => `${xFor(i).toFixed(1)},${yFor(Number(h[s.key]) || 0).toFixed(1)}`);
      const last = history[history.length - 1];
      return `
        <polyline fill="none" stroke="${s.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}" />
        <circle cx="${xFor(history.length - 1).toFixed(1)}" cy="${yFor(Number(last[s.key]) || 0).toFixed(1)}" r="4.5" fill="${s.color}" />
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Wertentwicklung">
      ${grids}
      ${lines}
    </svg>
  `;
}
