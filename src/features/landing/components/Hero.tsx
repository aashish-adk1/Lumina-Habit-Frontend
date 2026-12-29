import CtaButtons from "./CtaButtons";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-5 py-20 sm:px-8 lg:min-h-[calc(100svh-4.5rem)]">
      <p className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 rotate-180 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.42em] text-muted-foreground [writing-mode:vertical-rl] lg:block xl:left-7">
        Lumina Habit{" "}
        <span aria-hidden="true" className="font-extrabold">
          -
        </span>{" "}
        Behavioral science x AI
      </p>

      <div className="mx-auto w-full max-w-[860px] text-center">
        <h1 className="text-[clamp(2.75rem,7.2vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          Build habits
          <br />
          even if you&apos;re
          <br />
          <span className="text-muted-foreground">Inconsistent</span>
        </h1>

        <p className="mx-auto mt-7 max-w-[520px] text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          The thoughtful habit tracker engineered with micro-friction
          reductions, adaptive streak psychology, and intelligent AI coaching to
          help you show up every single day.
        </p>

        <CtaButtons className="mt-10" />
      </div>
    </section>
  );
}
