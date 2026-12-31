import type { ReactNode } from "react";
import type { IconType } from "react-icons";

type StatCardProps = {
  label: string;
  value: string;
  caption: string;
  icon: IconType;
  accent?: ReactNode;
};

export default function StatCard({
  label,
  value,
  caption,
  icon: Icon,
  accent,
}: StatCardProps) {
  return (
    <div className="bg-background px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </p>
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
          <Icon className="size-3.5" />
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
            {value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{caption}</p>
        </div>
        {accent}
      </div>
    </div>
  );
}
