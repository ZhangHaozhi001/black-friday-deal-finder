// Rendering: builds the HTML for the board (controls + deal cards) and for a
// single deal's detail page. Everything is a string built from the deals data;
// main.js puts the strings into the page and wires the events.

import { money, discountPct, saved, checkedLabel, verdictLabels } from "./format.js";

function esc(s) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

export function verdictBadge(deal) {
  return `<span class="badge badge-${deal.verdict}">${verdictLabels[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="card-cat">${esc(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h3 class="card-title"><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <p class="card-store">at <strong>${esc(deal.store)}</strong></p>
    <p class="card-price">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="price-off">−${pct}%</span>
    </p>
    <p class="card-save">You save ${money(saved(deal))}</p>
    <p class="card-checked">Price checked ${checkedLabel(deal.checked)}</p>
    <div class="card-actions">
      <a class="btn btn-store" href="${deal.url}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
      <a class="btn btn-detail" href="#/deal/${deal.id}">Why this verdict</a>
    </div>
  </article>`;
}

export function boardView({ deals, visible, filters, categories, stores }) {
  const catChips = ["All", ...categories]
    .map(
      (c) =>
        `<button class="chip${filters.category === c ? " chip-on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`,
    )
    .join("");
  const storeOpts = ["All", ...stores]
    .map((s) => `<option value="${esc(s)}"${filters.store === s ? " selected" : ""}>${esc(s)}</option>`)
    .join("");
  const discountOpts = [
    [0, "Any discount"],
    [30, "30% off or more"],
    [50, "50% off or more"],
    [60, "60% off or more"],
  ]
    .map(
      ([v, label]) =>
        `<option value="${v}"${filters.minDiscount === v ? " selected" : ""}>${label}</option>`,
    )
    .join("");
  const sortOpts = [
    ["discount", "Biggest % off"],
    ["savings", "Biggest $ saved"],
    ["verdict", "Best verdict first"],
    ["price-low", "Price: low to high"],
    ["price-high", "Price: high to low"],
  ]
    .map(([v, label]) => `<option value="${v}"${filters.sort === v ? " selected" : ""}>${label}</option>`)
    .join("");

  const cards = visible.length
    ? visible.map(dealCard).join("")
    : `<p class="empty">No deals match that combination. Loosen a filter — the board holds ${deals.length} checked deals in all.</p>`;

  return `<section class="hero">
      <h1>Black Friday deals, checked by hand.</h1>
      <p class="hero-sub">${deals.length} real Black Friday &amp; Cyber Monday deals, each read at its store or in a
      deals source that names the store on Nov 27, 2026 — and each given an honest verdict, including the ones
      we tell you to skip.</p>
    </section>
    <section class="controls" aria-label="Search and filters">
      <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${esc(filters.query)}" aria-label="Search deals">
      <div class="chips" role="group" aria-label="Category">${catChips}</div>
      <div class="selects">
        <label>Store <select id="store">${storeOpts}</select></label>
        <label>Discount <select id="mindisc">${discountOpts}</select></label>
        <label>Sort <select id="sort">${sortOpts}</select></label>
      </div>
      <p class="count" id="count">Showing ${visible.length} of ${deals.length} deals</p>
    </section>
    <section class="grid">${cards}</section>`;
}

export function dealView(deal) {
  const pct = discountPct(deal);
  return `<article class="detail">
    <p><a class="back" href="#/">← Back to all deals</a></p>
    <div class="card-top">
      <span class="card-cat">${esc(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h1>${esc(deal.title)}</h1>
    <p class="card-store">Sold by <strong>${esc(deal.store)}</strong></p>
    <p class="card-price">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="price-off">−${pct}%</span>
    </p>
    <p class="card-save">You save ${money(saved(deal))} against the usual price.</p>
    <h2>Why this verdict</h2>
    <p>${esc(deal.note)}</p>
    <h2>How it was checked</h2>
    <p>Price read on ${checkedLabel(deal.checked)}.<br>Source: ${esc(deal.source)}.</p>
    <p><a class="btn btn-store" href="${deal.url}" target="_blank" rel="noopener">View this deal at ${esc(deal.store)} →</a></p>
    <p class="fineprint">Prices are the prices at their check time and can change or sell out. The store's page is the final word.</p>
  </article>`;
}

export function notFoundView() {
  return `<article class="detail"><h1>That deal is not on the board.</h1>
  <p><a class="back" href="#/">← Back to all deals</a></p></article>`;
}
