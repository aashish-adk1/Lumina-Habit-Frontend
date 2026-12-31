import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh bg-background">
      <div className="flex min-h-svh flex-1 flex-col">
        <header className="flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-6">
          <Link
            to="/"
            aria-label="Lumina Habit home"
            className="flex w-fit items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo />
          </Link>

          <ThemeToggle />
        </header>

        <div className="flex flex-1 items-center justify-center px-5 pb-10 sm:px-8">
          <div className="w-full max-w-100">{children}</div>
        </div>

        <footer className="px-5 pb-6 text-center text-[11px] text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} Lumina Habit
        </footer>
      </div>

      <aside className="hidden w-full max-w-md flex-col justify-between gap-10 border-l border-border bg-muted/40 p-10 lg:flex xl:max-w-lg xl:p-14">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Built for consistency
          </p>

          <h2 className="mt-4 text-[28px] font-semibold leading-[1.1] tracking-[-0.04em] text-foreground xl:text-[32px]">
            Small habits.
            <br />
            Steady progress.
          </h2>
        </div>

        <img
          src="/dashboard-preview.png"
          alt="Lumina Habit dashboard"
          className="w-full rounded-xl border border-border dark:hidden"
        />
        <img
          src="/dashboard-preview-dark.png"
          alt="Lumina Habit dashboard"
          className="hidden w-full rounded-xl border border-border dark:block"
        />

        <div className="border-t border-border pt-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            “Two of five habits done. A small step now makes tomorrow easier.”
          </p>

          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            The daily check-in
          </p>
        </div>
      </aside>
    </main>
  );
}
