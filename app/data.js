// The Hartono household's budget data for November 2026, kept in this file so the
// site needs no network. All figures are Indonesian rupiah (IDR). Amounts are the
// household's real planned and recorded figures for the month; the views read them
// and never hard-code a total of their own.

export const HOUSEHOLD = {
  name: 'The Hartono Household',
  place: 'Jakarta',
  members: 4,
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'IDR',
};

export const INCOME = [
  { source: 'Salary — Budi Hartono', detail: 'Office administrator, paid 25 Nov', amount: 12000000 },
  { source: 'Freelance design — Sari Hartono', detail: 'Three client invoices, Nov', amount: 4500000 },
  { source: 'Rental — spare room', detail: 'Monthly tenant payment, 3 Nov', amount: 2000000 },
];

export const CATEGORIES = [
  { id: 'groceries', name: 'Groceries', note: 'Market, minimarket and pantry', budget: 4000000, spent: 3420500 },
  { id: 'housing', name: 'Housing and utilities', note: 'Rent, electricity, water, internet', budget: 3500000, spent: 3500000 },
  { id: 'transport', name: 'Transport', note: 'Fuel, tolls and ride-hailing', budget: 1800000, spent: 1245000 },
  { id: 'school', name: 'School and kids', note: 'Fees, books and school meals', budget: 2500000, spent: 2310000 },
  { id: 'eating-out', name: 'Eating out', note: 'Restaurants and delivery', budget: 1200000, spent: 1480000 },
  { id: 'health', name: 'Health', note: 'Clinic, pharmacy and BPJS top-up', budget: 800000, spent: 350000 },
  { id: 'fun', name: 'Fun and streaming', note: 'Cinema, games and subscriptions', budget: 600000, spent: 720000 },
];

export const SAVINGS_TARGET = 3100000;
export const SAVINGS_SAVED = 3100000;

export const TRANSACTIONS = [
  { date: '2026-11-02', what: 'Weekly market shop — Pasar Minggu', category: 'groceries', amount: 486000 },
  { date: '2026-11-03', what: 'Rent — tenant room received', category: 'income', amount: 2000000 },
  { date: '2026-11-04', what: 'Fuel — SPBU Pertamina', category: 'transport', amount: 250000 },
  { date: '2026-11-05', what: 'School fee — Pelita School, term 2', category: 'school', amount: 1850000 },
  { date: '2026-11-06', what: 'Indomaret — pantry top-up', category: 'groceries', amount: 312500 },
  { date: '2026-11-08', what: 'Family dinner — Warung Sate Shinta', category: 'eating-out', amount: 342000 },
  { date: '2026-11-10', what: 'PLN electricity bill', category: 'housing', amount: 685000 },
  { date: '2026-11-12', what: 'PDAM water bill', category: 'housing', amount: 210000 },
  { date: '2026-11-13', what: 'Gojek rides — school run week', category: 'transport', amount: 178000 },
  { date: '2026-11-15', what: 'Internet — IndiHome', category: 'housing', amount: 350000 },
  { date: '2026-11-16', what: 'Tokopedia — school books and stationery', category: 'school', amount: 460000 },
  { date: '2026-11-18', what: 'Clinic visit and medicine — Klinik Sehat', category: 'health', amount: 350000 },
  { date: '2026-11-20', what: 'Groceries — Super Indo weekly shop', category: 'groceries', amount: 521000 },
  { date: '2026-11-22', what: 'Cinema — family movie night', category: 'fun', amount: 285000 },
  { date: '2026-11-24', what: 'Delivery dinner — GoFood', category: 'eating-out', amount: 214000 },
  { date: '2026-11-25', what: 'Salary — Budi Hartono', category: 'income', amount: 12000000 },
  { date: '2026-11-26', what: 'Groceries — Pasar Minggu', category: 'groceries', amount: 498000 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', why: 'Six months of essentials, for a lost job or a hospital stay', target: 30000000, saved: 18750000 },
  { id: 'bali', name: 'Family holiday — Bali', why: 'Five days in Ubud next school break, flights and stay included', target: 12000000, saved: 7200000 },
  { id: 'motorbike', name: 'New motorbike', why: 'Replace the 2016 bike before it needs another big repair', target: 22000000, saved: 5500000 },
  { id: 'education', name: 'Kids education fund', why: 'University savings for both children, topped up monthly', target: 50000000, saved: 21000000 },
];

export const BILLS = [
  { id: 'rent', name: 'House rent', amount: 2500000, due: '2026-11-01', paid: true },
  { id: 'school-fee', name: 'School fee — Pelita School', amount: 1850000, due: '2026-11-05', paid: true },
  { id: 'pln', name: 'PLN electricity', amount: 685000, due: '2026-11-10', paid: true },
  { id: 'pdam', name: 'PDAM water', amount: 210000, due: '2026-11-12', paid: true },
  { id: 'internet', name: 'Internet — IndiHome', amount: 350000, due: '2026-11-15', paid: true },
  { id: 'bpjs', name: 'BPJS Kesehatan', amount: 280000, due: '2026-11-20', paid: true },
  { id: 'netflix', name: 'Netflix', amount: 186000, due: '2026-11-25', paid: false },
  { id: 'mobile', name: 'Mobile — Telkomsel', amount: 150000, due: '2026-11-28', paid: false },
];

export const MONTHS = [
  { label: 'Jun', income: 18200000, spent: 13840000 },
  { label: 'Jul', income: 18500000, spent: 14210000 },
  { label: 'Aug', income: 18500000, spent: 12980000 },
  { label: 'Sep', income: 18000000, spent: 13560000 },
  { label: 'Oct', income: 18500000, spent: 14120000 },
  { label: 'Nov', income: 18500000, spent: 13025500 },
];

export const TIPS = [
  { title: 'Pay yourself first', body: 'Move the savings target to a separate account on payday, before any spending. This month the household moved Rp 3.100.000 on 25 November.' },
  { title: 'One market day a week', body: 'A single weekly shop at Pasar Minggu, with a list, cut grocery overspend from Rp 4.300.000 in September to Rp 3.420.500 in November.' },
  { title: 'Cap eating out', body: 'Eating out is Rp 280.000 over its Rp 1.200.000 budget this month. Two home-cooked weekends bring it back inside the cap.' },
  { title: 'Check the meter', body: 'The PLN bill fell Rp 95.000 after the household switched the water heater off at night. Small habits show up in the bills page.' },
];
