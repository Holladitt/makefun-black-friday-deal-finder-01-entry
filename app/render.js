// Rendering for RealDeal Radar: turns deal data into HTML. No state lives here;
// finder.js owns the filter state and calls these renderers.

import { CATEGORIES, COMPARE, DEALS, META } from './deals.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

// Discount percent, always computed from the two prices so it can never drift.
export function pctOff(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}

export function savedAmount(d) {
  return d.was - d.sale;
}

const VERDICT_BONUS = { 'NEW LOW': 20, 'STRONG DEAL': 10, 'ROUTINE SALE': 0, INFLATED: -20 };

// Deal score 0-99: discount plus a verdict bonus. Drives "Best deal first".
export function dealScore(d) {
  const s = pctOff(d) + VERDICT_BONUS[d.verdict];
  return Math.max(5, Math.min(99, s));
}

export function verdictClass(v) {
  return 'verdict-' + verdictKey(v);
}

export function verdictKey(v) {
  if (v === 'NEW LOW') return 'newlow';
  if (v === 'STRONG DEAL') return 'strong';
  if (v === 'ROUTINE SALE') return 'routine';
  return 'inflated';
}

export function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function allStores() {
  return [...new Set(DEALS.map((d) => d.store))].sort();
}

export function newLowCount() {
  return DEALS.filter((d) => d.verdict === 'NEW LOW').length;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function dealCard(d) {
  const pct = pctOff(d);
  const ends = d.ends ? `<p class="ends">${escapeHtml(d.ends)}</p>` : '';
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
      <span class="off">${pct}% OFF</span>
    </div>
    <h3>${escapeHtml(d.name)}</h3>
    <p class="store">${escapeHtml(d.store)} · ${escapeHtml(categoryLabel(d.cat))}</p>
    <p class="price-row"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="saved">Save ${money(savedAmount(d))}</span></p>
    <p class="evidence"><strong>Why it counts:</strong> ${escapeHtml(d.evidence)}</p>
    <p class="checked">Checked ${META.checkedAt} · Source: ${escapeHtml(d.src)}</p>
    <a class="shop" href="${escapeHtml(d.url)}" target="_blank" rel="noopener">View at ${escapeHtml(d.store)} →</a>
    ${ends}
  </article>`;
}

export function renderGrid(list, gridEl, countEl, emptyEl) {
  gridEl.innerHTML = list.map(dealCard).join('');
  const total = DEALS.length;
  countEl.textContent = list.length === total
    ? `Showing all ${total} deals — sorted by best deal first.`
    : `Showing ${list.length} of ${total} deals.`;
  emptyEl.hidden = list.length !== 0;
  gridEl.hidden = list.length === 0;
}

export function renderBestStrip(el) {
  const top = [...DEALS].sort((a, b) => dealScore(b) - dealScore(a) || savedAmount(b) - savedAmount(a)).slice(0, 10);
  el.innerHTML = top.map((d, i) => `<li class="best-card">
    <span class="best-rank">#${i + 1}</span>
    <h3>${escapeHtml(d.name)}</h3>
    <div><span class="best-price">${money(d.sale)}</span><span class="best-was">${money(d.was)}</span></div>
    <p class="best-meta"><span class="v v-${verdictKey(d.verdict)}">${d.verdict}</span> · ${pctOff(d)}% off · ${escapeHtml(d.store)}</p>
  </li>`).join('');
}

export function renderCompare(el) {
  el.innerHTML = COMPARE.map((group) => {
    const rows = [...group.rows].sort((a, b) => a.price - b.price);
    const best = rows[0].price;
    const body = rows.map((r, i) => {
      const diff = r.price - best;
      const diffText = diff === 0 ? 'cheapest' : `+${money(diff)} more`;
      return `<tr class="${i === 0 ? 'best-row' : ''}"><th scope="row"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.store)}</a></th><td>${money(r.price)}</td><td class="diff">${diffText}</td></tr>`;
    }).join('');
    const spread = rows[rows.length - 1].price - best;
    return `<div class="compare-box">
      <h3>${escapeHtml(group.product)}</h3>
      <table><thead><tr><th>Store</th><th>Price</th><th>vs cheapest</th></tr></thead><tbody>${body}</tbody></table>
      <p class="compare-note">${spread > 0 ? `Buying at the cheapest store saves ${money(spread)} on this product.` : 'Every store charges the same — buy wherever is most convenient.'}</p>
    </div>`;
  }).join('');
}

export function renderStats(dealsEl, storesEl, newLowEl) {
  dealsEl.textContent = `${DEALS.length} deals`;
  storesEl.textContent = `${allStores().length} stores`;
  newLowEl.textContent = `${newLowCount()} new lows`;
}

export function renderMethod(checkedEl, endsEl) {
  checkedEl.textContent = META.checkedNote;
  endsEl.textContent = META.saleEnds;
}
