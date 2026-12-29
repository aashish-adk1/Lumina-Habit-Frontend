import { Card } from "@/components/ui/card";

const TESTIMONIALS = [
  {
    quote:
      "I used to restart every Monday. Lumina made it easier to just pick up where I left off.",
    name: "Amina R.",
    role: "Product designer",
  },
  {
    quote:
      "The focus timer and the small check-ins are exactly enough. Nothing feels noisy.",
    name: "Daniel K.",
    role: "Graduate student",
  },
  {
    quote:
      "Recovery tokens changed how I think about streaks. Missing one day doesn't erase the work.",
    name: "Sara M.",
    role: "Freelance developer",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-165 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Testimonials
          </p>

          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Built for people who miss days
          </h2>

          <p className="mx-auto mt-5 max-w-140 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Consistency is not about being perfect. It is about coming back.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Card
              key={item.name}
              className="gap-0 rounded-2xl border border-border bg-card py-0 ring-0"
            >
              <figure className="flex h-full flex-col p-6 sm:p-7">
                <blockquote className="text-[15px] leading-relaxed text-foreground">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-[13px] font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {item.role}
                  </p>
                </figcaption>
              </figure>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
