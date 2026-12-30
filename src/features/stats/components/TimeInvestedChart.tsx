import { cn } from "cn";
import {
  TARGET_HOURS,
  Y_TICKS,
  formatHours,
  percentFromBottom,
  type DayPoint,
} from "../data";

export default function TimeInvestedChart({ points }: { points: DayPoint[] }) {
  const dense = points.length > 12;

  return (
    <section
      aria-labelledby="time-invested"
      className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2
            id="time-invested"
            className="text-[15px] font-semibold tracking-[-0.02em]"
          >
            Time invested per day
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Daily duration against the targeted baseline of 2.5 hours
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[2px] bg-foreground"
            />
            Target met (≥ 2.5h)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[2px] bg-foreground/20"
            />
            Partial
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-4 border-t border-dashed border-foreground/60"
            />
            Target line (2.5h)
          </span>
        </div>
      </div>

      <div className="mt-7 overflow-x-auto pb-1">
        <div className={cn(dense ? "min-w-[560px]" : "min-w-[320px]")}>
          <div className="flex gap-3">
            <div className="relative h-56 w-6 shrink-0">
              {Y_TICKS.map((tick) => (
                <span
                  key={tick}
                  className="absolute right-0 -translate-y-1/2 text-[10px] tabular-nums text-muted-foreground"
                  style={{
                    top: `${100 - percentFromBottom(tick)}%`,
                  }}
                >
                  {tick}h
                </span>
              ))}
            </div>

            <div className="relative h-56 flex-1">
              {Y_TICKS.map((tick) => (
                <span
                  key={tick}
                  aria-hidden="true"
                  className="absolute inset-x-0 border-t border-border"
                  style={{ top: `${100 - percentFromBottom(tick)}%` }}
                />
              ))}

              <span
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-dashed border-foreground/50"
                style={{ top: `${100 - percentFromBottom(TARGET_HOURS)}%` }}
              />

              <div className="absolute inset-0 flex items-end gap-[3px] sm:gap-1.5">
                {points.map((point) => {
                  const met = point.hours >= TARGET_HOURS;

                  return (
                    <div
                      key={point.name}
                      role="img"
                      title={`${point.name}: ${formatHours(point.hours)}`}
                      aria-label={`${point.name}: ${formatHours(point.hours)}${met ? ", target met" : ", partial"}`}
                      className="group flex h-full flex-1 items-end"
                    >
                      <div
                        className={cn(
                          "w-full rounded-t-[3px] transition-opacity",
                          met ? "bg-foreground" : "bg-foreground/20",
                          "group-hover:opacity-75",
                        )}
                        style={{
                          height: `${percentFromBottom(point.hours)}%`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2 flex gap-3">
            <div className="w-6 shrink-0" />
            <div className="flex flex-1 gap-[3px] sm:gap-1.5">
              {points.map((point) => (
                <span
                  key={point.name}
                  className={cn(
                    "flex-1 text-center tabular-nums text-muted-foreground",
                    dense ? "text-[9px] sm:text-[10px]" : "text-[10px]",
                  )}
                >
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
