import { LuCheck, LuFlame, LuTimer } from "react-icons/lu";
import type { IconType } from "react-icons";

import { habitStreak, type Habit } from "../data";

type DashboardSummaryProps = {
  completedCount: number;
  total: number;
  minutesSpent: number;
  focusHabitCount: number;
  topStreakHabit: Habit;
};

type SummaryStat = {
  label: string;
  value: string;
  caption: string;
  icon: IconType;
};

export default function DashboardSummary({
  completedCount,
  total,
  minutesSpent,
  focusHabitCount,
  topStreakHabit,
}: DashboardSummaryProps) {
  const remaining = total - completedCount;

  const stats: SummaryStat[] = [
    {
      label: "Completed today",
      value: `${completedCount} / ${total}`,
      caption: remaining === 0 ? "All done for today" : `${remaining} still to go`,
      icon: LuCheck,
    },
    {
      label: "Time spent",
      value: `${minutesSpent}m`,
      caption: `Across ${focusHabitCount} focus habits`,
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
  );
}
