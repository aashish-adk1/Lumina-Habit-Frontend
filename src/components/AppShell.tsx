import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "cn";
import { LuMaximize2 } from "react-icons/lu";

import ThemeToggle from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import DashboardNav from "@/features/dashboard/components/DashboardNav";
import UserMenu from "@/features/dashboard/components/UserMenu";
import Logo from "@/components/Logo";

export type AppSection =
  | "Dashboard"
  | "Habits"
  | "Stats"
  | "Focus Timer"
  | "Settings";

type AppShellProps = {
  children: ReactNode;
  active?: AppSection;
  breadcrumb?: string[];
  sidebarNote?: string;
};

export default function AppShell({
  children,
  active = "Dashboard",
  breadcrumb,
  sidebarNote = "Small steps, repeated often. That is the whole method.",
}: AppShellProps) {
  const trail = breadcrumb ?? [active];

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-border bg-background px-5 py-7 lg:flex">
        <Link
          to="/dashboard"
          aria-label="Lumina Habit dashboard"
          className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        <div className="mt-10">
          <p className="px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Workspace
          </p>
          <DashboardNav className="mt-3" active={active} />
        </div>

        <div className="mt-auto rounded-xl border border-border bg-muted/30 p-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Today&apos;s focus
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            {sidebarNote}
          </p>
        </div>
      </aside>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-5 sm:px-8 lg:h-[72px] lg:px-10">
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                aria-label="Lumina Habit dashboard"
                className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <Logo />
              </Link>

              <div className="hidden items-center gap-2 text-[13px] text-muted-foreground lg:flex">
                <span>Workspace</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                {trail.slice(0, -1).map((part) => (
                  <span key={part} className="flex items-center gap-2">
                    {part}
                    <span aria-hidden="true" className="text-border">
                      /
                    </span>
                  </span>
                ))}
                <span className="font-medium text-foreground">
                  {trail[trail.length - 1]}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Link
                to="/dashboard/focus"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "hidden h-9 cursor-pointer gap-2 rounded-full px-4 text-[13px] sm:inline-flex",
                )}
              >
                <LuMaximize2 className="size-4" />
                Focus mode
              </Link>
              <Link
                to="/dashboard/focus"
                aria-label="Focus mode"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-lg" }),
                  "cursor-pointer rounded-full sm:hidden",
                )}
              >
                <LuMaximize2 className="size-4" />
              </Link>

              <UserMenu />
            </div>
          </div>

          <div className="border-t border-border lg:hidden">
            <div className="mx-auto w-full max-w-[1400px] px-3 py-2 sm:px-6">
              <DashboardNav variant="mobile" active={active} />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pt-10">
          {children}
        </main>
      </div>
    </div>
  );
}
