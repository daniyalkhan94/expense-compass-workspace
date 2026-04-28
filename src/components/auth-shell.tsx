"use client";

import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";

type AuthShellProps = {
  mode: "signin" | "signup";
};

export function AuthShell({ mode }: AuthShellProps) {
  const isSignup = mode === "signup";

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-8 sm:px-10 lg:px-12">
      <div className="soft-grid absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col gap-6 lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <section className="dark-panel rounded-[36px] p-8 text-white sm:p-10">
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <BrandMark href="/" invert subtitle={isSignup ? "Create account" : "Sign in"} />
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                {isSignup
                  ? "Set up your account and get your workspace ready."
                  : "Sign in and continue with your personal finance workspace."}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/72 sm:text-base">
                {isSignup
                  ? "Create your profile, confirm your details, and move straight into the dashboard."
                  : "Use a clean sign-in flow to return to your dashboard, review expenses, and keep your monthly budget in view."}
              </p>
            </div>

            <div className="grid gap-3">
              <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                <p className="text-sm font-semibold">Guided setup</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  {isSignup
                    ? "Start with your name, email, and password so your account is ready in one step."
                    : "Enter your email and password, then continue into the main workspace."}
                </p>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                <p className="text-sm font-semibold">Clear navigation</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  {isSignup
                    ? "Once your details are entered, you can continue directly to the dashboard overview."
                    : "This route keeps the return journey simple so the dashboard is always one step away."}
                </p>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                <p className="text-sm font-semibold">Focused workspace</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  {isSignup
                    ? "Keep the setup light so you can reach the dashboard quickly and start reviewing expenses."
                    : "Review the dashboard in a calm, focused layout built for quick decision-making."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[36px] p-8 sm:p-10">
          <div className="mx-auto max-w-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  {isSignup ? "Sign up" : "Sign in"}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  {isSignup ? "Create your account" : "Welcome back"}
                </h2>
              </div>

              <Link
                href="/"
                className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm font-medium text-[var(--foreground)]"
              >
                Home
              </Link>
            </div>

            <form className="mt-8 space-y-4">
              {isSignup ? (
                <label className="block space-y-2">
                  <span className="text-sm font-medium">Full name</span>
                  <input
                    defaultValue="Aaliyah Khan"
                    className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                  />
                </label>
              ) : null}

              <label className="block space-y-2">
                <span className="text-sm font-medium">Email</span>
                <input
                  type="email"
                  defaultValue="you@example.com"
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Password</span>
                <input
                  type="password"
                  defaultValue="securepass"
                  className="w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                />
              </label>

              <Link
                href="/dashboard"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                {isSignup ? "Create account and continue" : "Sign in to dashboard"}
              </Link>
            </form>

            <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-white/70 p-5">
              <p className="text-sm font-semibold">
                {isSignup ? "What you set up here" : "What happens next"}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                {isSignup
                  ? "Your account details set the stage for a clean dashboard flow and a faster start inside the workspace."
                  : "After signing in, you land in the main dashboard where expenses, budgets, summary, and profile views are available from the sidebar."}
              </p>
            </div>

            <p className="mt-6 text-sm text-[var(--ink-soft)]">
              {isSignup ? "Already have an account?" : "Need a new account?"}{" "}
              <Link
                href={isSignup ? "/signin" : "/signup"}
                className="font-semibold text-[var(--accent)]"
              >
                {isSignup ? "Sign in instead" : "Create one here"}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
