// Wires the board together: holds the filter state, renders the board or a
// deal's detail page by hash route, and re-renders when the shopper searches,
// filters or sorts. The starting filters can come from the page's query string
// (for example ?cat=Audio&min=50), so a filtered view can be linked to.

import { deals } from "./data.js";
import { emptyFilters, categoriesOf, storesOf, applyFilters } from "./filters.js";
import { boardView, dealView, notFoundView, dealCard } from "./views.js";

const root = document.getElementById("app");
const categories = categoriesOf(deals);
const stores = storesOf(deals);
const state = { ...emptyFilters, ...filtersFromQuery() };

function filtersFromQuery() {
  const p = new URLSearchParams(location.search);
  const out = {};
  if (p.get("q")) out.query = p.get("q");
  if (p.get("cat") && categories.includes(p.get("cat"))) out.category = p.get("cat");
  if (p.get("store") && stores.includes(p.get("store"))) out.store = p.get("store");
  const min = Number(p.get("min"));
  if ([30, 50, 60].includes(min)) out.minDiscount = min;
  if (["discount", "savings", "verdict", "price-low", "price-high"].includes(p.get("sort"))) {
    out.sort = p.get("sort");
  }
  return out;
}

function renderBoard() {
  const visible = applyFilters(deals, state);
  root.innerHTML = boardView({ deals, visible, filters: state, categories, stores });
  wireControls();
}

function wireControls() {
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.query = q.value;
    const visible = applyFilters(deals, state);
    document.querySelector(".grid").innerHTML = visible.length
      ? visible.map(dealCard).join("")
      : `<p class="empty">No deals match that combination. Loosen a filter — the board holds ${deals.length} checked deals in all.</p>`;
    document.getElementById("count").textContent = `Showing ${visible.length} of ${deals.length} deals`;
  });
  document.querySelectorAll("[data-cat]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      renderBoard();
    }),
  );
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderBoard();
  });
  document.getElementById("mindisc").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    renderBoard();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderBoard();
  });
}

function render() {
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const deal = deals.find((d) => d.id === m[1]);
    root.innerHTML = deal ? dealView(deal) : notFoundView();
    window.scrollTo(0, 0);
  } else {
    renderBoard();
  }
}

window.addEventListener("hashchange", render);
render();
