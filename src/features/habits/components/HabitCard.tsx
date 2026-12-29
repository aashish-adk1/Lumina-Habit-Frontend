import { Link } from "react-router-dom";
import { cn } from "cn";
import { LuChevronRight, LuFlame } from "react-icons/lu";

import {
  KIND_ICON,
  KIND_LABEL,
  STATUS_LABEL,
  type Habit,
  type HabitStatus,
} from "../data";

type HabitCardProps = {
  habit: Habit;
  view: "list" | "grid";
};

function StatusBadge({ status }: { status: HabitStatus }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em]",
        status === "completed"
          ? "bg-foreground text-background"
          : status === "on-track"
            ? "bg-muted text-foreground"
            : status === "archived"
              ? "bg-muted text-muted-foreground"
              : "border border-border text-muted-foreground",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

function RecentProgress({ recent }: { recent: boolean[] }) {
  const count = recent.filter(Boolean).length;

  return (
    <div className="shrink-0">
      <div
        role="img"
        aria-label={`Completed ${count} of the last 7 days`}
        className="flex gap-1"
      >
        {recent.map((done, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={cn(
              "h-4 w-1.5 rounded-full",
              done ? "bg-foreground" : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="mt-1 text-[10px] text-muted-foreground">{count}/7 days</p>
    </div>
  );
}

export default function HabitCard({ habit, view }: HabitCardProps) {
  const isGrid = view === "grid";
  const HabitIcon = habit.icon;
  const KindIcon = KIND_ICON[habit.kind];

  return (
    <Link
      to={`/dashboard/habits/${habit.id}`}
      aria-label={`Open ${habit.title} habit details`}
      className={cn(
        "group block cursor-pointer rounded-xl border border-border bg-background transition-all",
        "hover:border-foreground/30 hover:bg-muted/30",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isGrid ? "flex h-full flex-col p-5" : "px-4 py-4 sm:px-5",
        habit.status === "archived" && "bg-muted/20",
      )}
    >
      <div
        className={cn(
          isGrid
            ? "flex items-start justify-between gap-3"
            : "flex flex-wrap items-center gap-x-4 gap-y-3",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-foreground">
            <HabitIcon className="size-[18px]" />
          </span>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-medium tracking-[-0.02em]">
              {habit.title}
            </h3>
            <p className="mt-1 truncate text-xs text-muted-foreground">
              {habit.cue}
            </p>
            {!isGrid && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                <span>{habit.frequency}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <KindIcon className="size-3" />
                  {KIND_LABEL[habit.kind]}
                </span>
              </div>
            )}
          </div>
        </div>

        {isGrid && <StatusBadge status={habit.status} />}
      </div>

      {isGrid && (
        <>
          <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
            {habit.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
            <span>{habit.frequency}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <KindIcon className="size-3" />
              {KIND_LABEL[habit.kind]}
            </span>
          </div>
        </>
      )}

      <div
        className={cn(
          "flex items-center gap-5",
          isGrid
            ? "mt-auto border-t border-border pt-4"
            : "mt-3 justify-end border-t border-border pt-3 sm:mt-0 sm:border-0 sm:pt-0",
        )}
      >
        <RecentProgress recent={habit.recent} />

        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground">
          <LuFlame className="size-3.5" />
          {habit.streak} day{habit.streak === 1 ? "" : "s"}
        </span>

        {!isGrid && <StatusBadge status={habit.status} />}

        <LuChevronRight
          className={cn(
            "ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5",
            !isGrid && "hidden sm:block",
          )}
        />
      </div>
    </Link>
  );
}
