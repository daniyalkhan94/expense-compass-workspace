"use client";

import { useMemo, useState } from "react";

import {
  budgetSeed,
  categories,
  type CategoryKey,
  type Expense,
  expenseSeed,
} from "@/lib/mock-data";

type CurrencyCode = "USD" | "PKR" | "EUR" | "GBP";

type ExpenseDraft = {
  title: string;
  amount: string;
  category: CategoryKey;
  date: string;
  merchant: string;
  paymentMethod: Expense["paymentMethod"];
};

const monthlyGoal = 4200;

const currencyMeta: Record<
  CurrencyCode,
  { locale: string; label: string; rate: number }
> = {
  USD: { locale: "en-US", label: "US Dollar", rate: 1 },
  PKR: { locale: "en-PK", label: "Pakistani Rupee", rate: 278 },
  EUR: { locale: "de-DE", label: "Euro", rate: 0.93 },
  GBP: { locale: "en-GB", label: "British Pound", rate: 0.8 },
};

const categoryAccent: Record<CategoryKey, string> = {
  Housing: "bg-[#dbe3ff] text-[#34509a]",
  Groceries: "bg-[#d8f2e2] text-[#1d6b39]",
  Transport: "bg-[#dbefff] text-[#275f91]",
  Dining: "bg-[#ffe6d6] text-[#9a521d]",
  Health: "bg-[#ffe1ea] text-[#a03861]",
  Utilities: "bg-[#d9f0f0] text-[#2d7a78]",
  Shopping: "bg-[#efe0ff] text-[#6e46b1]",
  Savings: "bg-[#fff0c9] text-[#7b5a04]",
};

const initialDraft: ExpenseDraft = {
  title: "",
  amount: "",
  category: "Groceries",
  date: "2026-04-28",
  merchant: "",
  paymentMethod: "Card",
};

function formatCurrency(value: number, currency: CurrencyCode) {
  const meta = currencyMeta[currency];

  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "PKR" ? 0 : 2,
  }).format(value * meta.rate);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function buildPath(values: number[], width: number, height: number) {
  const max = Math.max(...values, 1);

  return values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * width;
      const y = height - (value / max) * (height - 12) - 6;
      return `${index === 0 ? "M" : "L"} ${x},${y}`;
    })
    .join(" ");
}

