import { cn } from "cn";
import { LuCircleCheck, LuDownload } from "react-icons/lu";

import { buttonVariants } from "@/components/ui/button";
import {
  HEAT_CELL_CLASS,
  LEGEND_SWATCHES,
  WEEKLY_CONSISTENCY,
  WEEK_DAYS,
} from "../data";
import { exportConsistencyCsv } from "../lib/exportConsistencyCsv";

export default function WeeklyConsistency() {
  return (
    <section
      aria-labelledby="weekly-consistency"
      className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6 lg:p-8"
    >
      <div className="grid gap-8 xl:grid-cols-[minmax(0,300px)_minmax(0,700px)] xl:justify-between">
        <div className="flex flex-col">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Weekly cadence
          </p>
          <h2
            id="weekly-consistency"
            className="mt-3 text-[clamp(1.35rem,2vw,1.6rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
          >
            Weekly consistency breakdown
          </h2>
          <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-muted-foreground">
            Daily cadence and intensity across your habit routine.
          </p>

          <div className="mt-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Intensity
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Less consistent</span>
              {LEGEND_SWATCHES.map((swatch) => (
                <span
                  key={swatch}
                  aria-hidden="true"
                  className={cn("size-3 rounded-[3px]", swatch)}
                />
              ))}
              <span>High focus</span>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 border-t border-border pt-5">
            <LuCircleCheck className="mt-0.5 size-4 shrink-0 text-foreground" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Strongest performance cluster:{" "}
              <span className="font-medium text-foreground">
                Tuesday &amp; Thursday mornings
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={exportConsistencyCsv}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "mt-5 h-9 w-fit cursor-pointer rounded-full px-4 text-xs",
            )}
          >
            <LuDownload className="size-3.5" />
            Export CSV log
          </button>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[540px] xl:min-w-0">
            <div className="grid grid-cols-[minmax(112px,1.15fr)_repeat(7,minmax(0,1fr))] gap-2 px-1">
              <span className="py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Habit
              </span>
              {WEEK_DAYS.map((day) => (
                <span
                  key={day}
                  className="py-1 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {day.slice(0, 3)}
                </span>
              ))}
            </div>

            <ul className="mt-2 space-y-2">
              {WEEKLY_CONSISTENCY.map(({ title, icon: Icon, cells }) => (
                <li
                  key={title}
                  className="grid grid-cols-[minmax(112px,1.15fr)_repeat(7,minmax(0,1fr))] items-center gap-2"
                >
                  <div className="flex h-11 items-center gap-2 rounded-xl bg-muted/60 px-3">
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="truncate text-[12px] font-medium">
                      {title}
                    </span>
                  </div>
                  {cells.map((cell, index) => (
                    <div
                      key={`${title}-${WEEK_DAYS[index]}`}
                      title={`${title} · ${WEEK_DAYS[index]}: ${cell.label}`}
                      className={cn(
                        "flex h-11 items-center justify-center rounded-xl text-[12px] font-medium tabular-nums transition-colors",
                        HEAT_CELL_CLASS[cell.level],
                      )}
                    >
                      {cell.label}
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
