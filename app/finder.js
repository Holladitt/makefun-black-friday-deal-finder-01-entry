// finder.js — the pure deal math: discount, verdict rank, filtering, sorting.
// No DOM here, so every rule can be checked without a browser.

import { DEALS, VERDICTS } from './deals.js';

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saveAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function verdictRank(deal) {
  return VERDICTS[deal.verdict].rank;
}

// Default order: strongest verdict first, then biggest discount,
// then biggest dollar saving. This is what "best deals first" means.
export function sortDeals(list, mode) {
  const arr = [...list];
  if (mode === 'discount') {
    arr.sort((a, b) => discountPct(b) - discountPct(a) || verdictRank(a) - verdictRank(b));
  } else if (mode === 'saving') {
    arr.sort((a, b) => saveAmount(b) - saveAmount(a) || discountPct(b) - discountPct(a));
  } else if (mode === 'price-low') {
    arr.sort((a, b) => a.sale - b.sale || discountPct(b) - discountPct(a));
  } else if (mode === 'price-high') {
    arr.sort((a, b) => b.sale - a.sale || discountPct(b) - discountPct(a));
  } else {
    // 'best' — the default.
    arr.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a));
  }
  return arr;
}

export function filterDeals(list, state) {
  const q = (state.q || '').trim().toLowerCase();
  return list.filter((d) => {
    if (state.verdict && d.verdict !== state.verdict) return false;
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.minPct && discountPct(d) < Number(state.minPct)) return false;
    if (q && !(d.name + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
}

// Same product sold at more than one store, grouped for the compare strip.
export function sameProductGroups(list) {
  const byName = new Map();
  for (const d of list) {
    if (!byName.has(d.name)) byName.set(d.name, []);
    byName.get(d.name).push(d);
  }
  return [...byName.values()].filter((g) => g.length > 1).map((g) => sortDeals(g, 'price-low'));
}

export function stats(list) {
  const total = DEALS.length;
  const shown = list.length;
  const lows = DEALS.filter((d) => d.verdict === 'low').length;
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const saved = DEALS.reduce((a, d) => a + saveAmount(d), 0);
  return { total, shown, lows, stores, saved };
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
