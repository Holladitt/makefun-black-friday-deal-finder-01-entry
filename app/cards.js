// cards.js — turns a filtered deal list into HTML cards, the stats strip,
// the verdict legend and the same-product compare strip. No data lives here.

import { CHECKED_DATE, VERDICTS } from './deals.js';
import { discountPct, saveAmount, money, sameProductGroups } from './finder.js';

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="badge v-${deal.verdict}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const code = deal.code
    ? `<p class="code">Code <b>${deal.code}</b> at checkout</p>`
    : '';
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">${verdictBadge(deal)}<span class="pct">-${pct}%</span></div>
    <h3><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="store">${deal.store}</p>
    <p class="price"><span class="sale">${money(deal.sale)}</span> <s>${money(deal.usual)}</s> <span class="save">save ${money(saveAmount(deal))}</span></p>
    <p class="evidence">${deal.evidence}</p>
    ${code}
    <p class="meta">Price read ${CHECKED_DATE} · Source: ${deal.source}</p>
    <div class="card-actions">
      <a class="buy" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} →</a>
      <a class="details" href="#/deal/${deal.id}">Why this is a deal</a>
    </div>
  </article>`;
}

export function renderList(el, list) {
  if (!list.length) {
    el.innerHTML = `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
    return;
  }
  el.innerHTML = list.map(dealCard).join('');
}

export function renderStats(el, s) {
  el.innerHTML = `<div class="stat"><b>${s.total}</b><span>checked deals</span></div>
    <div class="stat"><b>${s.lows}</b><span>new lows</span></div>
    <div class="stat"><b>${s.stores}</b><span>stores</span></div>
    <div class="stat"><b>${money(s.saved)}</b><span>total savings if you bought one of each</span></div>
    <div class="stat"><b>${s.shown}</b><span>shown now</span></div>`;
}

export function renderLegend(el, counts) {
  el.innerHTML = Object.entries(VERDICTS)
    .map(([key, v]) => `<button class="legend-chip v-${key}" data-verdict="${key}">${v.label} · ${counts[key] || 0}</button>`)
    .join('') +
    `<span class="legend-note">INFLATED · 0 listed — “was” prices that did not check out were left out, not published.</span>`;
}

export function renderCompare(el, list) {
  const groups = sameProductGroups(list);
  if (!groups.length) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `<h2>Same product, compared across stores</h2>` + groups.map((g) => {
    const rows = g.map((d) => `<tr><td>${d.store}</td><td class="num">${money(d.sale)}</td><td class="num">-${discountPct(d)}%</td><td>${VERDICTS[d.verdict].label}</td><td><a href="${d.link}" target="_blank" rel="noopener">View →</a></td></tr>`).join('');
    return `<div class="compare"><h3>${g[0].name} <span class="usual-note">(usual ${money(g[0].usual)})</span></h3>
      <table><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>Verdict</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join('');
}
