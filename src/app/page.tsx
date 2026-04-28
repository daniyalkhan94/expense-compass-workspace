import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="soft-grid absolute inset-0 opacity-45" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between rounded-full border border-[var(--line)] bg-white/70 px-5 py-3 backdrop-blur">
          <BrandMark subtitle="Personal finance" />

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/signin"
              className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95"
            >
              Sign up
            </Link>
          </div>
        </header>

        <div className="flex flex-1 items-center justify-center py-16">
          <div className="glass-panel w-full rounded-[40px] p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,122,120,0.18)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                Clear personal finance workspace
              </div>

              <h1 className="section-title mt-8 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                Track expenses with a cleaner view of your spending.
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[var(--ink-soft)] sm:text-xl">
                A professional workspace for recording expenses, reviewing
                budgets, and moving through your finance dashboard with clarity.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/signup"
                  className="inline-flex min-w-44 items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Create account
                </Link>
                <Link
                  href="/signin"
                  className="inline-flex min-w-44 items-center justify-center rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
