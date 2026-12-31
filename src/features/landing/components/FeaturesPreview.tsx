import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuHash, LuTimer } from "react-icons/lu";

const TRACKING = [
  { label: "Timer", icon: LuTimer },
  { label: "Counter", icon: LuHash },
  { label: "Check-in", icon: LuCheck },
];

export default function FeaturesPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-300 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="max-w-130">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Features
          </p>
          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Everything you need.
            <span className="block text-muted-foreground">Nothing you don&apos;t.</span>
          </h2>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Track habits with a timer, a counter, or a simple check-in. See your
            progress, get daily reminders, and keep going even when you miss a
            day.
          </p>

          <Link
            to="/features"
            className="group mt-8 inline-flex items-center gap-2 border-b border-foreground/25 pb-0.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Explore features
            <LuArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div aria-hidden="true" className="grid w-full max-w-105 gap-2 lg:justify-self-end">
          {TRACKING.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" />
              </span>
              <span className="text-[13px] font-medium text-foreground">{label}</span>
              <span className="ml-auto text-[11px] text-muted-foreground">Built in</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
