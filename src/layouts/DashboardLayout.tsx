import { Link, Outlet } from "react-router-dom";
import { cn } from "cn";
import { LuMaximize2 } from "react-icons/lu";

import ThemeToggle from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import DashboardNav from "@/components/DashboardNav";
import UserMenu from "@/components/UserMenu";
import Logo from "@/components/Logo";

export default function DashboardLayout() {
  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-66 flex-col border-r border-border bg-background px-5 py-7 lg:flex">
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
          <DashboardNav className="mt-3" />
        </div>

        <div className="mt-auto rounded-xl border border-border bg-muted/30 p-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Today&apos;s focus
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            Small steps, repeated often. That is the whole method.
          </p>
        </div>
      </aside>

      <div className="lg:pl-66">
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-350 items-center justify-between gap-3 px-5 sm:px-8 lg:h-18 lg:px-10">
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                aria-label="Lumina Habit dashboard"
                className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <Logo />
              </Link>

              <span className="hidden text-[13px] font-medium text-foreground lg:inline">
                Workspace
              </span>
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
            <div className="mx-auto w-full max-w-350 px-3 py-2 sm:px-6">
              <DashboardNav variant="mobile" />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-350 px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pt-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
