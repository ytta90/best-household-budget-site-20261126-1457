// The planning pages: savings goals with contributions, the monthly report with
// its six-month chart and tips, and the plain-language budgeting guide.

import { rupiah, rupiahShort, pct } from './format.js';
import { monthBars } from './charts.js';
import { household, months, state, tips, totalIncome, totalSpent } from './store.js';

export function goalsPage() {
  const cards = state.goals.map((g) => {
    const done = pct(g.saved, g.target);
    return `
<article class="goal-card">
  <h3>${g.name}</h3>
  <p>${g.why}</p>
  <div class="bar-track"><div class="bar-fill" style="width:${done}%"></div></div>
  <p class="plan-figures"><strong>${rupiah(g.saved)}</strong> of ${rupiah(g.target)} · ${done}%</p>
  <p>${rupiah(g.target - g.saved)} still to save.</p>
  <form class="inline-form" data-action="contribute-goal" data-id="${g.id}">
    <label>Add to this goal (Rp) <input type="number" name="amount" min="10000" step="10000" placeholder="250000" required></label>
    <button type="submit">Add money</button>
  </form>
</article>`;
  }).join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
<section class="page-head">
  <h1>Savings goals</h1>
  <p>Four goals, <strong>${rupiah(totalSaved)}</strong> saved toward <strong>${rupiah(totalTarget)}</strong> in total. Every month ${rupiah(state.savingsTarget)} moves into these goals automatically on payday.</p>
</section>
<section class="goal-grid">${cards}</section>
<section class="panel">
  <h2>Start a new goal</h2>
  <form class="inline-form" data-action="add-goal">
    <label>Goal name <input type="text" name="name" placeholder="e.g. New fridge" required maxlength="60"></label>
    <label>Target (Rp) <input type="number" name="target" min="100000" step="50000" placeholder="5000000" required></label>
    <button type="submit">Create goal</button>
  </form>
  <p>A goal works best with a date and a monthly amount: a Rp 5.000.000 fridge in ten months is Rp 500.000 a month.</p>
</section>`;
}

export function reportsPage() {
  const over = state.categories.filter((c) => c.spent > c.budget);
  const under = state.categories.filter((c) => c.spent < c.budget * 0.8);
  const tipItems = tips.map((t) => `<li><h3>${t.title}</h3><p>${t.body}</p></li>`).join('');
  return `
<section class="page-head">
  <h1>Monthly report — November 2026</h1>
  <p>Income <strong>${rupiah(totalIncome())}</strong>, spending <strong>${rupiah(totalSpent())}</strong>, savings <strong>${rupiah(state.savingsSaved)}</strong>. Spending is ${rupiahShort(14120000 - totalSpent())} lower than October, mostly because transport fell after the school run moved to the bus.</p>
</section>
<section class="split">
  <article class="panel">
    <h2>Six months of income and spending</h2>
    ${monthBars(months)}
    <p class="legend-line"><span class="swatch green"></span> Income <span class="swatch amber"></span> Spending</p>
  </article>
  <article class="panel">
    <h2>What changed this month</h2>
    <ul class="change-list">
      <li><strong>Over budget:</strong> ${over.length ? over.map((c) => `${c.name} by ${rupiah(c.spent - c.budget)}`).join('; ') : 'nothing — every category is inside its budget.'}</li>
      <li><strong>Well under budget:</strong> ${under.length ? under.map((c) => `${c.name} (${pct(c.spent, c.budget)}% used)`).join('; ') : 'no category is far under its budget.'}</li>
      <li><strong>Biggest single cost:</strong> the school fee, ${rupiah(1850000)} on 5 November.</li>
      <li><strong>Best saving:</strong> transport, ${rupiah(1800000 - 1245000)} under budget after switching the school run to the bus.</li>
    </ul>
  </article>
</section>
<section class="panel">
  <h2>Four things that worked</h2>
  <ul class="tips">${tipItems}</ul>
</section>`;
}

export function guidePage() {
  return `
<section class="page-head">
  <h1>How to budget: a household guide</h1>
  <p>Budgeting is not about spending less on everything. It is about deciding, before the month starts, what each rupiah is for — and then checking, once a week, whether the plan still holds. This is how ${household.name} does it.</p>
</section>
<section class="panel guide-steps">
  <h2>Five steps, one evening a month</h2>
  <ol>
    <li><strong>Write down the income.</strong> Salary, freelance work, anything else. This household counts ${rupiah(totalIncome())} for November — and budgets from that number, never from hope.</li>
    <li><strong>List the must-pays first.</strong> Rent, utilities, school fees, transport, food. These are the needs, and they get funded before anything else.</li>
    <li><strong>Pay savings on payday.</strong> Move the savings target the day money lands. Waiting until the end of the month leaves nothing to save.</li>
    <li><strong>Give wants a number, not a ban.</strong> Eating out and fun get a real budget — ${rupiah(1800000)} here — so nobody feels punished and nobody overspends by accident.</li>
    <li><strong>Check in weekly.</strong> Ten minutes every Sunday: open the Expenses page, compare each category with its budget, and move money between categories before a small overrun becomes a big one.</li>
  </ol>
</section>
<section class="split">
  <article class="panel">
    <h2>The 50 / 30 / 20 rule</h2>
    <p>As a starting point: about 50% of income to needs, 30% to wants, 20% to savings and extra debt payments. A household with high school fees, like this one, may sit at 65% needs for a term — the point is to know the number and choose it, not to hit 50% exactly.</p>
    <p>Current split: needs ${pct(12600000, totalIncome())}%, wants ${pct(1800000, totalIncome())}%, savings ${pct(state.savingsTarget, totalIncome())}%.</p>
  </article>
  <article class="panel">
    <h2>Emergency fund first</h2>
    <p>Before extra holidays or a new motorbike, build three to six months of essential spending in a separate account. This household's target is ${rupiah(30000000)}; it holds ${rupiah(18750000)} so far, and ${rupiah(state.savingsTarget)} a month keeps flowing in.</p>
    <p><a href="#/goals">See the emergency fund goal →</a></p>
  </article>
</section>
<section class="panel">
  <h2>Common traps</h2>
  <ul class="tips">
    <li><h3>Forgetting the irregular bills</h3><p>School terms, vehicle tax and holidays arrive once or twice a year. Divide each by 12 and save that slice every month, so the bill never surprises you.</p></li>
    <li><h3>Budgeting from memory</h3><p>Write every expense down for one month first. Most households find Rp 500.000 to Rp 1.000.000 they did not know they spent.</p></li>
    <li><h3>One shared pot for everything</h3><p>Keep bills, spending and savings in separate accounts. When the money is mixed, the urgent always eats the important.</p></li>
  </ul>
</section>`;
}
