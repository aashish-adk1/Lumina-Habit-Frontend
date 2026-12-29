import { cn } from "cn";
import { CiCalculator1 } from "react-icons/ci";
import {
  LuCheck,
  LuFlame,
  LuMinus,
  LuPlay,
  LuPlus,
  LuTimer,
} from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { habitStreak, isHabitComplete, type Habit } from "../data";

type HabitRowProps = {
  habit: Habit;
  onToggle: () => void;
  onCountChange: (next: number) => void;
};

const KIND_LABEL: Record<Habit["kind"], string> = {
  timer: "Timer",
  checkbox: "Check-in",
  count: "Counter",
};

export default function HabitRow({
  habit,
  onToggle,
  onCountChange,
}: HabitRowProps) {
  const complete = isHabitComplete(habit);
  const percent = Math.min(
    100,
    Math.round((habit.progress / habit.target) * 100),
  );
  const streak = habitStreak(habit);
  const Icon =
    habit.kind === "timer"
      ? LuTimer
      : habit.kind === "checkbox"
        ? LuCheck
        : CiCalculator1;

  const progressLabel =
    habit.kind === "checkbox"
      ? complete
        ? "Done today"
        : "Not done yet"
      : `${habit.progress} / ${habit.target} ${habit.unit}`;

  return (
    <li className="px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-center sm:gap-5">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-muted text-foreground",
              complete && "border-foreground bg-foreground text-background",
            )}
          >
            <Icon className="size-[18px]" />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-medium tracking-[-0.02em]">
                {habit.title}
              </h3>
              <span className="rounded-full border border-border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {KIND_LABEL[habit.kind]}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{habit.cue}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
            <span>{progressLabel}</span>
            <span className="tabular-nums">{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={`${habit.title} progress`}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-foreground transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-muted-foreground">
            <LuFlame className="size-3.5" />
            {streak} day{streak === 1 ? "" : "s"}
          </span>

          {habit.kind === "checkbox" && (
            <Checkbox
              checked={complete}
              onCheckedChange={onToggle}
              aria-label={`Mark ${habit.title} as ${complete ? "not done" : "done"}`}
              className="size-5 cursor-pointer rounded-md"
            />
          )}

          {habit.kind === "count" && (
            <div className="inline-flex items-center rounded-full border border-border">
              <button
                type="button"
                onClick={() => onCountChange(habit.progress - 1)}
                disabled={habit.progress <= 0}
                aria-label={`Decrease ${habit.title} count`}
                className="grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              >
                <LuMinus className="size-3.5" />
              </button>
              <span className="min-w-11 text-center text-xs font-medium tabular-nums">
                {habit.progress}/{habit.target}
              </span>
              <button
                type="button"
                onClick={() => onCountChange(habit.progress + 1)}
                disabled={complete}
                aria-label={`Increase ${habit.title} count`}
                className="grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              >
                <LuPlus className="size-3.5" />
              </button>
            </div>
          )}

          {habit.kind === "timer" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              title="Timer available in focus mode"
              aria-label={`Start ${habit.title} timer`}
              className="h-8 cursor-pointer rounded-full px-3 text-xs"
            >
              <LuPlay className="size-3" fill="currentColor" />
              Start
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
