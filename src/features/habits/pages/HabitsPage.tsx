import { useState } from "react";
import { cn } from "cn";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {
  LuArchive,
  LuChevronDown,
  LuLayoutGrid,
  LuList,
  LuListChecks,
  LuPlus,
  LuSearch,
  LuSearchX,
  LuX,
} from "react-icons/lu";

import AppShell from "@/components/AppShell";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import HabitCard from "../components/HabitCard";
import SortMenu, { type SortKey } from "../components/SortMenu";
import {
  ARCHIVED_HABITS,
  HABITS,
  KIND_ICON,
  KIND_LABEL,
  STATUS_LABEL,
  recentCount,
  type HabitKind,
  type HabitStatus,
} from "../data";

type TypeFilter = "all" | HabitKind;
type StatusFilter = "all" | HabitStatus;

const COLLAPSED_LIMIT = 3;

const TYPE_FILTERS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "timer", label: KIND_LABEL.timer },
  { value: "checkbox", label: KIND_LABEL.checkbox },
  { value: "count", label: KIND_LABEL.count },
];

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All active" },
  { value: "on-track", label: STATUS_LABEL["on-track"] },
  { value: "needs-attention", label: STATUS_LABEL["needs-attention"] },
  { value: "completed", label: STATUS_LABEL.completed },
  { value: "archived", label: STATUS_LABEL.archived },
];

function countForStatus(status: StatusFilter) {
  if (status === "all") {
    return HABITS.length;
  }
  if (status === "archived") {
    return ARCHIVED_HABITS.length;
  }
  return HABITS.filter((habit) => habit.status === status).length;
}

function countForType(type: TypeFilter) {
  if (type === "all") {
    return HABITS.length;
  }
  return HABITS.filter((habit) => habit.kind === type).length;
}

