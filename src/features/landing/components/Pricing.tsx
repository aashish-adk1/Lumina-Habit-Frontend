import { Link } from "react-router-dom";
import { LuCheck } from "react-icons/lu";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    description: "For getting started with a few habits.",
    features: ["Up to 5 habits", "Timer, check-in, and counter", "Basic progress view"],
    cta: "Start for free",
    href: "/signup",
    featured: false,
  },
  {
    name: "Pro",
    price: "$6",
    period: "/month",
    description: "For building a routine that actually sticks.",
    features: [
      "Unlimited habits",
      "AI coach tones",
      "Recovery tokens",
      "Full progress history",
    ],
    cta: "Get started",
    href: "/signup",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-165 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Pricing
          </p>

          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Simple pricing
          </h2>

          <p className="mx-auto mt-5 max-w-130 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Start free. Upgrade when you want more room to grow.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-215 gap-4 sm:mt-14 md:grid-cols-2">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "gap-0 rounded-2xl border bg-card py-0 ring-0",
                plan.featured ? "border-foreground/20" : "border-border",
              )}
            >
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {plan.name}
                    </p>
                    <div className="mt-4 flex items-end gap-1">
                      <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.04em]">
                        {plan.price}
                      </span>
                      {plan.period ? (
                        <span className="pb-1 text-[13px] text-muted-foreground">
                          {plan.period}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {plan.featured ? (
                    <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-background">
                      Popular
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[13px] text-foreground"
                    >
                      <LuCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={plan.href}
                  className={cn(
                    buttonVariants({
                      variant: plan.featured ? "default" : "outline",
                      size: "lg",
                    }),
                    "mt-8 h-11 w-full rounded-full text-[13px] font-medium",
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
