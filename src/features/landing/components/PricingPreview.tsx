import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

const PLANS = [
  { name: "Free", price: "$0", note: "For getting started" },
  { name: "Pro", price: "$6", note: "For building a routine" },
];

export default function PricingPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-300 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="max-w-130 lg:order-2 lg:justify-self-end lg:text-right">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Pricing
          </p>
          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Simple pricing.
            <span className="block text-muted-foreground">Start free.</span>
          </h2>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Start with the basics for free. Upgrade when you want more room to
            grow.
          </p>

          <Link
            to="/pricing"
            className="group mt-8 inline-flex items-center gap-2 border-b border-foreground/25 pb-0.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            See pricing
            <LuArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div aria-hidden="true" className="grid w-full max-w-105 gap-3 sm:grid-cols-2 lg:order-1 lg:justify-self-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {plan.name}
              </p>
              <p className="mt-3 text-[2rem] font-semibold leading-none tracking-[-0.04em] text-foreground">
                {plan.price}
              </p>
              <p className="mt-3 text-[12px] text-muted-foreground">{plan.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
