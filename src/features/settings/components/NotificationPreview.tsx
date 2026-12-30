import { LuBellRing, LuLock } from "react-icons/lu";

import type { NotificationSample } from "../data";

type NotificationPreviewProps = {
  sample: NotificationSample;
  enabled: boolean;
  quietHoursActive: boolean;
};

export default function NotificationPreview({
  sample,
  enabled,
  quietHoursActive,
}: NotificationPreviewProps) {
  return (
    <div className="rounded-3xl border border-border bg-muted/40 p-3">
      <div className="rounded-[1.25rem] border border-border bg-background p-4 shadow-sm">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="font-medium tabular-nums">9:41</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-foreground"
            />
            Lumina Habit
          </span>
        </div>

        {enabled ? (
          <div className="mt-4 rounded-2xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-foreground text-background">
                <LuBellRing className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium">
                  Lumina Habit
                </p>
                <p className="text-[10px] text-muted-foreground">now</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] font-semibold leading-snug tracking-[-0.01em]">
              {sample.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {sample.body}
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-4 py-10 text-center">
            <span className="grid size-9 place-items-center rounded-full bg-muted text-muted-foreground">
              <LuLock className="size-4" />
            </span>
            <p className="mt-3 text-[13px] font-medium">Notifications paused</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Turn reminders back on to see the next nudge.
            </p>
          </div>
        )}
      </div>

      <p className="mt-3 px-1 text-[11px] leading-relaxed text-muted-foreground">
        {enabled && quietHoursActive
          ? "Quiet hours are on, so these will wait until the morning."
          : "A preview of what will land on your lock screen."}
      </p>
    </div>
  );
}
