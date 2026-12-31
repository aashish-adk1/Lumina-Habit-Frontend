import { useState } from "react";
import { cn } from "cn";
import {
  LuCalendarClock,
  LuCheck,
  LuSparkles,
} from "react-icons/lu";

import { buttonVariants } from "@/components/ui/button";

export default function PatternCard() {
  const [scheduled, setScheduled] = useState(false);

  return (
    <section
      aria-labelledby="pattern-detection"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        <LuSparkles className="size-3.5" />
        AI pattern detection
      </div>

      <p className="mt-4 text-[15px] leading-relaxed font-medium tracking-[-0.01em]">
        You are{" "}
        <span className="font-semibold">2.4× more likely</span> to complete all
        evening habits when you finish “Deep Work” before 12:00 PM.
      </p>

      <ul className="mt-5 space-y-3">
        <li className="flex gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
          <LuCheck className="mt-0.5 size-3.5 shrink-0 text-foreground" />
          Consistent morning start boosts your meditation streak.
        </li>
        <li className="flex gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
          <LuCheck className="mt-0.5 size-3.5 shrink-0 text-foreground" />
          Tuesdays &amp; Thursdays have the highest completion rate (94%).
        </li>
      </ul>

      <button
        type="button"
        onClick={() => setScheduled(true)}
        disabled={scheduled}
        className={cn(
          buttonVariants({ variant: "secondary", size: "lg" }),
          "mt-6 flex h-10 w-full cursor-pointer rounded-full text-[13px] disabled:cursor-default disabled:opacity-100",
        )}
      >
        {scheduled ? (
          <>
            <LuCheck className="size-4" />
            Scheduled for 9:00 AM tomorrow
          </>
        ) : (
          <>
            <LuCalendarClock className="size-4" />
            Auto-schedule morning Deep Work
          </>
        )}
      </button>
    </section>
  );
}
