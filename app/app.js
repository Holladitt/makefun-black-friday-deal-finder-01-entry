// app.js — wires the page: reads the controls, filters and sorts the deals,
// keeps the filter state in the URL hash so a filtered view is a real page,
// and routes #/deal/<id> to the detail view.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE } from './deals.js';
import { filterDeals, sortDeals, stats } from './finder.js';
import { renderList, renderStats, renderLegend, renderCompare } from './cards.js';
import { renderDetail } from './detail.js';

const $ = (id) => document.getElementById(id);

const state = { q: '', cat: '', store: '', minPct: '', sort: 'best', verdict: '' };

function readStateFromHash() {
  const raw = location.hash.startsWith('#/') ? location.hash.slice(2) : location.hash.slice(1);
  const params = new URLSearchParams(raw.startsWith('?') ? raw.slice(1) : raw);
  state.q = params.get('q') || '';
  state.cat = params.get('cat') || '';
  state.store = params.get('store') || '';
  state.minPct = params.get('min') || '';
  state.sort = params.get('sort') || 'best';
  state.verdict = params.get('verdict') || '';
}

function writeStateToHash() {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat) params.set('cat', state.cat);
  if (state.store) params.set('store', state.store);
  if (state.minPct) params.set('min', state.minPct);
  if (state.sort && state.sort !== 'best') params.set('sort', state.sort);
  if (state.verdict) params.set('verdict', state.verdict);
  const next = params.toString() ? '#/?' + params.toString() : '#/';
  if (location.hash !== next) history.replaceState(null, '', next);
}

function syncControls() {
  $('search').value = state.q;
  $('cat').value = state.cat;
  $('store').value = state.store;
  $('minpct').value = state.minPct;
  $('sort').value = state.sort;
  document.querySelectorAll('.legend-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.verdict === state.verdict);
  });
}

function countsByVerdict() {
  const c = { low: 0, strong: 0, routine: 0 };
  for (const d of DEALS) c[d.verdict]++;
  return c;
}

function render() {
  const dealMatch = location.hash.match(/^#\/deal\/([\w-]+)/);
  const listEl = $('list');
  const detailEl = $('detail');
  const compareEl = $('compare');
  if (dealMatch) {
    $('finder').hidden = true;
    detailEl.hidden = false;
    compareEl.innerHTML = '';
    renderDetail(detailEl, dealMatch[1]);
    window.scrollTo(0, 0);
    return;
  }
  detailEl.hidden = true;
  detailEl.innerHTML = '';
  $('finder').hidden = false;
  const filtered = filterDeals(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  renderList(listEl, sorted);
  renderStats($('stats'), { ...stats(DEALS), shown: sorted.length });
  renderCompare(compareEl, filtered);
  $('count').textContent = `${sorted.length} of ${DEALS.length} deals`;
  writeStateToHash();
}

function fillSelects() {
  const cat = $('cat');
  for (const c of CATEGORIES) {
    const o = document.createElement('option');
    o.value = c.id;
    o.textContent = c.label;
    cat.appendChild(o);
  }
  const store = $('store');
  for (const s of STORES) {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    store.appendChild(o);
  }
}

function init() {
  document.getElementById('checked-date').textContent = CHECKED_DATE;
  fillSelects();
  renderLegend($('legend'), countsByVerdict());
  readStateFromHash();
  syncControls();
  $('search').addEventListener('input', (e) => { state.q = e.target.value; render(); });
  $('cat').addEventListener('change', (e) => { state.cat = e.target.value; render(); });
  $('store').addEventListener('change', (e) => { state.store = e.target.value; render(); });
  $('minpct').addEventListener('change', (e) => { state.minPct = e.target.value; render(); });
  $('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('legend').addEventListener('click', (e) => {
    const chip = e.target.closest('.legend-chip');
    if (!chip) return;
    state.verdict = state.verdict === chip.dataset.verdict ? '' : chip.dataset.verdict;
    syncControls();
    render();
  });
  $('clear').addEventListener('click', () => {
    Object.assign(state, { q: '', cat: '', store: '', minPct: '', sort: 'best', verdict: '' });
    syncControls();
    render();
  });
  window.addEventListener('hashchange', () => { readStateFromHash(); syncControls(); render(); });
  render();
}

init();
