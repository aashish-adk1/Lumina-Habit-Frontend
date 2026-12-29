import type { ReactNode } from "react";
import { LuCheck, LuHash, LuShieldCheck, LuTimer } from "react-icons/lu";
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

const TONES = ["Gentle", "Strict", "Sarcastic"];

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

function ToneVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-border/70 bg-muted/30 p-3 sm:p-4"
    >
      <div className="inline-flex w-full flex-wrap gap-1 rounded-full border border-border bg-background p-1">
        {TONES.map((tone, index) => (
          <span
            key={tone}
            className={cn(
              "flex-1 rounded-full px-3 py-1.5 text-center text-[11px] font-medium whitespace-nowrap",
              index === 0
                ? "bg-foreground text-background"
                : "text-muted-foreground",
            )}
          >
            {tone}
          </span>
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
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[660px] text-center">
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
            text="Some habits need a timer, some need a count, and some just need a tick. Pick what fits each one."
            visual={<TrackingVisual />}
            className="md:col-span-2"
          />

          <FeatureCard
            title="Choose your coach's tone"
            text="The AI coach can be gentle, strict or a little sarcastic. You decide."
            visual={<ToneVisual />}
          />

          <FeatureCard
            title="See your progress"
            text="Every day you show up fills in a square on a calendar-style grid."
            visual={<HeatmapVisual />}
          />

          <FeatureCard
            title="Recovery tokens"
            text="Life gets in the way. A recovery token keeps your streak alive when you miss a day, so you can pick up again the next day."
            visual={<RecoveryVisual />}
            className="md:col-span-2"
          />
        </div>
      </div>
    </section>
  );
}
