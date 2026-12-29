import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  LuCheck,
  LuFlame,
  LuPause,
  LuPictureInPicture2,
  LuPlay,
  LuSparkles,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";

import AppShell from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import FocusDial from "../components/FocusDial";
import FocusTimerPopout from "../components/FocusTimerPopout";
import {
  HABIT_KIND_LABEL,
  HABIT_NAME,
  SESSION_LABEL,
  STREAK_DAYS,
  TARGET_MINUTES,
  TARGET_SECONDS,
  formatTime,
} from "../lib/focusSession";
import {
  openFocusPopout,
  type FocusPopoutWindow,
} from "../lib/popoutWindow";
import { useTickSound } from "../lib/useTickSound";

export default function FocusTimerPage() {
  const [remaining, setRemaining] = useState(TARGET_SECONDS);
  const [running, setRunning] = useState(true);
  const [logged, setLogged] = useState(false);
  const [startedAt] = useState(() => new Date());
  const [popout, setPopout] = useState<FocusPopoutWindow | null>(null);
  const [popoutError, setPopoutError] = useState<string | null>(null);
  const {
    enabled: tickEnabled,
    toggle: toggleTickSound,
    setActive: setTickActive,
  } = useTickSound();

  const remainingRef = useRef(TARGET_SECONDS);
  const deadlineRef = useRef<number | null>(null);

  useEffect(() => {
    if (
      deadlineRef.current === null &&
      running &&
      !logged &&
      remainingRef.current > 0
    ) {
      deadlineRef.current = Date.now() + remainingRef.current * 1000;
    }

    if (!running || logged) {
      return;
    }

    const interval = window.setInterval(() => {
      const deadline = deadlineRef.current;

      if (deadline === null) {
        return;
      }

      const next = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000),
      );

      if (next === remainingRef.current) {
        return;
      }

      remainingRef.current = next;
      setRemaining(next);

      if (next === 0) {
        deadlineRef.current = null;
        setRunning(false);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [running, logged]);

  useEffect(() => {
    if (!popout) {
      return;
    }

    const handlePageHide = () => setPopout(null);

    popout.window.addEventListener("pagehide", handlePageHide);

    return () => {
      popout.window.removeEventListener("pagehide", handlePageHide);
      popout.window.close();
    };
  }, [popout]);

  useEffect(() => {
    const active =
      tickEnabled && running && !logged && remainingRef.current > 0;
    let delaySeconds = 0;
    let durationSeconds = 0;

    if (active && deadlineRef.current !== null) {
      const nextTickAt =
        deadlineRef.current - (remainingRef.current - 1) * 1000;

      delaySeconds = Math.min(
        1,
        Math.max(0, (nextTickAt - Date.now()) / 1000),
      );
      durationSeconds = remainingRef.current;
    }

    setTickActive(active, delaySeconds, durationSeconds);
  }, [tickEnabled, setTickActive, running, logged, remaining]);

  const startedLabel = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(startedAt);

  function syncRemaining() {
    const deadline = deadlineRef.current;

    if (deadline === null) {
      return remainingRef.current;
    }

    const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    remainingRef.current = next;
    setRemaining(next);

    return next;
  }

  function toggleRunning() {
    if (logged) {
      return;
    }

    if (running) {
      syncRemaining();
      deadlineRef.current = null;
      setRunning(false);
      return;
    }

    if (remainingRef.current === 0) {
      return;
    }

    deadlineRef.current = Date.now() + remainingRef.current * 1000;
    setRunning(true);
  }

  function logSession() {
    if (deadlineRef.current !== null) {
      syncRemaining();
    }

    deadlineRef.current = null;
    remainingRef.current = 0;
    setRemaining(0);
    setRunning(false);
    setLogged(true);
  }

  async function handlePopout() {
    if (popout) {
      popout.window.focus();
      return;
    }

    const nextPopout = await openFocusPopout();

    if (!nextPopout) {
      setPopoutError(
        "Your browser blocked the pop-out window. Allow pop-ups for this site and try again.",
      );
      return;
    }

    setPopoutError(null);
    setPopout(nextPopout);
  }

  return (
    <>
      <AppShell
        active="Focus Timer"
        sidebarNote="One habit, one timer, nothing else competing for you."
      >
        <div className="mx-auto w-full max-w-[760px]">
          <section className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Focus timer
            </p>
            <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.05em]">
              {HABIT_NAME}
            </h1>
            <div className="mt-3 flex items-center justify-center gap-2 text-[13px] text-muted-foreground">
              <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em]">
                {HABIT_KIND_LABEL}
              </span>
              <span>Target · {TARGET_MINUTES} minutes</span>
            </div>
          </section>

          <FocusDial
            remaining={remaining}
            targetSeconds={TARGET_SECONDS}
            running={running}
            logged={logged}
            className="mx-auto mt-8 max-w-[520px]"
          />

          <section className="mx-auto mt-2 max-w-[600px] rounded-2xl border border-border bg-card p-5 text-center sm:p-6">
            <div className="flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <LuSparkles className="size-3.5" />
              Lumina AI · for Alex
            </div>
            <p className="mx-auto mt-3 max-w-[46ch] text-balance text-[15px] leading-relaxed font-medium tracking-[-0.01em] sm:text-base">
              Alex, you don&apos;t need a perfect hour. You need the next ten
              minutes. Start there and let the rest follow.
            </p>
          </section>

          <section
            aria-label="Session details"
            className="mx-auto mt-4 grid max-w-[600px] grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-background"
          >
            <div className="px-3 py-4 text-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Started
              </p>
              <p className="mt-2 text-[13px] font-medium tabular-nums">
                {startedLabel}
              </p>
            </div>
            <div className="px-3 py-4 text-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Session
              </p>
              <p className="mt-2 text-[13px] font-medium tabular-nums">
                {SESSION_LABEL}
              </p>
            </div>
            <div className="px-3 py-4 text-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Streak
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium tabular-nums">
                <LuFlame className="size-3.5 text-muted-foreground" />
                {STREAK_DAYS} days
              </p>
            </div>
          </section>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button
              type="button"
              variant={tickEnabled ? "secondary" : "outline"}
              size="lg"
              onClick={() => void toggleTickSound()}
              aria-pressed={tickEnabled}
              className="h-11 cursor-pointer rounded-full px-6 text-[13px]"
            >
              {tickEnabled ? (
                <LuVolume2 className="size-4" />
              ) : (
                <LuVolumeX className="size-4" />
              )}
              {tickEnabled ? "Tick sound on" : "Tick sound"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handlePopout}
              className="h-11 cursor-pointer rounded-full px-6 text-[13px]"
            >
              <LuPictureInPicture2 className="size-4" />
              {popout ? "Focus pop-out" : "Pop out timer"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={toggleRunning}
              disabled={logged || remaining === 0}
              className="h-11 cursor-pointer rounded-full px-6 text-[13px]"
            >
              {running ? (
                <LuPause className="size-4" fill="currentColor" />
              ) : (
                <LuPlay className="size-4" fill="currentColor" />
              )}
              {running ? "Pause" : "Resume"}
            </Button>
            <Button
              type="button"
              size="lg"
              onClick={logSession}
              disabled={logged}
              className="h-11 cursor-pointer rounded-full px-6 text-[13px]"
            >
              <LuCheck className="size-4" strokeWidth={2.5} />
              {logged ? "Session logged" : "Stop & log session"}
            </Button>
          </div>

          {popoutError ? (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {popoutError}
            </p>
          ) : (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {popout?.alwaysOnTop
                ? "The timer is floating above other windows."
                : "Pop-out stays above other windows where supported."}
            </p>
          )}

          {logged && (
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Logged {formatTime(TARGET_SECONDS)} to {HABIT_NAME}. Your streak
              is still alive.
            </p>
          )}
        </div>
      </AppShell>

      {popout &&
        createPortal(
          <FocusTimerPopout
            popoutWindow={popout.window}
            remaining={remaining}
            running={running}
            logged={logged}
            onToggle={toggleRunning}
            onLog={logSession}
          />,
          popout.window.document.body,
        )}
    </>
  );
}
