import { cn } from "cn";

import { Card } from "@/components/ui/card";
import { WEEK_DAYS, WEEK_HISTORY } from "../data";

type WeekOverviewProps = {
  today: Date;
  completedCount: number;
  total: number;
};

export default function WeekOverview({
  today,
  completedCount,
  total,
}: WeekOverviewProps) {
  const todayIndex = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - todayIndex);

  const days = WEEK_DAYS.map((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      label,
      date: date.getDate(),
      count:
        index < todayIndex
          ? WEEK_HISTORY[index]
          : index === todayIndex
            ? completedCount
            : null,
    };
  });

  const loggedDays = days.filter((day) => day.count !== null);
  const average = loggedDays.length
    ? loggedDays.reduce((sum, day) => sum + (day.count ?? 0), 0) /
      loggedDays.length
    : 0;

  const rangeFormatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  });
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return (
    <Card className="gap-0 rounded-2xl border border-border py-0 ring-0">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
              This week
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {rangeFormatter.format(monday)} – {rangeFormatter.format(sunday)}
            </p>
          </div>
          <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            {loggedDays.length} logged
          </span>
        </div>

        <div className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2">
          {days.map((day, index) => {
            const isToday = index === todayIndex;
            const ariaLabel =
              day.count === null
                ? `${day.label}: no data yet`
                : `${day.label}: ${day.count} of ${total} habits complete`;

            return (
              <div
                key={day.label}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl border px-1 py-3",
                  isToday
                    ? "border-foreground bg-muted/40"
                    : "border-transparent",
                )}
              >
                <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  {day.label.slice(0, 2)}
                </span>
                <span className="text-xs font-medium tabular-nums">
                  {day.date}
                </span>

                <div
                  role="img"
                  aria-label={ariaLabel}
                  className="flex h-16 w-full items-end justify-center rounded-lg bg-muted/60 p-1"
                >
                  <div
                    className={cn(
                      "w-full rounded-[4px] transition-all",
                      day.count === null ? "bg-transparent" : "bg-foreground",
                    )}
                    style={{
                      height:
                        day.count === null
                          ? 0
                          : `${Math.max(12, (day.count / total) * 100)}%`,
                    }}
                  />
                </div>

                <span className="text-[9px] tabular-nums text-muted-foreground">
                  {day.count === null ? "—" : `${day.count}/${total}`}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
          <span>Daily average</span>
          <span className="font-medium text-foreground tabular-nums">
            {average.toFixed(1)} / {total}
          </span>
        </div>
      </div>
    </Card>
  );
}
