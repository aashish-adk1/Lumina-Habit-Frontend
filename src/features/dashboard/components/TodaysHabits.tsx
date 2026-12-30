import HabitRow from "./HabitRow";
import type { Habit } from "../data";

type TodaysHabitsProps = {
  habits: Habit[];
  completedCount: number;
  remaining: number;
  onToggle: (id: string) => void;
  onCountChange: (id: string, next: number) => void;
};

export default function TodaysHabits({
  habits,
  completedCount,
  remaining,
  onToggle,
  onCountChange,
}: TodaysHabitsProps) {
  return (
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
            {completedCount} completed · {remaining} remaining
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
            onToggle={() => onToggle(habit.id)}
            onCountChange={(next) => onCountChange(habit.id, next)}
          />
        ))}
      </ul>

      <div className="border-t border-border px-5 py-4 sm:px-6">
        <p className="text-xs text-muted-foreground">
          Check-offs and counts save as you go. Timers live in Focus mode.
        </p>
      </div>
    </section>
  );
}
