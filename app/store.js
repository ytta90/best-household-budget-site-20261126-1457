// The household's live state: the month's figures from data.js, kept in memory and
// saved to local storage whenever the household changes something, so an added
// expense, a paid bill or a goal contribution survives a reload. Views read only
// through these helpers, so every total on screen comes from the same numbers.

import {
  BILLS, CATEGORIES, GOALS, HOUSEHOLD, INCOME, MONTHS, SAVINGS_SAVED,
  SAVINGS_TARGET, TIPS, TRANSACTIONS,
} from './data.js';

const STORAGE_KEY = 'dompet-rumah-v1';

function freshState() {
  return {
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
    savingsTarget: SAVINGS_TARGET,
    savingsSaved: SAVINGS_SAVED,
  };
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.transactions)) return null;
    return saved;
  } catch {
    return null;
  }
}

export const state = loadSaved() || freshState();

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the site keeps working in memory.
  }
}

export function resetMonth() {
  const fresh = freshState();
  state.categories = fresh.categories;
  state.transactions = fresh.transactions;
  state.goals = fresh.goals;
  state.bills = fresh.bills;
  state.savingsTarget = fresh.savingsTarget;
  state.savingsSaved = fresh.savingsSaved;
  save();
}

export const household = HOUSEHOLD;
export const incomeLines = INCOME;
export const months = MONTHS;
export const tips = TIPS;

export function totalIncome() {
  return incomeLines.reduce((sum, line) => sum + line.amount, 0);
}

export function totalBudget() {
  return state.categories.reduce((sum, c) => sum + c.budget, 0) + state.savingsTarget;
}

export function totalSpent() {
  return state.categories.reduce((sum, c) => sum + c.spent, 0);
}

export function moneyLeft() {
  return totalIncome() - totalSpent() - state.savingsSaved;
}

export function categoryById(id) {
  return state.categories.find((c) => c.id === id);
}

export function addTransaction(what, categoryId, amount) {
  const clean = Math.max(0, Math.round(amount));
  const today = '2026-11-26';
  state.transactions.unshift({ date: today, what, category: categoryId, amount: clean });
  const category = categoryById(categoryId);
  if (category) category.spent += clean;
  save();
}

export function setCategoryBudget(id, amount) {
  const category = categoryById(id);
  if (!category) return;
  category.budget = Math.max(0, Math.round(amount));
  save();
}

export function contributeToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Math.round(amount)));
  save();
}

export function addGoal(name, target) {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `goal-${Date.now()}`;
  state.goals.push({ id, name, why: 'A new goal the household set this month', target: Math.max(0, Math.round(target)), saved: 0 });
  save();
  return id;
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (!bill) return;
  bill.paid = !bill.paid;
  save();
}

export function unpaidBills() {
  return state.bills.filter((b) => !b.paid);
}

export function billsDueTotal() {
  return unpaidBills().reduce((sum, b) => sum + b.amount, 0);
}