export function ExpenseTrackerDashboard() {
  const [expenses, setExpenses] = useState<Expense[]>(expenseSeed);
  const [draft, setDraft] = useState<ExpenseDraft>(initialDraft);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((expense) => {
        if (selectedCategory !== "All" && expense.category !== selectedCategory) {
          return false;
        }

        const query = search.trim().toLowerCase();

        if (!query) {
          return true;
        }

        return [expense.title, expense.merchant]
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .sort((left, right) => right.date.localeCompare(left.date));
  }, [expenses, search, selectedCategory]);

  const metrics = useMemo(() => {
    const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const average = filteredExpenses.length ? total / filteredExpenses.length : 0;

    const categoryTotals = categories.map((category) => {
      const spent = expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0);
      const budget = budgetSeed.find((entry) => entry.category === category)?.limit ?? 0;

      return {
        category,
        spent,
        budget,
        progress: budget ? Math.min((spent / budget) * 100, 100) : 0,
      };
    });

    const topCategory =
      [...categoryTotals].sort((left, right) => right.spent - left.spent)[0] ??
      categoryTotals[0];

    return {
      total,
      average,
      topCategory,
      budgetRemaining: monthlyGoal - total,
      categoryTotals,
    };
  }, [expenses, filteredExpenses]);

  const weeklyBars = useMemo(() => {
    const buckets = [
      { label: "Week 1", amount: 0 },
      { label: "Week 2", amount: 0 },
      { label: "Week 3", amount: 0 },
      { label: "Week 4", amount: 0 },
    ];

    expenses.forEach((expense) => {
      const day = Number.parseInt(expense.date.slice(-2), 10);
      const index = Math.min(Math.floor((day - 1) / 7), 3);
      buckets[index].amount += expense.amount;
    });

    const highest = Math.max(...buckets.map((bucket) => bucket.amount), 1);

    return buckets.map((bucket) => ({
      ...bucket,
      height: `${Math.max((bucket.amount / highest) * 100, 14)}%`,
    }));
  }, [expenses]);

  const categoryBreakdown = useMemo(() => {
    const ranked = [...metrics.categoryTotals]
      .filter((item) => item.spent > 0)
      .sort((left, right) => right.spent - left.spent);
    const total = ranked.reduce((sum, item) => sum + item.spent, 0) || 1;

    const rankedTop = ranked.slice(0, 4);
    const segments = rankedTop.map((item, index) => {
      const start = rankedTop
        .slice(0, index)
        .reduce((sum, current) => sum + current.spent, 0);
      const startPercent = (start / total) * 100;
      const endPercent = ((start + item.spent) / total) * 100;

      return {
        ...item,
        share: Math.round((item.spent / total) * 100),
        startPercent,
        endPercent,
      };
    });

    return { total, topFour: segments, segments };
  }, [metrics.categoryTotals]);

  const trendPoints = useMemo(() => {
    const amounts = weeklyBars.map((bar) => bar.amount);
    return buildPath(amounts, 240, 110);
  }, [weeklyBars]);

  const addExpense = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!draft.title.trim() || !draft.amount || !draft.merchant.trim()) {
      return;
    }

    const amount = Number.parseFloat(draft.amount);

    if (Number.isNaN(amount) || amount <= 0) {
      return;
    }

    const entry: Expense = {
      id: `exp-${crypto.randomUUID()}`,
      title: draft.title.trim(),
      amount,
      category: draft.category,
      date: draft.date,
      merchant: draft.merchant.trim(),
      paymentMethod: draft.paymentMethod,
      note: "",
    };

    setExpenses((current) => [entry, ...current]);
    setDraft(initialDraft);
  };

  const deleteExpense = (id: string) => {
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  };

  const summaryText =
    metrics.budgetRemaining >= 0
      ? `You still have ${formatCurrency(metrics.budgetRemaining, currency)} available in this month's target.`
      : `You are ${formatCurrency(Math.abs(metrics.budgetRemaining), currency)} above this month's target.`;

  const themeRing =
    categoryBreakdown.segments.length > 0
      ? `conic-gradient(
          #2d7a78 0% ${categoryBreakdown.segments[0]?.endPercent ?? 0}%,
          #5f8fd7 ${categoryBreakdown.segments[0]?.endPercent ?? 0}% ${categoryBreakdown.segments[1]?.endPercent ?? categoryBreakdown.segments[0]?.endPercent ?? 0}%,
          #d9894a ${categoryBreakdown.segments[1]?.endPercent ?? categoryBreakdown.segments[0]?.endPercent ?? 0}% ${categoryBreakdown.segments[2]?.endPercent ?? categoryBreakdown.segments[1]?.endPercent ?? categoryBreakdown.segments[0]?.endPercent ?? 0}%,
          #8957c7 ${categoryBreakdown.segments[2]?.endPercent ?? categoryBreakdown.segments[1]?.endPercent ?? categoryBreakdown.segments[0]?.endPercent ?? 0}% 100%
        )`
      : "conic-gradient(#2d7a78 0% 100%)";

  return (
    <>
      <section className="glass-panel rounded-[32px] p-6 sm:p-8">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Expense overview
            </p>
            <h2 className="section-title mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Review spending, budgets, and your monthly summary in one view.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--ink-soft)] sm:text-base">
              Use this overview to log expenses quickly, watch category pressure,
              and keep your monthly target visible without unnecessary detail.
            </p>
          </div>

          <div className="grid w-full gap-3 sm:grid-cols-2 xl:max-w-xl">
            <div className="rounded-[26px] border border-[var(--line)] bg-white/70 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Total tracked
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {formatCurrency(metrics.total, currency)}
              </p>
            </div>
            <div className="rounded-[26px] border border-[var(--line)] bg-white/70 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Avg. expense
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {formatCurrency(metrics.average, currency)}
              </p>
            </div>
            <div className="rounded-[26px] border border-[var(--line)] bg-white/70 px-5 py-4 sm:col-span-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Leading category
              </p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="text-xl font-semibold tracking-tight">
                  {metrics.topCategory.category}
                </p>
                <p className="text-sm text-[var(--ink-soft)]">{summaryText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-[32px] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
                Monthly summary
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                Spending rhythm
              </h3>
            </div>

            <div className="rounded-full bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Display currency
            </div>
          </div>

          <div className="mt-6 max-w-56">
            <label className="block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Currency
              </span>
              <select
                value={currency}
                onChange={(event) =>
                  setCurrency(event.target.value as CurrencyCode)
                }
                className="w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              >
                {Object.entries(currencyMeta).map(([code, meta]) => (
                  <option key={code} value={code}>
                    {code} - {meta.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
            <div className="dark-panel rounded-[28px] p-5 text-white">
              <p className="text-xs uppercase tracking-[0.24em] text-white/65">
                Monthly target
              </p>
              <p className="mt-4 text-3xl font-semibold">
                {formatCurrency(monthlyGoal, currency)}
              </p>
              <p className="mt-3 text-sm text-white/75">
                Remaining: {formatCurrency(metrics.budgetRemaining, currency)}
              </p>

              <svg
                viewBox="0 0 240 110"
                className="mt-6 h-28 w-full"
                role="img"
                aria-label="Weekly spending trend"
              >
                <path
                  d={trendPoints}
                  fill="none"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {weeklyBars.map((bar, index) => {
                  const x = (index / Math.max(weeklyBars.length - 1, 1)) * 240;
                  const y =
                    110 -
                    (bar.amount /
                      Math.max(...weeklyBars.map((item) => item.amount), 1)) *
                      98 -
                    6;

                  return (
                    <circle key={bar.label} cx={x} cy={y} r="4.5" fill="white" />
                  );
                })}
              </svg>
            </div>

            <div className="rounded-[28px] border border-[var(--line)] bg-white/72 p-5">
              <div className="flex h-52 items-end gap-4">
                {weeklyBars.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex flex-1 flex-col items-center gap-3"
                  >
                    <div className="flex h-full w-full items-end rounded-[22px] bg-[rgba(23,35,45,0.05)] p-2">
                      <div
                        className="w-full rounded-[16px] bg-gradient-to-b from-[#74a7c8] to-[#2d7a78]"
                        style={{ height: bar.height }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                        {bar.label}
                      </p>
                      <p className="mt-1 text-sm font-medium">
                        {formatCurrency(bar.amount, currency)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
            Quick add
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">
            Log a new expense
          </h3>

          <form className="mt-6 space-y-4" onSubmit={addExpense}>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Expense title</span>
              <input
                value={draft.title}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, title: event.target.value }))
                }
                className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                placeholder="Lunch, electricity bill, groceries..."
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-medium">Amount</span>
                <input
                  value={draft.amount}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      amount: event.target.value,
                    }))
                  }
                  type="number"
                  min="0"
                  step="0.01"
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                  placeholder="0.00"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Date</span>
                <input
                  value={draft.date}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, date: event.target.value }))
                  }
                  type="date"
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-medium">Category</span>
                <select
                  value={draft.category}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      category: event.target.value as CategoryKey,
                    }))
                  }
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Payment method</span>
                <select
                  value={draft.paymentMethod}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      paymentMethod: event.target.value as Expense["paymentMethod"],
                    }))
                  }
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                >
                  {["Card", "Cash", "Bank transfer", "Wallet"].map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-medium">Merchant</span>
              <input
                value={draft.merchant}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    merchant: event.target.value,
                  }))
                }
                className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                placeholder="Where did you spend it?"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              Save expense
            </button>
          </form>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
        <div className="glass-panel rounded-[32px] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
                Activity feed
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                Logged expenses
              </h3>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search merchant or title"
                className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="rounded-2xl border border-[var(--line)] bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              >
                <option value="All">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="rounded-[24px] border border-[var(--line)] bg-white/70 px-4 py-4"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-lg font-semibold tracking-tight">
                        {expense.title}
                      </p>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryAccent[expense.category]}`}
                      >
                        {expense.category}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-soft)]">
                      {expense.merchant} | {expense.paymentMethod} |{" "}
                      {formatDate(expense.date)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <p className="text-2xl font-semibold tracking-tight">
                      {formatCurrency(expense.amount, currency)}
                    </p>
                    <button
                      type="button"
                      onClick={() => deleteExpense(expense.id)}
                      className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel rounded-[32px] p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
              Category summary
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Spend distribution
            </h3>

            <div className="mt-6 grid gap-5 md:grid-cols-[0.72fr_1.28fr]">
              <div className="flex items-center justify-center">
                <div
                  className="relative h-40 w-40 rounded-full"
                  style={{ background: themeRing }}
                >
                  <div className="absolute inset-[18px] flex items-center justify-center rounded-full bg-[var(--panel-strong)] text-center">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                        Tracked
                      </p>
                      <p className="mt-1 text-xl font-semibold">
                        {formatCurrency(categoryBreakdown.total, currency)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {categoryBreakdown.topFour.map((item) => (
                  <div
                    key={item.category}
                    className="rounded-[22px] border border-[var(--line)] bg-white/68 p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold">{item.category}</p>
                        <p className="mt-1 text-sm text-[var(--ink-soft)]">
                          {formatCurrency(item.spent, currency)}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-[var(--accent)]">
                        {item.share}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[32px] p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
              Budget watch
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Category pressure
            </h3>

            <div className="mt-6 space-y-4">
              {metrics.categoryTotals.map((item) => (
                <div
                  key={item.category}
                  className="rounded-[24px] border border-[var(--line)] bg-white/65 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold">{item.category}</p>
                      <p className="mt-1 text-sm text-[var(--ink-soft)]">
                        {formatCurrency(item.spent, currency)} of{" "}
                        {formatCurrency(item.budget, currency)}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {Math.round(item.progress)}%
                    </p>
                  </div>
                  <div className="mt-3 h-3 rounded-full bg-[rgba(23,35,45,0.08)]">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-[#74a7c8] to-[#2d7a78]"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
