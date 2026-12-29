import type { ReactNode } from "react";
import { LuBell, LuCheck, LuHash, LuShieldCheck, LuTimer } from "react-icons/lu";
import { cn } from "cn";

import { Card } from "@/components/ui/card";

const TRACKING_SAMPLES = [
  { label: "Timer", value: "12:00", icon: LuTimer },
  { label: "Counter", value: "8 / 12", icon: LuHash },
  { label: "Check-in", value: "Done", icon: LuCheck },
];

const HEATMAP_LEVELS = [
  0, 1, 2, 1, 0, 2, 3, 1, 2, 0, 1, 2, 1, 2, 3, 2, 1, 0, 2, 3, 1, 3, 2, 1, 0,
  1, 2, 3, 2, 3, 1, 2, 0, 1, 2, 3,
];

function TrackingVisual() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-2 rounded-2xl border border-border/70 bg-muted/30 p-3 sm:grid-cols-3 sm:p-4"
    >
      {TRACKING_SAMPLES.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-3.5" />
          </span>

          <div className="min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {label}
            </p>
            <p className="text-[12px] font-medium tabular-nums">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PersonalizeVisual() {
  const rows = [
    { label: "Schedule", value: "Morning" },
    { label: "Goal", value: "5 minutes" },
    { label: "Rhythm", value: "Daily" },
  ];

  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-border/70 bg-muted/30 p-3 sm:p-4"
    >
      <div className="space-y-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {row.label}
            </span>
            <span className="text-[12px] font-medium text-foreground">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeatmapVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-border/70 bg-muted/30 p-3 sm:p-4"
    >
      <div className="grid grid-cols-12 gap-1">
        {HEATMAP_LEVELS.map((level, index) => (
          <span
            key={index}
            className={cn(
              "aspect-square rounded-[3px]",
              level === 0 && "bg-muted",
              level === 1 && "bg-foreground/20",
              level === 2 && "bg-foreground/45",
              level === 3 && "bg-foreground",
            )}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between text-[9px] font-medium text-muted-foreground">
        <span>12 weeks</span>
        <span>Today</span>
      </div>
    </div>
  );
}

function ReminderVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-border/70 bg-muted/30 p-3 sm:p-4"
    >
      <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-foreground">
          <LuBell className="size-4" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-medium">Time for your habit</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Read for 10 minutes
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Now
        </span>
      </div>
    </div>
  );
}

function RecoveryVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-border/70 bg-muted/30 p-3 sm:p-4"
    >
      <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-background">
          <LuShieldCheck className="size-4" />
        </span>

        <div className="min-w-0">
          <p className="text-[12px] font-medium">Recovery token used</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Streak kept · 17 days
          </p>
        </div>

        <span className="ml-auto shrink-0 rounded-full bg-muted px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Protected
        </span>
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  text,
  visual,
  className,
}: {
  title: string;
  text: string;
  visual: ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "gap-0 rounded-2xl border border-border bg-card py-0 ring-0",
        className,
      )}
    >
      <div className="flex h-full flex-col p-6 sm:p-7">
        <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
          {title}
        </h3>

        <p className="mt-2 max-w-[48ch] text-[13px] leading-relaxed text-muted-foreground">
          {text}
        </p>

        <div className="mt-6 flex-1">{visual}</div>
      </div>
    </Card>
  );
}

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-165 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Features
          </p>

          <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            What&apos;s inside
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Three ways to track"
            text="Some habits need a timer, some need a count, and some just need a tick. Choose the tracking method that works best for each habit."
            visual={<TrackingVisual />}
            className="md:col-span-2"
          />

          <FeatureCard
            title="Your habit, your way"
            text="No rigid routines or one-size-fits-all rules. You decide how, when and what works best for you. Build habits on your own terms."
            visual={<PersonalizeVisual />}
          />

          <FeatureCard
            title="See your progress"
            text="Every day you show up fills in a square on your calendar-style grid. Watch your consistency grow, one day at a time."
            visual={<HeatmapVisual />}
          />

          <FeatureCard
            title="Daily reminders"
            text="Life gets busy, and intentions can easily be forgotten. Get regular reminders to bring your habits back to your attention and keep you accountable."
            visual={<ReminderVisual />}
          />

          <FeatureCard
            title="Recovery tokens"
            text="Life gets in the way. A recovery token keeps your streak alive when you miss a day, so you can pick up again the next day."
            visual={<RecoveryVisual />}
          />
        </div>
      </div>
    </section>
  );
}
