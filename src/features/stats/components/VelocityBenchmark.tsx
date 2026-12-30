import { LuZap } from "react-icons/lu";

export default function VelocityBenchmark() {
  return (
    <section
      aria-labelledby="velocity-benchmark"
      className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-5"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-foreground">
        <LuZap className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <h2
          id="velocity-benchmark"
          className="text-[13px] font-semibold tracking-[-0.01em]"
        >
          Velocity benchmark
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Top 4% of Lumina Habit creators
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
        Tier: Flow
      </span>
    </section>
  );
}
