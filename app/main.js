// Page wiring for the finder: reads the filter state from the URL
// hash, renders the list or one deal's detail page, and keeps the
// controls in sync. The hash is the single source of truth, so a
// filtered view is a link a shopper can share or bookmark.

import { DEALS, STORES, CATEGORIES, CHECKED_DAY } from "./data.js";
import { applyFilters, sortDeals, discountPct, savings } from "./filters.js";
import { renderList, renderDetail, money } from "./render.js";

const view = document.getElementById("view");
const searchInput = document.getElementById("q");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("min");
const sortSelect = document.getElementById("sort");
const hideWeak = document.getElementById("hide-weak");
const chips = document.getElementById("chips");

function defaultState() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "discount", hideWeak: false };
}

function readHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const state = defaultState();
  let detailId = null;
  if (raw.startsWith("deal/")) {
    detailId = decodeURIComponent(raw.slice(5));
    return { state, detailId };
  }
  const params = new URLSearchParams(raw.replace(/^list\?/, ""));
  if (params.has("q")) state.q = params.get("q");
  if (params.has("cat")) state.cat = params.get("cat");
  if (params.has("store")) state.store = params.get("store");
  if (params.has("min")) state.min = Number(params.get("min")) || 0;
  if (params.has("sort")) state.sort = params.get("sort");
  state.hideWeak = params.get("hide") === "1";
  return { state, detailId };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "discount") params.set("sort", state.sort);
  if (state.hideWeak) params.set("hide", "1");
  const qs = params.toString();
  const next = qs ? "#/list?" + qs : "#/list";
  if (location.hash !== next) history.replaceState(null, "", next);
}

function fillSelects() {
  for (const c of ["All", ...CATEGORIES]) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    catSelect.appendChild(o);
  }
  for (const s of ["All", ...STORES]) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.appendChild(o);
  }
  for (const c of ["All", ...CATEGORIES]) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = c;
    b.dataset.cat = c;
    b.addEventListener("click", () => {
      const { state } = readHash();
      state.cat = c;
      writeHash(state);
      render();
    });
    chips.appendChild(b);
  }
}

function renderStats() {
  const total = DEALS.length;
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / total);
  const saved = DEALS.reduce((s, d) => s + savings(d), 0);
  document.getElementById("stat-deals").textContent = String(total);
  document.getElementById("stat-stores").textContent = String(STORES.length);
  document.getElementById("stat-newlow").textContent = String(newLows);
  document.getElementById("stat-avg").textContent = avg + "%";
  document.getElementById("stat-saved").textContent = money(saved);
  document.getElementById("checked-day").textContent = CHECKED_DAY;
}

function render() {
  const { state, detailId } = readHash();
  searchInput.value = state.q;
  catSelect.value = state.cat;
  storeSelect.value = state.store;
  minSelect.value = String(state.min);
  sortSelect.value = state.sort;
  hideWeak.checked = state.hideWeak;
  for (const chip of chips.children) {
    chip.classList.toggle("active", chip.dataset.cat === state.cat);
  }
  if (detailId) {
    const deal = DEALS.find((d) => d.id === detailId);
    view.innerHTML = deal
      ? renderDetail(deal)
      : `<p class="empty">That deal is not in this finder. <a href="#/list">Back to all deals</a>.</p>`;
    window.scrollTo(0, 0);
    return;
  }
  const filtered = sortDeals(applyFilters(DEALS, state), state.sort);
  view.innerHTML = renderList(filtered, DEALS.length, state);
}

function currentState() {
  return readHash().state;
}

searchInput.addEventListener("input", () => {
  const state = currentState();
  state.q = searchInput.value;
  writeHash(state);
  render();
});
catSelect.addEventListener("change", () => {
  const state = currentState();
  state.cat = catSelect.value;
  writeHash(state);
  render();
});
storeSelect.addEventListener("change", () => {
  const state = currentState();
  state.store = storeSelect.value;
  writeHash(state);
  render();
});
minSelect.addEventListener("change", () => {
  const state = currentState();
  state.min = Number(minSelect.value);
  writeHash(state);
  render();
});
sortSelect.addEventListener("change", () => {
  const state = currentState();
  state.sort = sortSelect.value;
  writeHash(state);
  render();
});
hideWeak.addEventListener("change", () => {
  const state = currentState();
  state.hideWeak = hideWeak.checked;
  writeHash(state);
  render();
});

fillSelects();
renderStats();
render();
window.addEventListener("hashchange", render);
