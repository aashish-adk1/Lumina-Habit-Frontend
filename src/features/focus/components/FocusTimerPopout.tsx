import { useEffect } from "react";
import { LuCheck, LuPause, LuPlay } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import { HABIT_NAME, TARGET_SECONDS } from "../lib/focusSession";
import FocusDial from "./FocusDial";

type FocusTimerPopoutProps = {
  popoutWindow: Window;
  remaining: number;
  running: boolean;
  logged: boolean;
  onToggle: () => void;
  onLog: () => void;
};

export default function FocusTimerPopout({
  popoutWindow,
  remaining,
  running,
  logged,
  onToggle,
  onLog,
}: FocusTimerPopoutProps) {
  const { theme } = useTheme();
  const popoutDocument = popoutWindow.document;

  useEffect(() => {
    popoutDocument.documentElement.classList.toggle("dark", theme === "dark");
  }, [popoutDocument, theme]);

  return (
    <div className="flex min-h-dvh flex-col items-center gap-3 bg-background px-4 pb-5 pt-0 text-foreground">
      <h1 className="max-w-full truncate text-center text-[clamp(14px,4vw,18px)] font-semibold tracking-[-0.03em]">
        {HABIT_NAME}
      </h1>

      <FocusDial
        compact
        remaining={remaining}
        targetSeconds={TARGET_SECONDS}
        running={running}
        logged={logged}
        className="w-[clamp(150px,min(70vw,55vh),300px)]"
      />

      <div className="flex w-full max-w-[300px] gap-2">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onToggle}
          disabled={logged || remaining === 0}
          className="h-9 flex-1 cursor-pointer rounded-full px-2 text-[11px]"
        >
          {running ? (
            <LuPause className="size-3.5" fill="currentColor" />
          ) : (
            <LuPlay className="size-3.5" fill="currentColor" />
          )}
          {running ? "Pause" : "Resume"}
        </Button>
        <Button
          type="button"
          size="lg"
          onClick={onLog}
          disabled={logged}
          className="h-9 flex-1 cursor-pointer rounded-full px-2 text-[11px]"
        >
          <LuCheck className="size-3.5" strokeWidth={2.5} />
          Stop &amp; log
        </Button>
      </div>
    </div>
  );
}
