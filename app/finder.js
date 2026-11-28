// Finder state for RealDeal Radar: search, category/store/discount filters,
// sorting, and the shareable hash that carries them. Filtering is pure: it
// only reads DEALS and the current control values.

import { CATEGORIES, DEALS } from './deals.js';
import { allStores, dealScore, pctOff, renderGrid, savedAmount } from './render.js';

const SORTS = {
  score: (a, b) => dealScore(b) - dealScore(a) || savedAmount(b) - savedAmount(a),
  pct: (a, b) => pctOff(b) - pctOff(a) || savedAmount(b) - savedAmount(a),
  saved: (a, b) => savedAmount(b) - savedAmount(a),
  'price-asc': (a, b) => a.sale - b.sale,
  'price-desc': (a, b) => b.sale - a.sale,
};

export function readHash() {
  const out = { q: '', cat: '', store: '', min: '0', sort: 'score', goto: '' };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return out;
  for (const part of raw.split('&')) {
    const [k, v] = part.split('=');
    if (k in out) out[k] = decodeURIComponent(v || '');
  }
  return out;
}

export function writeHash(state) {
  const parts = [];
  if (state.q) parts.push('q=' + encodeURIComponent(state.q));
  if (state.cat) parts.push('cat=' + encodeURIComponent(state.cat));
  if (state.store) parts.push('store=' + encodeURIComponent(state.store));
  if (state.min && state.min !== '0') parts.push('min=' + state.min);
  if (state.sort && state.sort !== 'score') parts.push('sort=' + state.sort);
  const next = parts.length ? '#' + parts.join('&') : '';
  if (window.location.hash !== next) history.replaceState(null, '', next || window.location.pathname);
}

export function filterDeals(state) {
  const q = state.q.trim().toLowerCase();
  const min = Number(state.min || 0);
  const list = DEALS.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (pctOff(d) < min) return false;
    if (q) {
      const hay = `${d.name} ${d.store} ${d.verdict} ${d.evidence}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return list.sort(SORTS[state.sort] || SORTS.score);
}

export function initFinder(els) {
  const { qEl, catEl, storeEl, minEl, sortEl, resetEl, gridEl, countEl, emptyEl } = els;

  for (const c of CATEGORIES) {
    const o = document.createElement('option');
    o.value = c.id;
    o.textContent = c.label;
    catEl.appendChild(o);
  }
  for (const s of allStores()) {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    storeEl.appendChild(o);
  }

  const state = readHash();
  qEl.value = state.q;
  catEl.value = state.cat;
  storeEl.value = state.store;
  minEl.value = state.min;
  sortEl.value = state.sort;

  function apply() {
    state.q = qEl.value;
    state.cat = catEl.value;
    state.store = storeEl.value;
    state.min = minEl.value;
    state.sort = sortEl.value;
    writeHash(state);
    renderGrid(filterDeals(state), gridEl, countEl, emptyEl);
  }

  qEl.addEventListener('input', apply);
  catEl.addEventListener('change', apply);
  storeEl.addEventListener('change', apply);
  minEl.addEventListener('change', apply);
  sortEl.addEventListener('change', apply);
  resetEl.addEventListener('click', () => {
    qEl.value = '';
    catEl.value = '';
    storeEl.value = '';
    minEl.value = '0';
    sortEl.value = 'score';
    apply();
  });

  apply();
  return state;
}
