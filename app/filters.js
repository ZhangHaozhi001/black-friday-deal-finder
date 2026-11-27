// Filtering and sorting for the deal board. Pure logic over the deals data:
// the UI state goes in, the visible deals come out. No DOM in here.

import { discountPct, verdictRank } from "./format.js";

export const emptyFilters = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
};

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  const out = deals.filter((d) => {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return sortDeals(out, f.sort);
}

export function sortDeals(deals, sort) {
  const arr = [...deals];
  switch (sort) {
    case "savings":
      return arr.sort((a, b) => b.was - b.price - (a.was - a.price));
    case "price-low":
      return arr.sort((a, b) => a.price - b.price);
    case "price-high":
      return arr.sort((a, b) => b.price - a.price);
    case "verdict":
      return arr.sort(
        (a, b) => verdictRank[b.verdict] - verdictRank[a.verdict] || discountPct(b) - discountPct(a),
      );
    case "discount":
    default:
      return arr.sort((a, b) => discountPct(b) - discountPct(a) || b.was - b.price - (a.was - a.price));
  }
}
