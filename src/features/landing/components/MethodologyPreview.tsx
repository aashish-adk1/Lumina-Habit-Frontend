import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

const POINTS = [
  { value: "21 days", label: "A popular myth" },
  { value: "66 days", label: "Median in Lally et al. (2009)" },
  { value: "18–254 days", label: "Real range across people" },
];

export default function MethodologyPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-300 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="max-w-130 lg:order-2 lg:justify-self-end lg:text-right">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Methodology
          </p>
          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Built on research,
            <span className="block text-muted-foreground">not assumptions.</span>
          </h2>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            There is no universal deadline for a habit. What matters is repeating
            a small behaviour in a consistent context — and returning when you
            miss a day.
          </p>

          <Link
            to="/methodology"
            className="group mt-8 inline-flex items-center gap-2 border-b border-foreground/25 pb-0.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Read the methodology
            <LuArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div aria-hidden="true" className="grid w-full max-w-105 gap-3 lg:order-1 lg:justify-self-start">
          {POINTS.map((point) => (
            <div
              key={point.value}
              className="flex items-baseline justify-between gap-4 border-b border-border pb-3 last:border-b-0 last:pb-0"
            >
              <span className="text-[1.5rem] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                {point.value}
              </span>
              <span className="text-[12px] text-muted-foreground">{point.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
