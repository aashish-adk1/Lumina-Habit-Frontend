import { cn } from "cn";
import { TIME_BY_HABIT } from "../data";

export default function HabitTimeBreakdown() {
  return (
    <section
      aria-labelledby="habit-time"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            id="habit-time"
            className="text-[15px] font-semibold tracking-[-0.02em]"
          >
            Which habit gets the most time?
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Comparative breakdown of logged effort by individual routine.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
          54h 20m total
        </span>
      </div>

      <ul className="mt-7 space-y-5">
        {TIME_BY_HABIT.map(({ title, icon: Icon, time, percent, barClassName }) => (
          <li key={title}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate text-[13px] font-medium">
                  {title}
                </span>
              </div>
              <div className="flex shrink-0 items-baseline gap-2 text-[13px] tabular-nums">
                <span className="font-medium">{time}</span>
                <span className="text-[11px] text-muted-foreground">
                  {percent}%
                </span>
              </div>
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-muted">
              <div
                role="img"
                aria-label={`${title}: ${percent}% of tracked time`}
                className={cn("h-full rounded-full", barClassName)}
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/50 px-4 py-3 text-xs">
        <span className="text-muted-foreground">Dominant focus ratio</span>
        <span className="font-medium tabular-nums">
          Intellectual: 82% · Health &amp; Mind: 18%
        </span>
      </div>
    </section>
  );
}
