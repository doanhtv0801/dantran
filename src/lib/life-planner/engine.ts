/**
 * Educational deterministic simulation. JPY, end-of-month flows, nominal values.
 * No live market data, customer data, financial product selection or LLM involved.
 */
export type Plan = {
  savings: number;
  income: number;
  expenses: number;
  years: number;
  goal: number;
  reserveMonths: number;
  inflation: number;
  annualReturn: number;
  eventCost: number;
  eventYear: number;
};

export const DEFAULT_PLAN: Plan = {
  savings: 500_000, income: 320_000, expenses: 240_000, years: 3,
  goal: 3_000_000, reserveMonths: 3, inflation: 2, annualReturn: 0,
  eventCost: 0, eventYear: 2,
};

export type Scenario = "base" | "stress" | "upside";
export const SCENARIOS: Scenario[] = ["base", "stress", "upside"];
export const SCENARIO_FACTORS = {
  base: { income: 1, expenses: 1 },
  stress: { income: 0.85, expenses: 1.1 },
  upside: { income: 1.1, expenses: 1 },
} as const;

export const PLAN_LIMITS: Record<keyof Plan, [number, number]> = {
  savings: [0, 1_000_000_000], income: [0, 10_000_000], expenses: [0, 10_000_000],
  years: [1, 30], goal: [0, 1_100_000_000], reserveMonths: [0, 24],
  inflation: [0, 10], annualReturn: [-20, 15], eventCost: [0, 1_000_000_000], eventYear: [1, 30],
};

export function bounded(value: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
}

export type Projection = {
  scenario: Scenario;
  points: { year: number; balance: number }[];
  finalBalance: number;
  reserve: number;
  available: number;
  gap: number;
  firstNegativeMonth: number | null;
  monthlyCashFlow: number;
};

export function project(plan: Plan, scenario: Scenario): Projection {
  // Enforce model boundaries even for calls outside the UI.
  const p = { ...plan };
  for (const field of Object.keys(PLAN_LIMITS) as (keyof Plan)[]) {
    p[field] = bounded(p[field], ...PLAN_LIMITS[field]);
    if (field !== "inflation" && field !== "annualReturn") p[field] = Math.round(p[field]);
  }
  const factors = SCENARIO_FACTORS[scenario];
  const monthlyRate = Math.pow(1 + p.annualReturn / 100, 1 / 12) - 1;
  let balance = p.savings;
  let expense = p.expenses * factors.expenses;
  let firstNegativeMonth: number | null = null;
  const points = [{ year: 0, balance }];
  for (let month = 1; month <= p.years * 12; month++) {
    if (month > 1 && (month - 1) % 12 === 0) expense *= 1 + p.inflation / 100;
    // Negative balances are deficits, not borrowings; no interest is credited to a deficit.
    balance += Math.max(balance, 0) * monthlyRate + p.income * factors.income - expense;
    if (month === p.eventYear * 12) balance -= p.eventCost;
    if (balance < 0 && firstNegativeMonth === null) firstNegativeMonth = month;
    if (month % 12 === 0) points.push({ year: month / 12, balance: Math.round(balance) });
  }
  const finalBalance = Math.round(balance);
  const reserve = Math.round(expense * p.reserveMonths);
  const available = finalBalance - reserve;
  return {
    scenario, points, finalBalance, reserve, available, gap: available - p.goal,
    firstNegativeMonth, monthlyCashFlow: Math.round(p.income * factors.income - p.expenses * factors.expenses),
  };
}

export type Mortgage = { price: number; downPaymentPct: number; fees: number; annualRate: number; years: number };
export const DEFAULT_MORTGAGE: Mortgage = { price: 12_000_000, downPaymentPct: 20, fees: 800_000, annualRate: 1.5, years: 25 };
export const MORTGAGE_LIMITS: Record<keyof Mortgage, [number, number]> = {
  price: [0, 1_000_000_000], downPaymentPct: [0, 100], fees: [0, 100_000_000], annualRate: [0, 15], years: [1, 50],
};

export function mortgagePayment(principal: number, annualRate: number, years: number): number {
  if (principal <= 0) return 0;
  const months = Math.max(1, Math.round(years * 12));
  const rate = annualRate / 1200;
  if (rate === 0) return principal / months;
  return principal * rate / -Math.expm1(-months * Math.log1p(rate));
}

export function calculateMortgage(input: Mortgage) {
  const m = { ...input };
  for (const field of Object.keys(MORTGAGE_LIMITS) as (keyof Mortgage)[]) {
    m[field] = bounded(m[field], ...MORTGAGE_LIMITS[field]);
    if (field !== "annualRate" && field !== "downPaymentPct") m[field] = Math.round(m[field]);
  }
  const down = Math.round(m.price * m.downPaymentPct / 100);
  const principal = m.price - down;
  const payment = mortgagePayment(principal, m.annualRate, m.years);
  const total = payment * m.years * 12;
  return {
    down, principal, upfront: down + m.fees, payment: Math.round(payment),
    stressPayment: Math.round(mortgagePayment(principal, m.annualRate + 1, m.years)),
    interest: Math.max(0, Math.round(total - principal)),
  };
}
