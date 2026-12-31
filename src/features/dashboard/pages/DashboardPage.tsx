import { useState } from "react";

import DashboardSummary from "../components/DashboardSummary";
import FocusModeCard from "../components/FocusModeCard";
import TodaysHabits from "../components/TodaysHabits";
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

  function handleToggle(id: string) {
    updateHabit(id, (current) => ({
      ...current,
      progress: isHabitComplete(current) ? 0 : current.target,
    }));
  }

  function handleCountChange(id: string, next: number) {
    updateHabit(id, (current) => ({
      ...current,
      progress: Math.max(0, Math.min(current.target, next)),
    }));
  }

  return (
    <>
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            {dateLabel}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-tighter">
            {greeting}, Alex.
          </h1>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground">
            {remaining === 0
              ? "Every habit is done for today. That is a full set."
              : `${completedCount} of ${habits.length} habits done. A small step now makes tomorrow easier.`}
          </p>
        </div>
      </section>

      <DashboardSummary
        completedCount={completedCount}
        total={habits.length}
        minutesSpent={minutesSpent}
        focusHabitCount={timerHabits.length}
        topStreakHabit={topStreakHabit}
      />

      <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <TodaysHabits
          habits={habits}
          completedCount={completedCount}
          remaining={remaining}
          onToggle={handleToggle}
          onCountChange={handleCountChange}
        />

        <div className="space-y-5">
          <WeekOverview
            today={today}
            completedCount={completedCount}
            total={habits.length}
          />
          <FocusModeCard />
        </div>
      </div>
    </>
  );
}
