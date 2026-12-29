import { Link } from "react-router-dom";
import { cn } from "cn";
import {
  LuArchive,
  LuArrowLeft,
  LuArrowUpRight,
  LuCalendarDays,
  LuCode,
  LuFlame,
  LuPenLine,
  LuPlay,
  LuTarget,
  LuTimer,
} from "react-icons/lu";

import AppShell from "@/components/AppShell";
import { Button, buttonVariants } from "@/components/ui/button";

const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEK_MINUTES = [60, 90, 0, 90, 75, 90, 45];

const MOMENTUM = [
  true,
  true,
  false,
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  false,
  true,
  true,
  true,
];

const SESSIONS = [
  { day: "Today", detail: "25 min · interrupted once", minutes: "25m" },
  { day: "Yesterday", detail: "90 min · full block", minutes: "90m" },
  { day: "Monday", detail: "60 min · pair session", minutes: "60m" },
];

const STATS = [
  { label: "Current streak", value: "6 days", caption: "Keep it going today", icon: LuFlame },
  { label: "Best streak", value: "14 days", caption: "Set in July", icon: LuTarget },
  { label: "Last 7 days", value: "5 / 7", caption: "Two quiet days", icon: LuCalendarDays },
  { label: "Total logged", value: "42h", caption: "Across 36 sessions", icon: LuTimer },
];

export default function HabitDetailPage() {
  return (
    <AppShell
      active="Habits"
      breadcrumb={["Habits", "Deep Work & Code"]}
      sidebarNote="One habit, seen clearly. Adjust it without starting over."
    >
      <Link
        to="/dashboard/habits"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <LuArrowLeft className="size-3.5" />
        All habits
      </Link>

      <section className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-muted text-foreground">
            <LuCode className="size-5" />
          </span>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Timer habit · Daily · 90 min
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.03] tracking-[-0.05em]">
              Deep Work &amp; Code
            </h1>
            <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-muted-foreground">
              Protect a single block for the hardest problem of the day. No
              tabs, no messages, no context switching.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/dashboard/focus"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-10 cursor-pointer rounded-full px-4 text-[13px]",
            )}
          >
            <LuPlay className="size-4" fill="currentColor" />
            Start focus session
          </Link>
          <a
            href="#"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 cursor-pointer gap-2 rounded-full px-4 text-[13px]",
            )}
          >
            <LuPenLine className="size-4" />
            Edit habit
          </a>
          <a
            href="#"
            aria-label="Archive habit"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-lg" }),
              "cursor-pointer rounded-full",
            )}
          >
            <LuArchive className="size-4" />
          </a>
        </div>
      </section>

      <section
        aria-label="Habit statistics"
        className="mt-8 overflow-hidden rounded-2xl border border-border bg-border"
      >
        <div className="grid gap-px sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map(({ label, value, caption, icon: Icon }) => (
            <div key={label} className="bg-background px-5 py-5 sm:px-6 sm:py-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </p>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Icon className="size-3.5" />
                </span>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                {value}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
                This week
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Minutes logged per day · target 90
              </p>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
              460 min
            </span>
          </div>

          <div className="mt-6 flex h-44 items-end gap-2 border-b border-border pb-2">
            {WEEK_MINUTES.map((minutes, index) => (
              <div key={WEEK_LABELS[index]} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {minutes || "—"}
                </span>
                <div
                  role="img"
                  aria-label={`${WEEK_LABELS[index]}: ${minutes} minutes`}
                  className="flex h-28 w-full items-end rounded-md bg-muted/50 p-1"
                >
                  <div
                    className="w-full rounded-[4px] bg-foreground transition-all"
                    style={{
                      height: minutes === 0 ? 0 : `${(minutes / 90) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  {WEEK_LABELS[index].slice(0, 2)}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
                Momentum
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Last two weeks
              </p>
            </div>
            <span className="text-xs font-medium tabular-nums">
              {MOMENTUM.filter(Boolean).length} / 14
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-2">
            {MOMENTUM.map((done, index) => (
              <span
                key={index}
                role="img"
                aria-label={`${index + 1} days ago: ${done ? "complete" : "missed"}`}
                className={cn(
                  "aspect-square rounded-md",
                  done ? "bg-foreground" : "bg-muted",
                )}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-foreground" />
              Complete
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-muted" />
              Missed
            </span>
          </div>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
            About this habit
          </h2>
          <dl className="mt-5 divide-y divide-border text-[13px]">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Cue</dt>
              <dd className="text-right font-medium">
                After standup, before messages
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Schedule</dt>
              <dd className="text-right font-medium">Every day</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Target</dt>
              <dd className="text-right font-medium tabular-nums">
                90 minutes
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted-foreground">Rule</dt>
              <dd className="text-right font-medium">
                One session counts when logged
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
            The point is not the hours. It is giving the hardest work a place
            to happen before the day fills up.
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
              Recent sessions
            </h2>
            <a
              href="#"
              className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View all
              <LuArrowUpRight className="size-3.5" />
            </a>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {SESSIONS.map((session) => (
              <li
                key={session.day}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-medium">{session.day}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {session.detail}
                  </p>
                </div>
                <span className="shrink-0 text-[13px] font-medium tabular-nums">
                  {session.minutes}
                </span>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="mt-4 w-full cursor-pointer rounded-full text-[13px]"
          >
            Start another session
          </Button>
        </section>
      </div>
    </AppShell>
  );
}
