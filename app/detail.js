// detail.js — the per-deal page, reached at #/deal/<id>. It shows the full
// evidence for one deal and, when the same product is sold elsewhere, the
// cross-store comparison. Nothing here fetches anything.

import { DEALS, CHECKED_DATE, VERDICTS } from './deals.js';
import { discountPct, saveAmount, money, sameProductGroups } from './finder.js';

export function renderDetail(el, id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    el.innerHTML = `<p class="empty">That deal is not on the list. <a href="#/">Back to all deals</a></p>`;
    return;
  }
  const pct = discountPct(deal);
  const group = sameProductGroups(DEALS).find((g) => g.some((d) => d.id === id));
  const compare = group
    ? `<h3>Same product at other stores</h3><table><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>Verdict</th><th></th></tr></thead><tbody>` +
      group.map((d) => `<tr${d.id === id ? ' class="here"' : ''}><td>${d.store}</td><td class="num">${money(d.sale)}</td><td class="num">-${discountPct(d)}%</td><td>${VERDICTS[d.verdict].label}</td><td><a href="${d.link}" target="_blank" rel="noopener">View →</a></td></tr>`).join('') +
      `</tbody></table>`
    : '';
  const code = deal.code
    ? `<p class="code big">Promo code: <b>${deal.code}</b> — enter it at ${deal.store} checkout.</p>`
    : '';
  el.innerHTML = `<article class="detail">
    <p class="back"><a href="#/">← All ${DEALS.length} deals</a></p>
    <div class="card-top"><span class="badge v-${deal.verdict}">${VERDICTS[deal.verdict].label}</span><span class="pct">-${pct}%</span></div>
    <h2>${deal.name}</h2>
    <p class="store">${deal.store}</p>
    <p class="price big"><span class="sale">${money(deal.sale)}</span> <s>${money(deal.usual)}</s> <span class="save">you save ${money(saveAmount(deal))}</span></p>
    <h3>Why this is a deal</h3>
    <p>${deal.evidence}</p>
    <p>The ${pct}% discount is the arithmetic of the two prices above: ${money(deal.usual)} minus ${money(deal.sale)} is ${money(saveAmount(deal))}.</p>
    ${code}
    <h3>Where the price was read</h3>
    <p>Price read on ${CHECKED_DATE} at ${deal.store}, via ${deal.source}. The store link below opens the product at ${deal.store} — prices can change, so check it there before you buy.</p>
    <p><a class="buy big" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} →</a></p>
    ${compare}
  </article>`;
}
