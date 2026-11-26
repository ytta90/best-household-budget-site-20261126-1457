// Charts drawn as inline SVG from the household's own figures, so they need no
// library and no network: a monthly income-versus-spending bar chart and a
// spending-by-category donut. Both return an SVG string the views drop in place.

import { rupiahShort } from './format.js';

const PALETTE = ['#1d6b4a', '#d99a2b', '#3d7ea6', '#b4552d', '#6a4f9e', '#4a9e8f', '#8a6d3b'];

export function monthBars(months) {
  const width = 640;
  const height = 260;
  const padLeft = 8;
  const padBottom = 26;
  const padTop = 26;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const slot = (width - padLeft) / months.length;
  const barW = Math.min(30, slot / 3);
  let bars = '';
  months.forEach((m, i) => {
    const x = padLeft + i * slot + slot / 2;
    const incomeH = ((height - padTop - padBottom) * m.income) / max;
    const spentH = ((height - padTop - padBottom) * m.spent) / max;
    bars += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(height - padBottom - incomeH).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="3" fill="#1d6b4a"><title>Income ${m.label}: ${rupiahShort(m.income)}</title></rect>`;
    bars += `<rect x="${(x + 3).toFixed(1)}" y="${(height - padBottom - spentH).toFixed(1)}" width="${barW}" height="${spentH.toFixed(1)}" rx="3" fill="#d99a2b"><title>Spent ${m.label}: ${rupiahShort(m.spent)}</title></rect>`;
    bars += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#5c5546">${m.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly income and spending, June to November 2026" class="chart">${bars}</svg>`;
}

export function categoryDonut(categories) {
  const total = categories.reduce((sum, c) => sum + c.spent, 0);
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = 88;
  const thick = 34;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  let slices = '';
  let legend = '';
  categories.forEach((c, i) => {
    const share = c.spent / total;
    const len = share * circumference;
    slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="${thick}" stroke-dasharray="${len.toFixed(1)} ${(circumference - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    legend += `<li><span class="dot" style="background:${PALETTE[i % PALETTE.length]}"></span>${c.name} — ${rupiahShort(c.spent)} (${Math.round(share * 100)}%)</li>`;
  });
  const svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee7d8" stroke-width="${thick}" />${slices}<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="15" font-weight="700" fill="#2e2a22">Total spent</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="14" fill="#5c5546">${rupiahShort(total)}</text></svg>`;
  return `<div class="donut-wrap">${svg}<ul class="legend">${legend}</ul></div>`;
}
