import CtaButtons from "./CtaButtons";

export default function FinalCta() {
  return (
    <section className="border-t border-border bg-muted/30 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-[760px] px-5 text-center sm:px-8">
        <h2 className="text-balance text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
          Ready to give it a try?
        </h2>

        <p className="mx-auto mt-5 max-w-[440px] text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Create an account and start with your first habit.
        </p>

        <CtaButtons className="mt-10" />
      </div>
    </section>
  );
}
