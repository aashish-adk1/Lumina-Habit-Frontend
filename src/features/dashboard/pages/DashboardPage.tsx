import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "cn";
import {
  LuArrowRight,
  LuCheck,
  LuFlame,
  LuMaximize2,
  LuPlus,
  LuTimer,
} from "react-icons/lu";

import AppShell from "@/components/AppShell";
import { buttonVariants } from "@/components/ui/button";
import HabitRow from "../components/HabitRow";
import WeekOverview from "../components/WeekOverview";
import {
  HABITS,
  habitStreak,
  isHabitComplete,
  type Habit,
} from "../data";

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>(HABITS);
  const today = new Date();

  const completedCount = habits.filter(isHabitComplete).length;
  const remaining = habits.length - completedCount;
  const timerHabits = habits.filter((habit) => habit.kind === "timer");
  const minutesSpent = timerHabits.reduce(
    (sum, habit) => sum + habit.progress,
    0,
  );
  const topStreakHabit = habits.reduce((best, habit) =>
    habitStreak(habit) > habitStreak(best) ? habit : best,
  );

  const hour = today.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(today);

  function updateHabit(id: string, updater: (habit: Habit) => Habit) {
    setHabits((current) =>
      current.map((habit) => (habit.id === id ? updater(habit) : habit)),
    );
  }

  const stats = [
    {
      label: "Completed today",
      value: `${completedCount} / ${habits.length}`,
      caption: remaining === 0 ? "All done for today" : `${remaining} still to go`,
      icon: LuCheck,
    },
    {
      label: "Time spent",
      value: `${minutesSpent}m`,
      caption: `Across ${timerHabits.length} focus habits`,
      icon: LuTimer,
    },
    {
      label: "Best streak",
      value: `${habitStreak(topStreakHabit)} days`,
      caption: topStreakHabit.title,
      icon: LuFlame,
    },
  ];

  return (
    <AppShell
      active="Dashboard"
      sidebarNote={
        remaining === 0
          ? "Everything is done. Enjoy the space."
          : `${remaining} habit${remaining === 1 ? "" : "s"} left. Start with the smallest one.`
      }
    >
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            {dateLabel}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            {greeting}, Alex.
          </h1>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground">
            {remaining === 0
              ? "Every habit is done for today. That is a full set."
              : `${completedCount} of ${habits.length} habits done. A small step now makes tomorrow easier.`}
          </p>
        </div>

        <button
          type="button"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-10 cursor-pointer rounded-full px-4 text-[13px]",
          )}
        >
          <LuPlus className="size-4" />
          New habit
        </button>
      </section>

      <section
        aria-label="Today at a glance"
        className="mt-8 overflow-hidden rounded-2xl border border-border bg-border"
      >
        <div className="grid gap-px sm:grid-cols-3">
          {stats.map(({ label, value, caption, icon: Icon }) => (
            <div key={label} className="bg-background px-5 py-5 sm:px-6 sm:py-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </p>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Icon className="size-3.5" />
                </span>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                {value}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section
          aria-labelledby="todays-habits"
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-5 sm:px-6">
            <div>
              <h2
                id="todays-habits"
                className="text-[15px] font-semibold tracking-[-0.02em]"
              >
                Today&apos;s habits
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {completedCount} complete · {remaining} remaining
              </p>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {habits.length} habits
            </span>
          </div>

          <ul className="divide-y divide-border">
            {habits.map((habit) => (
              <HabitRow
                key={habit.id}
                habit={habit}
                onToggle={() =>
                  updateHabit(habit.id, (current) => ({
                    ...current,
                    progress: isHabitComplete(current) ? 0 : current.target,
                  }))
                }
                onCountChange={(next) =>
                  updateHabit(habit.id, (current) => ({
                    ...current,
                    progress: Math.max(0, Math.min(current.target, next)),
                  }))
                }
              />
            ))}
          </ul>

          <div className="border-t border-border px-5 py-4 sm:px-6">
            <p className="text-xs text-muted-foreground">
              Check-offs and counts save as you go. Timers live in Focus mode.
            </p>
          </div>
        </section>

        <div className="space-y-5">
          <WeekOverview
            today={today}
            completedCount={completedCount}
            total={habits.length}
          />

          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-foreground">
                <LuMaximize2 className="size-4" />
              </span>
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
                  Focus mode
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  One habit, one timer, nothing else on the screen.
                </p>
              </div>
            </div>

            <Link
              to="/dashboard/focus"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "mt-5 flex w-full cursor-pointer rounded-full text-[13px]",
              )}
            >
              Enter focus mode
              <LuArrowRight className="size-4" />
            </Link>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