export default function HabitsPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortKey>("streak");
  const [view, setView] = useState<"list" | "grid">("grid");
  const [showArchived, setShowArchived] = useState(false);
  const [listExpanded, setListExpanded] = useState(false);

  const source = statusFilter === "archived" ? ARCHIVED_HABITS : HABITS;
  const normalizedQuery = query.trim().toLowerCase();

  const visibleHabits = source
    .filter((habit) => {
      const matchesQuery =
        !normalizedQuery ||
        `${habit.title} ${habit.cue} ${habit.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesType = typeFilter === "all" || habit.kind === typeFilter;
      const matchesStatus =
        statusFilter === "all" ||
        statusFilter === "archived" ||
        habit.status === statusFilter;

      return matchesQuery && matchesType && matchesStatus;
    })
    .sort((a, b) => {
      if (sort === "name") {
        return a.title.localeCompare(b.title);
      }
      if (sort === "recent") {
        return b.added - a.added;
      }
      if (sort === "attention") {
        return recentCount(a) - recentCount(b) || b.streak - a.streak;
      }
      return b.streak - a.streak;
    });

  const shownHabits = listExpanded
    ? visibleHabits
    : visibleHabits.slice(0, COLLAPSED_LIMIT);
  const hasAppliedFilters =
    normalizedQuery.length > 0 || typeFilter !== "all" || statusFilter !== "all";

  function clearFilters() {
    setQuery("");
    setTypeFilter("all");
    setStatusFilter("all");
  }

  return (
    <AppShell
      active="Habits"
      sidebarNote="Keep the list honest. Archive what no longer fits."
    >
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Habit library
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            Habits
          </h1>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground">
            Every routine in one place. Find what needs attention, then let the
            rest do its work.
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
        aria-label="Habit controls"
        className="mt-8 rounded-2xl border border-border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <LuSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search habits by name or cue"
              aria-label="Search habits by name or cue"
              className="h-9 rounded-full pl-9 pr-9 text-[13px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LuX className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-muted p-[3px]">
              {TYPE_FILTERS.map(({ value, label }) => {
                const Icon = value === "all" ? LuListChecks : KIND_ICON[value];
                const active = typeFilter === value;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTypeFilter(value)}
                    aria-pressed={active}
                    className={cn(
                      "flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="size-3.5" />
                    {label}
                    <span className="text-[10px] tabular-nums text-muted-foreground">
                      {countForType(value)}
                    </span>
                  </button>
                );
              })}
            </div>

            <SortMenu value={sort} onChange={setSort} />

            <div className="inline-flex rounded-lg border border-border p-[3px]">
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={cn(
                  "grid size-8 cursor-pointer place-items-center rounded-md transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  view === "list"
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <LuList className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={cn(
                  "grid size-8 cursor-pointer place-items-center rounded-md transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  view === "grid"
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <LuLayoutGrid className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Status
          </span>
          {STATUS_FILTERS.map(({ value, label }) => {
            const active = statusFilter === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                aria-pressed={active}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {label}
                <span
                  className={cn(
                    "text-[10px] tabular-nums",
                    active ? "text-background/70" : "text-muted-foreground",
                  )}
                >
                  {countForStatus(value)}
                </span>
              </button>
            );
          })}
        </div>

        {hasAppliedFilters && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Filtered by
            </span>
            {normalizedQuery && (
              <FilterChip label={`“${query.trim()}”`} onClear={() => setQuery("")} />
            )}
            {typeFilter !== "all" && (
              <FilterChip
                label={KIND_LABEL[typeFilter]}
                onClear={() => setTypeFilter("all")}
              />
            )}
            {statusFilter !== "all" && (
              <FilterChip
                label={STATUS_LABEL[statusFilter]}
                onClear={() => setStatusFilter("all")}
              />
            )}
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer text-[11px] font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      <div className="mt-7 flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
          {statusFilter === "archived" ? "Archived habits" : "All habits"}
        </h2>
        <p className="text-xs text-muted-foreground tabular-nums">
          {shownHabits.length} of {visibleHabits.length} shown
        </p>
      </div>

      {visibleHabits.length > 0 ? (
        <div
          id="all-habits-list"
          className={cn(
            "mt-3",
            view === "grid"
              ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
              : "space-y-2",
          )}
        >
          {shownHabits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} view={view} />
          ))}

          {visibleHabits.length > COLLAPSED_LIMIT && (
            <button
              type="button"
              onClick={() => setListExpanded((previous) => !previous)}
              aria-expanded={listExpanded}
              aria-controls="all-habits-list"
              className={cn(
                "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-[12px] font-medium text-muted-foreground transition-colors",
                "hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                view === "grid" && "col-span-full",
              )}
            >
              <MdKeyboardDoubleArrowDown
                className={cn(
                  "size-4 transition-transform",
                  listExpanded && "rotate-180",
                )}
              />
              {listExpanded
                ? "Show fewer habits"
                : `Show ${visibleHabits.length - COLLAPSED_LIMIT} more habits`}
            </button>
          )}
        </div>
      ) : (
        <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-muted text-muted-foreground">
            <LuSearchX className="size-5" />
          </span>
          <h3 className="mt-4 text-[15px] font-medium tracking-[-0.02em]">
            No habits match these filters
          </h3>
          <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-muted-foreground">
            Try a different search, or clear the filters to see everything
            again.
          </p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={clearFilters}
            className="mt-5 cursor-pointer rounded-full text-[13px]"
          >
            Clear filters
          </Button>
        </div>
      )}

      {statusFilter !== "archived" && (
        <div className="mt-8 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => setShowArchived((previous) => !previous)}
            aria-expanded={showArchived}
            className="flex cursor-pointer items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LuArchive className="size-3.5" />
            {showArchived ? "Hide" : "View"} archived habits (
            {ARCHIVED_HABITS.length})
            <LuChevronDown
              className={cn(
                "size-3.5 transition-transform",
                showArchived && "rotate-180",
              )}
            />
          </button>

          {showArchived && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {ARCHIVED_HABITS.map((habit) => (
                <HabitCard key={habit.id} habit={habit} view="grid" />
              ))}
            </div>
          )}
          <p className="mt-2 text-[11px] text-muted-foreground">
            Archived habits stay out of your daily list but keep their history.
          </p>
        </div>
      )}
    </AppShell>
  );
}

function FilterChip({
  label,
  onClear,
}: {
  label: string;
  onClear: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="flex cursor-pointer items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {label}
      <LuX className="size-3 text-muted-foreground" />
    </button>
  );
}
