import { cn } from "cn";

import { formatTime, TICK_COUNT } from "../lib/focusSession";

type FocusDialProps = {
  remaining: number;
  targetSeconds: number;
  running: boolean;
  logged: boolean;
  compact?: boolean;
  className?: string;
};

export default function FocusDial({
  remaining,
  targetSeconds,
  running,
  logged,
  compact = false,
  className,
}: FocusDialProps) {
  const progress = Math.round(
    ((targetSeconds - remaining) / targetSeconds) * 100,
  );
  const litTicks = Math.round((progress / 100) * TICK_COUNT);
  const status =
    logged || remaining === 0
      ? "Session complete"
      : running
        ? "Remaining"
        : "Paused";

  return (
    <div className={cn("relative aspect-square w-full select-none", className)}>
      <svg
        viewBox="0 0 520 520"
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible"
      >
        {Array.from({ length: TICK_COUNT }).map((_, index) => {
          const isLit = index < litTicks;
          const isTip = isLit && index >= litTicks - 4;

          return (
            <rect
              key={index}
              x="258"
              y="16"
              width="4"
              height="16"
              rx="2"
              transform={`rotate(${(index / TICK_COUNT) * 360} 260 260)`}
              className={cn(
                "transition-colors duration-500 ease-out",
                isLit ? "fill-foreground" : "fill-border",
                isTip && "fill-brand",
              )}
            />
          );
        })}

        {/* Orange dotted ring — the only orange on this page. */}
        <circle
          cx="260"
          cy="260"
          r="196"
          fill="none"
          strokeWidth="1"
          strokeDasharray="2 9"
          className="stroke-brand transition-colors duration-500"
        />

        <circle
          cx="260"
          cy="260"
          r="144"
          fill="none"
          strokeWidth="1"
          className="stroke-border/70"
        />
      </svg>

      <div
        className={cn(
          "absolute inset-0 grid place-items-center",
          compact ? "px-6" : "px-10",
        )}
      >
        <div className="text-center">
          <time
            role="timer"
            aria-label={`${formatTime(remaining)} remaining`}
            className={cn(
              "block font-semibold leading-none tracking-[-0.06em] tabular-nums",
              compact
                ? "text-[clamp(1.5rem,9vw,3rem)]"
                : "text-[clamp(3.25rem,11vw,5.75rem)]",
            )}
          >
            {formatTime(remaining)}
          </time>
          <p
            className={cn(
              "font-medium uppercase text-muted-foreground",
              compact
                ? "mt-2 text-[8px] tracking-[0.18em]"
                : "mt-4 text-[10px] tracking-[0.24em]",
            )}
          >
            {status}
          </p>
          <p
            className={cn(
              "text-muted-foreground tabular-nums",
              compact ? "mt-1 text-[9px]" : "mt-2 text-xs",
            )}
          >
            {progress}% of the session
          </p>
        </div>
      </div>
    </div>
  );
}
