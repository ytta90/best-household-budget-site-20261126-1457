// Dompet Rumah: the household budget site. Hash routes, one per page, rendered
// from the household's state, so every link in the navigation opens a real page
// with real figures behind it:
//
//   #/                dashboard
//   #/budget          budget planner
//   #/expenses        expense list (add + filter by ?cat=)
//   #/goals           savings goals
//   #/bills           bills and subscriptions
//   #/reports          monthly report
//   #/guide           how-to-budget guide
//
// Forms are handled by one delegated submit listener; buttons that change state
// re-render the page, so the numbers on screen always match the stored state.
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { budgetPage, dashboardPage, shell } from './views.js';
import { billsPage, expensesPage } from './views-track.js';
import { goalsPage, guidePage, reportsPage } from './views-plan.js';
import {
  addGoal, addTransaction, contributeToGoal, resetMonth, setCategoryBudget,
  state, toggleBill,
} from './store.js';

const app = document.getElementById('app');

function notFoundPage() {
  return `
<section class="page-head">
  <h1>That page is not in the budget</h1>
  <p>There is no page at this address. The dashboard, budget, expenses, goals, bills, reports and guide are all in the navigation above.</p>
  <p><a class="button" href="#/">Back to the dashboard</a></p>
</section>`;
}

function pageFor(hash) {
  const [path, query] = hash.replace(/^#/, '').split('?');
  const params = new URLSearchParams(query || '');
  if (path === '/' || path === '') return { key: '#/', html: dashboardPage() };
  if (path === '/budget') return { key: '#/budget', html: budgetPage() };
  if (path === '/expenses') return { key: '#/expenses', html: expensesPage(params.get('cat') || '') };
  if (path === '/goals') return { key: '#/goals', html: goalsPage() };
  if (path === '/bills') return { key: '#/bills', html: billsPage() };
  if (path === '/reports') return { key: '#/reports', html: reportsPage() };
  if (path === '/guide') return { key: '#/guide', html: guidePage() };
  return { key: '#/', html: notFoundPage() };
}

function render() {
  window.__shotReady = false;
  const { key, html } = pageFor(location.hash);
  document.title = `Dompet Rumah — ${key === '#/' ? 'Household budget' : key.slice(2).replace(/^\w/, (c) => c.toUpperCase())}`;
  app.innerHTML = shell(key, html);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function readAmount(form, name) {
  const value = Number(new FormData(form).get(name));
  return Number.isFinite(value) ? value : 0;
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  const action = form.dataset.action;
  if (!action) return;
  event.preventDefault();
  const data = new FormData(form);
  if (action === 'add-expense') {
    const what = String(data.get('what') || '').trim();
    const amount = readAmount(form, 'amount');
    if (what && amount > 0) addTransaction(what, String(data.get('category') || 'groceries'), amount);
  } else if (action === 'set-budget') {
    setCategoryBudget(form.dataset.id || '', readAmount(form, 'budget'));
  } else if (action === 'contribute-goal') {
    contributeToGoal(form.dataset.id || '', readAmount(form, 'amount'));
  } else if (action === 'add-goal') {
    const name = String(data.get('name') || '').trim();
    const target = readAmount(form, 'target');
    if (name && target > 0) addGoal(name, target);
  } else if (action === 'toggle-bill') {
    toggleBill(form.dataset.id || '');
  }
  render();
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && target.id === 'reset-month') {
    resetMonth();
    render();
  }
});

window.addEventListener('hashchange', render);
render();
