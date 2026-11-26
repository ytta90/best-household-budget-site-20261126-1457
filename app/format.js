// Small formatting helpers shared by every view: rupiah amounts, dates and
// percentages. No view formats a number by hand.

export function rupiah(amount) {
  const sign = amount < 0 ? '-' : '';
  const digits = String(Math.abs(Math.round(amount))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}Rp ${digits}`;
}

export function rupiahShort(amount) {
  if (amount >= 1000000) {
    const v = amount / 1000000;
    return `Rp ${Number.isInteger(v) ? v : v.toFixed(1)} jt`;
  }
  if (amount >= 1000) return `Rp ${Math.round(amount / 1000)} rb`;
  return rupiah(amount);
}

export function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${names[m - 1]} ${y}`;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
