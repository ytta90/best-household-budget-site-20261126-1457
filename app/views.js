// The site's shell and its two most-visited pages: the dashboard and the budget
// planner. The shell (navigation, header, footer) is shared by every route, so a
// visitor can reach each page from a link on any other page.

import { rupiah, rupiahShort, pct } from './format.js';
import { categoryDonut, monthBars } from './charts.js';
import {
  billsDueTotal, household, incomeLines, moneyLeft, months, state,
  totalBudget, totalIncome, totalSpent, unpaidBills,
} from './store.js';

const NAV = [
  ['#/', 'Dashboard'],
  ['#/budget', 'Budget'],
  ['#/expenses', 'Expenses'],
  ['#/goals', 'Goals'],
  ['#/bills', 'Bills'],
  ['#/reports', 'Reports'],
  ['#/guide', 'Guide'],
];

export function shell(page, inner) {
  const links = NAV.map(([href, label]) => {
    const active = page === href ? ' aria-current="page"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  }).join('');
  return `
<header class="topbar">
  <a class="brand" href="#/">Dompet Rumah</a>
  <nav aria-label="Main navigation">${links}</nav>
  <p class="household">${household.name} · ${household.place} · ${household.members} people</p>
</header>
<main>${inner}</main>
<footer>
  <p>Dompet Rumah is the ${household.name} budget planner for ${household.month}. Figures are the household's own, stored only in this browser.</p>
  <p><a href="#/guide">How to budget</a> · <a href="#/reports">Monthly report</a> · <a href="#/bills">Bills due</a></p>
</footer>`;
}

function summaryCards() {
  const left = moneyLeft();
  return `
<section class="cards" aria-label="Month at a glance">
  <article class="card"><p class="label">Income in November</p><p class="big">${rupiah(totalIncome())}</p><p class="sub">${incomeLines.length} sources, salary paid 25 Nov</p></article>
  <article class="card"><p class="label">Spent so far</p><p class="big">${rupiah(totalSpent())}</p><p class="sub">of ${rupiah(totalBudget())} planned for the month</p></article>
  <article class="card"><p class="label">Saved this month</p><p class="big">${rupiah(state.savingsSaved)}</p><p class="sub">target ${rupiah(state.savingsTarget)} — reached in full</p></article>
  <article class="card ${left < 0 ? 'warn' : 'good'}"><p class="label">Money left</p><p class="big">${rupiah(left)}</p><p class="sub">${unpaidBills().length} bills unpaid, ${rupiah(billsDueTotal())} still due</p></article>
</section>`;
}

function budgetBarRow(c) {
  const used = pct(c.spent, c.budget);
  const over = c.spent > c.budget;
  return `
<li class="bar-row">
  <div class="bar-head"><span>${c.name}</span><span>${rupiahShort(c.spent)} of ${rupiahShort(c.budget)}</span></div>
  <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(100, used)}%"></div></div>
  <p class="bar-note">${over ? `${rupiah(c.spent - c.budget)} over budget — see the tip on the Reports page.` : `${used}% used · ${rupiah(c.budget - c.spent)} left`}</p>
</li>`;
}

export function dashboardPage() {
  const over = state.categories.filter((c) => c.spent > c.budget);
  const recent = state.transactions.slice(0, 6);
  const rows = recent.map((t) => {
    const cat = state.categories.find((c) => c.id === t.category);
    return `<tr><td>${t.date.slice(5)}</td><td>${t.what}</td><td>${cat ? cat.name : 'Income'}</td><td class="num ${t.category === 'income' ? 'in' : ''}">${t.category === 'income' ? '+' : '−'}${rupiah(t.amount)}</td></tr>`;
  }).join('');
  return `
<section class="hero">
  <h1>November budget, under control.</h1>
  <p>${household.name} planned ${rupiah(totalBudget())} against ${rupiah(totalIncome())} of income. Two categories are over budget — eating out and fun — and the rest leave ${rupiah(moneyLeft())} unspent with six days of the month to go.</p>
  <p class="hero-links"><a class="button" href="#/expenses">Add an expense</a> <a class="button ghost" href="#/budget">Review the budget</a></p>
</section>
${summaryCards()}
<section class="split">
  <article class="panel">
    <h2>Where the money went</h2>
    ${categoryDonut(state.categories)}
  </article>
  <article class="panel">
    <h2>Budget by category</h2>
    <ul class="bars">${state.categories.map(budgetBarRow).join('')}</ul>
    ${over.length ? `<p class="alert">${over.length} categories over budget: ${over.map((c) => c.name).join(' and ')}. The Reports page shows how to pull them back.</p>` : ''}
    <p><a href="#/budget">Open the budget planner →</a></p>
  </article>
</section>
<section class="split">
  <article class="panel">
    <h2>Income and spending, June to November</h2>
    ${monthBars(months)}
    <p class="legend-line"><span class="swatch green"></span> Income <span class="swatch amber"></span> Spending — November is the lightest spending month since August.</p>
  </article>
  <article class="panel">
    <h2>Latest transactions</h2>
    <table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p><a href="#/expenses">See all ${state.transactions.length} transactions →</a></p>
  </article>
</section>`;
}

export function budgetPage() {
  const rows = state.categories.map((c) => {
    const used = pct(c.spent, c.budget);
    const over = c.spent > c.budget;
    return `
<li class="plan-row">
  <div class="plan-info"><h3>${c.name}</h3><p>${c.note}</p></div>
  <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(100, used)}%"></div></div>
  <p class="plan-figures"><strong>${rupiah(c.spent)}</strong> spent of <strong>${rupiah(c.budget)}</strong> planned · ${used}%</p>
  <form class="plan-edit" data-action="set-budget" data-id="${c.id}">
    <label>Monthly budget <input type="number" name="budget" min="0" step="50000" value="${c.budget}" required> </label>
    <button type="submit">Save budget</button>
  </form>
  <p class="plan-left ${over ? 'over-text' : ''}">${over ? `${rupiah(c.spent - c.budget)} over — trim next week or move money from a category with room.` : `${rupiah(c.budget - c.spent)} still available this month.`}</p>
</li>`;
  }).join('');
  const planned = state.categories.reduce((s, c) => s + c.budget, 0);
  const needs = state.categories.filter((c) => ['housing', 'groceries', 'transport', 'school', 'health'].includes(c.id)).reduce((s, c) => s + c.budget, 0);
  const wants = state.categories.filter((c) => ['eating-out', 'fun'].includes(c.id)).reduce((s, c) => s + c.budget, 0);
  return `
<section class="page-head">
  <h1>Budget planner — November 2026</h1>
  <p>Every rupiah of the ${rupiah(totalIncome())} income has a job before the month starts: ${rupiah(planned)} across seven categories, ${rupiah(state.savingsTarget)} straight to savings, and ${rupiah(totalIncome() - planned - state.savingsTarget)} kept as a buffer for surprises. Change any budget below and the dashboard updates at once.</p>
</section>
<section class="panel">
  <h2>The 50 / 30 / 20 split, applied</h2>
  <p>Needs (housing, groceries, transport, school, health): <strong>${rupiah(needs)}</strong> · Wants (eating out, fun): <strong>${rupiah(wants)}</strong> · Savings: <strong>${rupiah(state.savingsTarget)}</strong>. The household's needs run at ${pct(needs, totalIncome())}% of income because school fees are high this term; the guide explains how they plan to bring that down.</p>
</section>
<ul class="plan-list">${rows}</ul>
<section class="panel">
  <h2>Savings first</h2>
  <p>Target: <strong>${rupiah(state.savingsTarget)}</strong> a month · Saved so far: <strong>${rupiah(state.savingsSaved)}</strong>. The transfer runs automatically on payday, 25 November.</p>
  <p><a href="#/goals">See what the savings are for →</a></p>
</section>`;
}
