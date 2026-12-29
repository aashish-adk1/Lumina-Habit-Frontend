import type { ReactNode } from "react";
import {
  LuArrowUpRight,
  LuBell,
  LuChartColumn,
  LuCircleCheck,
  LuRefreshCw,
  LuRepeat,
  LuTarget,
} from "react-icons/lu";
import { cn } from "cn";

import { Card } from "@/components/ui/card";

const RESEARCH_STATS = [
  {
    value: "21 days",
    label: "A popular belief, not a scientifically established rule.",
    tone: "myth" as const,
  },
  {
    value: "66 days",
    label:
      "Median time to reach 95% of modelled automaticity in Lally et al. (2009).",
    tone: "default" as const,
  },
  {
    value: "18–254 days",
    label: "The range of individual estimates in that study.",
    tone: "default" as const,
  },
  {
    value: "59–66 days",
    label: "Median estimates reported in a 2024 systematic review and meta-analysis.",
    tone: "default" as const,
  },
];

const STEPS = [
  {
    number: "01",
    title: "Start Small",
    text: "Choose one specific behaviour you can realistically repeat. Start with something manageable rather than an overwhelming commitment.",
    icon: LuTarget,
  },
  {
    number: "02",
    title: "Find Your Trigger",
    text: "Connect your behaviour to a consistent time, situation or existing routine. A familiar cue helps you remember when to act.",
    icon: LuBell,
  },
  {
    number: "03",
    title: "Make It Repeatable",
    text: "Choose a frequency and approach that fit your everyday life. Consistency is more important than intensity.",
    icon: LuRepeat,
  },
  {
    number: "04",
    title: "Track Your Actions",
    text: "Record what you actually do. Tracking helps you recognize patterns, measure consistency and stay aware of your progress.",
    icon: LuChartColumn,
  },
  {
    number: "05",
    title: "Review and Adjust",
    text: "Identify obstacles, understand what works and adjust your routine when necessary. Your approach should evolve with your circumstances.",
    icon: LuRefreshCw,
  },
  {
    number: "06",
    title: "Build Automaticity",
    text: "Keep repeating the behaviour in a consistent context. Over time, the action can become more natural and require less conscious effort.",
    icon: LuCircleCheck,
  },
];

const PRINCIPLES = [
  {
    title: "Consistency over intensity",
    text: "Small, repeatable actions create opportunities for lasting behavioural change.",
  },
  {
    title: "Context creates cues",
    text: "A consistent trigger helps establish an association between a situation and an action.",
  },
  {
    title: "Progress over perfection",
    text: "Missing a day doesn't erase your progress. Return to your routine and keep going.",
  },
];

const REFERENCES = [
  {
    authors:
      "Phillippa Lally, Cornelia H. M. van Jaarsveld, Henry W. W. Potts & Jane Wardle (2009)",
    title: "How are habits formed: Modelling habit formation in the real world.",
    publication: "European Journal of Social Psychology.",
    href: "https://doi.org/10.1002/ejsp.674",
  },
  {
    authors: "Wendy Wood & Dennis Rünger (2016)",
    title: "Psychology of Habit.",
    publication: "Annual Review of Psychology.",
    href: "https://doi.org/10.1146/annurev-psych-122414-033417",
  },
  {
    authors: "Ben Singh, Andrew Murphy, Carol Maher & Ashleigh E. Smith (2024)",
    title:
      "Time to Form a Habit: A Systematic Review and Meta-Analysis of Health Behaviour Habit Formation and Its Determinants.",
    publication: "Healthcare.",
    href: "https://doi.org/10.3390/healthcare12232488",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
      {children}
    </p>
  );
}

function SectionHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export default function Methodology() {
  return (
    <div className="bg-background">
      {/* 1. Hero */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="max-w-215">
            <SectionLabel>The science of habit formation</SectionLabel>

            <h1 className="mt-6 text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.96] tracking-tighter">
              Great habits aren&apos;t built overnight.
              <span className="block text-muted-foreground">
                They&apos;re built through repetition.
              </span>
            </h1>

            <p className="mt-7 max-w-160 text-pretty text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
              Building a lasting habit isn&apos;t about counting days. It&apos;s
              about repeating small behaviours in a consistent context until
              they become a natural part of your routine.
            </p>
          </div>
        </div>
      </section>

      {/* 2. The 21-Day Myth */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>The 21-day myth</SectionLabel>
              <SectionHeading className="mt-5">
                So, how long does it actually take?
              </SectionHeading>
              <p className="mt-5 max-w-105 text-pretty text-[15px] leading-relaxed text-muted-foreground">
                The idea that a habit forms in 21 days is widespread, but
                research doesn&apos;t support a universal timeline. Habit
                formation depends on the person, the behaviour, and the context.
              </p>
            </div>

            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {RESEARCH_STATS.map((stat) => (
                  <div
                    key={stat.value}
                    className={cn(
                      "rounded-2xl border p-5 sm:p-6",
                      stat.tone === "myth"
                        ? "border-border bg-muted/30"
                        : "border-border bg-card",
                    )}
                  >
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {stat.tone === "myth" ? "The myth" : "Research finding"}
                    </p>
                    <p
                      className={cn(
                        "mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums",
                        stat.tone === "myth" && "text-muted-foreground",
                      )}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 flex gap-3 text-[13px] leading-relaxed text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-px w-4 shrink-0 bg-border"
                />
                <span>
                  Every habit and individual is different. These numbers are
                  research findings, not deadlines or guarantees.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Methodology */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="max-w-165">
            <SectionLabel>Our methodology</SectionLabel>
            <SectionHeading className="mt-5">
              Six steps towards a lasting habit.
            </SectionHeading>
          </div>

          <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map(({ number, title, text, icon: Icon }) => (
              <Card
                key={number}
                className="gap-0 rounded-2xl border border-border bg-card py-0 ring-0"
              >
                <div className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-muted text-foreground">
                      <Icon className="size-4.5" />
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Three Principles */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="max-w-165">
            <SectionLabel>Three principles to remember</SectionLabel>
            <SectionHeading className="mt-5">
              What makes habits stick.
            </SectionHeading>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-14 md:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <div
                key={principle.title}
                className="flex h-full flex-col bg-background p-6 sm:p-8"
              >
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-foreground">
                  {principle.title}
                </p>
                <p className="mt-3 max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
                  {principle.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. A Note About Missing Days */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-end lg:gap-16">
            <div>
              <SectionLabel>A note about missing days</SectionLabel>
              <SectionHeading className="mt-5 max-w-190">
                One missed day doesn&apos;t mean starting over.
              </SectionHeading>
            </div>

            <div className="lg:pb-1">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Life doesn&apos;t always follow a perfect schedule. Research by
                Lally and colleagues found that missing one opportunity to
                perform a behaviour did not materially affect the modelled
                habit-formation process.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground">
                Don&apos;t let a missed day become a reason to quit. What
                matters is returning and continuing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Research Behind the Methodology */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="max-w-165">
            <SectionLabel>Research behind the methodology</SectionLabel>
            <SectionHeading className="mt-5">
              Built on research, not assumptions.
            </SectionHeading>
          </div>

          <div className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-3">
            {REFERENCES.map((ref) => (
              <a
                key={ref.href}
                href={ref.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] font-medium leading-relaxed text-muted-foreground">
                    {ref.authors}
                  </p>
                  <LuArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>

                <p className="mt-5 text-[15px] font-semibold leading-snug tracking-[-0.01em] text-foreground">
                  {ref.title}
                </p>

                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {ref.publication}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  View publication
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Closing Statement */}
      <section className="py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-205 text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Keep showing up
            </p>
            <h2 className="mt-6 text-balance text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-tighter">
              You don&apos;t need a perfect streak.
              <span className="block text-muted-foreground">
                You need a reason to return.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-140 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Every repetition is an opportunity to strengthen a behaviour. Keep
              showing up, keep learning and give the process time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
