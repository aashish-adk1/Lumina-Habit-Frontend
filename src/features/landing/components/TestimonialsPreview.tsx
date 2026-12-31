import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

export default function TestimonialsPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-300 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="max-w-130">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Testimonials
          </p>
          <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Built for people
            <span className="block text-muted-foreground">who miss days.</span>
          </h2>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Consistency is not about being perfect. It is about coming back.
          </p>

          <Link
            to="/testimonials"
            className="group mt-8 inline-flex items-center gap-2 border-b border-foreground/25 pb-0.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Read testimonials
            <LuArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <figure
          aria-hidden="true"
          className="w-full max-w-105 rounded-2xl border border-border bg-card p-6 lg:justify-self-end"
        >
          <blockquote className="text-[15px] leading-relaxed text-foreground">
            &ldquo;I used to restart every Monday. Lumina made it easier to just pick
            up where I left off.&rdquo;
          </blockquote>
          <figcaption className="mt-5 border-t border-border pt-4">
            <p className="text-[13px] font-medium text-foreground">Amina R.</p>
            <p className="mt-1 text-[12px] text-muted-foreground">Product designer</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
