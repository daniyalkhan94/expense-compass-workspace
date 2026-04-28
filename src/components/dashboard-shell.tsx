import Link from "next/link";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";

export type DashboardSection =
  | "dashboard"
  | "expenses"
  | "budgets"
  | "summary"
  | "profile";

type DashboardShellProps = {
  activeSection: DashboardSection;
  children: ReactNode;
};

const navigation = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard" },
  { id: "expenses", label: "Expenses", href: "/dashboard/expenses" },
  { id: "budgets", label: "Budgets", href: "/dashboard/budgets" },
  { id: "summary", label: "Summary", href: "/dashboard/summary" },
  { id: "profile", label: "Profile", href: "/dashboard/profile" },
] as const;

export function DashboardShell({
  activeSection,
  children,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="glass-panel rounded-[32px] p-6">
          <div className="space-y-8">
            <BrandMark subtitle="Workspace" />

            <div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight">
                Your money workspace
              </h1>
              <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">
                Review spending, track budgets, and move through each part of
                the workspace from one clean navigation shell.
              </p>
            </div>

            <nav className="space-y-3 text-sm">
              {navigation.map((item) => {
                const isActive = item.id === activeSection;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`block rounded-2xl px-4 py-3 transition ${
                      isActive
                        ? "bg-[var(--accent)] text-white shadow-[0_16px_30px_rgba(45,122,120,0.22)]"
                        : "bg-white/60 text-[var(--ink-soft)] hover:bg-white/85 hover:text-[var(--accent)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="dark-panel rounded-[28px] p-5 text-white">
              <p className="text-xs uppercase tracking-[0.25em] text-white/65">
                Overview
              </p>
              <p className="mt-4 text-sm leading-7 text-white/78">
                Keep the workspace simple: clear navigation, readable cards, and
                focused content on every destination page.
              </p>
            </div>
          </div>
        </aside>

        <main className="space-y-4">
          <div className="flex items-center justify-between rounded-full border border-[var(--line)] bg-white/75 px-5 py-3 backdrop-blur">
            <BrandMark subtitle="Dashboard" />
            <Link
              href="/"
              className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Back to home
            </Link>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
