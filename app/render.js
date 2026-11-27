// Markup for the finder: deal cards, the list page and the detail page.
// All text comes from data.js (our own checked deals) or from the
// shopper's own filter state, so nothing here can inject markup:
// user-typed search text is escaped before it is echoed.

import { discountPct, savings, verdictLabel } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function verdictPill(deal) {
  return `<span class="pill pill-${deal.verdict}">${verdictLabel(deal.verdict)}</span>`;
}

function compareLine(deal) {
  if (!deal.alsoAt || !deal.alsoAt.length) return "";
  const rows = deal.alsoAt
    .map(
      (o) =>
        `<a class="also" href="${o.url}" target="_blank" rel="noopener">Also at ${escapeHtml(o.store)}: <b>${money(o.sale)}</b></a>`,
    )
    .join(" ");
  return `<p class="also-row">${rows}</p>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="cat">${escapeHtml(deal.category)}</span>
      <span class="off">-${pct}%</span>
    </div>
    <h3 class="name"><a href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <p class="prices"><span class="sale">${money(deal.sale)}</span>
      <s class="was">${money(deal.was)}</s>
      <span class="save">save ${money(savings(deal))}</span></p>
    <p class="verdict">${verdictPill(deal)} <span class="note">${escapeHtml(deal.note)}</span></p>
    ${compareLine(deal)}
    <p class="meta">Checked ${escapeHtml(deal.checked)} · Source: ${escapeHtml(deal.source)}</p>
    <a class="cta" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &#8599;</a>
  </article>`;
}

export function renderList(deals, total, state) {
  const cards = deals.map(dealCard).join("\n");
  const shown = deals.length;
  const qNote = state.q ? ` for &ldquo;${escapeHtml(state.q)}&rdquo;` : "";
  return `<section class="list-head">
      <p class="count">Showing <b>${shown}</b> of <b>${total}</b> deals${qNote}</p>
    </section>
    <section class="grid">
      ${cards || `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`}
    </section>`;
}

export function renderDetail(deal) {
  const pct = discountPct(deal);
  const compareRows = (deal.alsoAt || [])
    .map(
      (o) =>
        `<tr><td>${escapeHtml(o.store)}</td><td>${money(o.sale)}</td><td><a href="${o.url}" target="_blank" rel="noopener">View &#8599;</a></td></tr>`,
    )
    .join("");
  const compareTable = compareRows
    ? `<h2>Same product, other stores</h2>
      <table class="compare"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead>
      <tbody>
        <tr><td>${escapeHtml(deal.store)}</td><td><b>${money(deal.sale)}</b></td><td><a href="${deal.url}" target="_blank" rel="noopener">View &#8599;</a></td></tr>
        ${compareRows}
      </tbody></table>`
    : "";
  return `<section class="detail">
    <p class="back"><a href="#/list">&larr; Back to all deals</a></p>
    <div class="detail-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="cat">${escapeHtml(deal.category)}</span>
      <span class="off">-${pct}%</span>
    </div>
    <h2 class="detail-name">${escapeHtml(deal.name)}</h2>
    <p class="prices big"><span class="sale">${money(deal.sale)}</span>
      <s class="was">${money(deal.was)}</s>
      <span class="save">you save ${money(savings(deal))} (${pct}% off)</span></p>
    <p class="verdict">${verdictPill(deal)} <span class="note">${escapeHtml(deal.note)}</span></p>
    <p class="meta">Price checked ${escapeHtml(deal.checked)} · Read in ${escapeHtml(deal.source)}'s Black Friday roundup, which names this store and price.</p>
    <p><a class="cta big" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &#8599;</a></p>
    ${compareTable}
    <h2>How to judge this deal</h2>
    <ul class="tips">
      <li>Check the price at checkout before you pay — Black Friday prices move during the day.</li>
      <li>The discount is computed from the two prices above, so it always adds up.</li>
      <li>The verdict above says whether the sale price is a real low or mostly a high list price.</li>
    </ul>
  </section>`;
}
