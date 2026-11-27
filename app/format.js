// Money, discount and time formatting for the board. Pure functions, no DOM.

export function money(n) {
  return n % 1 === 0 ? `$${n.toLocaleString("en-US")}` : `$${n.toFixed(2)}`;
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// "Nov 27, 2026, 08:33 UTC" — the moment the price was read.
export function checkedLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

export const verdictLabels = {
  "new-low": "New low",
  strong: "Strong deal",
  fair: "Fair price",
  weak: "Weak deal",
};

// Higher is better; used by the "Best verdict" sort and the default ranking.
export const verdictRank = { "new-low": 4, strong: 3, fair: 2, weak: 1 };
