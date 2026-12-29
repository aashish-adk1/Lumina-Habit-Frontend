import { cn } from "cn";

export default function Avatar({ className }: { className?: string }) {
  return (
    <span
      aria-label="Alex Rivera"
      role="img"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-semibold text-background",
        className,
      )}
    >
      AR
    </span>
  );
}
