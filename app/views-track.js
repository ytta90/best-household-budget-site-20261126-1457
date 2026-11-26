// The tracker pages: the expense list with its add form and filter, and the bills
// page where each bill is marked paid or still due.

import { prettyDate, rupiah, rupiahShort } from './format.js';
import { state, totalSpent } from './store.js';

function categoryOptions(selected) {
  return state.categories.map((c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${c.name}</option>`).join('');
}

export function expensesPage(filter) {
  const list = filter ? state.transactions.filter((t) => t.category === filter) : state.transactions;
  const spentRows = list.filter((t) => t.category !== 'income');
  const shownTotal = spentRows.reduce((s, t) => s + t.amount, 0);
  const rows = list.map((t) => {
    const cat = state.categories.find((c) => c.id === t.category);
    return `<tr><td>${prettyDate(t.date)}</td><td>${t.what}</td><td>${cat ? cat.name : 'Income'}</td><td class="num ${t.category === 'income' ? 'in' : ''}">${t.category === 'income' ? '+' : '−'}${rupiah(t.amount)}</td></tr>`;
  }).join('');
  const filterLinks = `<a href="#/expenses" class="${filter ? '' : 'current'}">All</a>` + state.categories.map((c) => ` <a href="#/expenses?cat=${c.id}" class="${filter === c.id ? 'current' : ''}">${c.name}</a>`).join('');
  return `
<section class="page-head">
  <h1>Expenses — November 2026</h1>
  <p>${state.transactions.length} transactions recorded. Spending so far: <strong>${rupiah(totalSpent())}</strong>. Add anything the household spends below and it appears here and on the dashboard at once.</p>
</section>
<section class="panel">
  <h2>Add an expense</h2>
  <form class="inline-form" data-action="add-expense">
    <label>What was it? <input type="text" name="what" placeholder="e.g. Weekly market shop" required maxlength="80"></label>
    <label>Category <select name="category">${categoryOptions('groceries')}</select></label>
    <label>Amount (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="250000" required></label>
    <button type="submit">Add expense</button>
  </form>
</section>
<section class="panel">
  <h2>Filter by category</h2>
  <p class="filter-links">${filterLinks}</p>
  <p>Showing ${list.length} of ${state.transactions.length} transactions · spending shown: <strong>${rupiah(shownTotal)}</strong></p>
  <table>
    <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</section>`;
}

export function billsPage() {
  const rows = state.bills.map((b) => `
<li class="bill-row ${b.paid ? 'paid' : 'due'}">
  <div><h3>${b.name}</h3><p>Due ${prettyDate(b.due)} · ${rupiah(b.amount)}</p></div>
  <span class="bill-status">${b.paid ? 'Paid' : 'Due'}</span>
  <form data-action="toggle-bill" data-id="${b.id}"><button type="submit">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></form>
</li>`).join('');
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
<section class="page-head">
  <h1>Bills and subscriptions</h1>
  <p>Everything the household owes in November, in due-date order. <strong>${rupiah(paidTotal)}</strong> already paid, <strong>${rupiah(unpaidTotal)}</strong> still to pay across ${unpaid.length} bills.</p>
</section>
<section class="panel">
  <h2>November bills</h2>
  <ul class="bill-list">${rows}</ul>
</section>
<section class="panel">
  <h2>Never miss one</h2>
  <p>Rent, school fees and utilities all fall in the first half of the month, so the household pays them the day the salary lands on the 25th of the previous month. The two bills still due — Netflix on 25 November and the mobile plan on 28 November — are both under ${rupiahShort(200000)}.</p>
  <p><a href="#/budget">Check the budget for room to pay them →</a></p>
</section>`;
}
