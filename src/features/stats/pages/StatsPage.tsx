import { useState } from "react";
import { cn } from "cn";
import {
  LuCalendar,
  LuCircleCheck,
  LuFlame,
  LuTimer,
  LuTrendingUp,
} from "react-icons/lu";

import HabitTimeBreakdown from "../components/HabitTimeBreakdown";
import PatternCard from "../components/PatternCard";
import ProgressRing from "../components/ProgressRing";
import StatCard from "../components/StatCard";
import TimeInvestedChart from "../components/TimeInvestedChart";
import VelocityBenchmark from "../components/VelocityBenchmark";
import WeeklyConsistency from "../components/WeeklyConsistency";
import { PERIODS, PERIOD_DATA, type Period } from "../data";

export default function StatsPage() {
  const [period, setPeriod] = useState<Period>("Month");
  const periodData = PERIOD_DATA[period];

  return (
    <>
      <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Metrics &amp; cadence
            <span
              aria-hidden="true"
              className="hidden text-border sm:inline"
            >
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 normal-case tracking-[0.14em]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-foreground"
              />
              Live sync
            </span>
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-tighter">
            Habit analytics &amp; performance
          </h1>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground">
            Holistic overview of your consistency and time investment.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Time range"
            className="inline-flex w-fit rounded-lg bg-muted p-[3px]"
          >
            {PERIODS.map((option) => {
              const active = period === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPeriod(option)}
                  aria-pressed={active}
                  className={cn(
                    "h-8 cursor-pointer rounded-md px-3.5 text-[12px] font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <span className="inline-flex h-9 w-fit items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-medium text-muted-foreground tabular-nums">
            <LuCalendar className="size-3.5 shrink-0" />
            {periodData.range}
          </span>
        </div>
      </section>

      <section
        aria-label="Performance summary"
        className="mt-8 overflow-hidden rounded-2xl border border-border bg-border"
      >
        <div className="grid gap-px sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Overall consistency"
            value="88.4%"
            caption="vs 84.2% last month"
            icon={LuTrendingUp}
            accent={<ProgressRing value={88} />}
          />
          <StatCard
            label="Total time tracked"
            value="54h 20m"
            caption="Across 4 core active habits"
            icon={LuTimer}
          />
          <StatCard
            label="Total check-ins"
            value="128"
            caption="Completions recorded this period"
            icon={LuCircleCheck}
          />
          <StatCard
            label="Active streaks"
            value="5 habits"
            caption="Longest: 28 days (Deep Work)"
            icon={LuFlame}
          />
        </div>
      </section>

      <TimeInvestedChart points={periodData.points} />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <HabitTimeBreakdown />
        <div className="space-y-5">
          <PatternCard />
          <VelocityBenchmark />
        </div>
      </div>

      <WeeklyConsistency />
    </>
  );
}
