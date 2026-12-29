import { LuListChecks, LuMaximize2, LuRotateCcw } from "react-icons/lu";

import { Card } from "@/components/ui/card";

const STEPS = [
  {
    title: "Set up your habits",
    text: "Choose how each one is tracked: a timer, a simple check-in, or a counter.",
    icon: LuListChecks,
  },
  {
    title: "Focus when it counts",
    text: "Start a timer and work in a full-screen view with nothing else on the screen.",
    icon: LuMaximize2,
  },
  {
    title: "Keep going after a miss",
    text: "Use a recovery token to keep your streak instead of starting from zero.",
    icon: LuRotateCcw,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="methodology"
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            How it works
          </p>

          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Missing a day shouldn&apos;t mean starting over
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Most habit trackers reset your streak the moment you miss a day.
            Lumina is built around the idea that one bad day shouldn&apos;t
            erase weeks of effort.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
          {STEPS.map(({ title, text, icon: Icon }, index) => (
            <Card
              key={title}
              className="gap-0 rounded-2xl border border-border bg-card py-0 ring-0"
            >
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-muted text-foreground">
                    <Icon className="size-[18px]" />
                  </span>

                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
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
  );
}
