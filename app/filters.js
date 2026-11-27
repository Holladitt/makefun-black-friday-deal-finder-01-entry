// Pure deal filtering and sorting logic for the finder.
// No DOM here: main.js owns the page, render.js owns the markup.
// Keeping the rules in one testable module means the list a shopper
// sees is exactly what these functions return.

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savings(deal) {
  return Math.max(0, +(deal.was - deal.sale).toFixed(2));
}

// Verdict strength, strongest first, for the "best deals first" sort.
export const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

export function verdictLabel(verdict) {
  if (verdict === "new-low") return "NEW LOW";
  if (verdict === "strong") return "STRONG PRICE";
  if (verdict === "routine") return "ROUTINE SALE";
  return "INFLATED LIST";
}

export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  const min = Number(state.min || 0);
  return deals.filter((deal) => {
    if (state.cat && state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store && state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < min) return false;
    if (state.hideWeak && (deal.verdict === "routine" || deal.verdict === "inflated")) return false;
    if (q) {
      const hay = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "savings") {
    list.sort((a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a));
  } else if (sort === "price-asc") {
    list.sort((a, b) => a.sale - b.sale || discountPct(b) - discountPct(a));
  } else if (sort === "price-desc") {
    list.sort((a, b) => b.sale - a.sale || discountPct(b) - discountPct(a));
  } else if (sort === "verdict") {
    list.sort(
      (a, b) =>
        VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
        discountPct(b) - discountPct(a),
    );
  } else {
    // Default: biggest discount first.
    list.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  }
  return list;
}
