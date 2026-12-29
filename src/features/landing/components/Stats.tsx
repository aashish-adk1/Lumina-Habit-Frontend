const STATS: { value: string; label: string }[] = Array.from(
  { length: 4 },
  () => ({ value: "", label: "" }),
);

export default function Stats() {
  return (
    <section aria-label="Lumina Habit in numbers" className="py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-2xl border border-border bg-border">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {STATS.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-3 bg-background px-4 py-10 text-center sm:py-12"
              >
                {stat.value ? (
                  <p className="text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                    {stat.value}
                  </p>
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-8 w-20 rounded-md bg-muted sm:h-10 sm:w-24"
                  />
                )}

                {stat.label ? (
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {stat.label}
                  </p>
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-24 rounded-full bg-muted/80"
                  />
                )}

                <span className="sr-only">Statistic placeholder</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
