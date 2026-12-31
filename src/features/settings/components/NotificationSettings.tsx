import { useState } from "react";
import {
  LuBell,
  LuBellRing,
  LuCheck,
  LuFlame,
  LuMegaphone,
  LuMoon,
  LuPartyPopper,
  LuSend,
} from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import NotificationPreview from "./NotificationPreview";
import SegmentedControl from "./SegmentedControl";
import ToggleRow from "./ToggleRow";
import {
  NOTIFICATION_SAMPLES,
  NOTIFICATION_TONES,
  REMINDER_CADENCES,
  type NotificationTone,
  type ReminderCadence,
} from "../data";

function getInitialPermission(): NotificationPermission {
  if (typeof Notification === "undefined") {
    return "denied";
  }
  return Notification.permission;
}

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  const [tone, setTone] = useState<NotificationTone>("cheesy");
  const [cadence, setCadence] = useState<ReminderCadence>("steady");
  const [streakGuard, setStreakGuard] = useState(true);
  const [escalate, setEscalate] = useState(true);
  const [roast, setRoast] = useState(true);
  const [celebrate, setCelebrate] = useState(true);
  const [quietHours, setQuietHours] = useState(true);
  const [quietStart, setQuietStart] = useState("22:00");
  const [quietEnd, setQuietEnd] = useState("07:00");
  const [sampleIndex, setSampleIndex] = useState(0);
  const [permission, setPermission] =
    useState<NotificationPermission>(getInitialPermission);

  const samples = NOTIFICATION_SAMPLES[tone];
  const sample = samples[sampleIndex % samples.length];
  const toneHint =
    NOTIFICATION_TONES.find((option) => option.value === tone)?.hint ?? "";
  const cadenceHint =
    REMINDER_CADENCES.find((option) => option.value === cadence)?.hint ?? "";
  const supported = typeof Notification !== "undefined";

  function handleToneChange(nextTone: NotificationTone) {
    setTone(nextTone);
    setSampleIndex(0);
  }

  async function handleRequestPermission() {
    if (!supported) {
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
  }

  function handleTestNudge() {
    const nextIndex = (sampleIndex + 1) % samples.length;
    setSampleIndex(nextIndex);

    if (supported && permission === "granted") {
      const next = samples[nextIndex];
      new Notification(next.title, { body: next.body });
    }
  }

  return (
    <section
      aria-labelledby="notification-settings"
      className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6 lg:p-8"
    >
      <div className="max-w-[62ch]">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Notifications
        </p>
        <h2
          id="notification-settings"
          className="mt-3 text-[clamp(1.35rem,2vw,1.6rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
        >
          Nudges that refuse to be ignored
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Cheesy, loud, and weirdly effective. We will nudge you until the habit
          sticks — and cheer like you just won gold when it does.
        </p>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="rounded-xl border border-border bg-muted/30 px-4">
            <ToggleRow
              label="Loud & proud reminders"
              description="Cheeky nudges throughout the day, even when you are avoiding the app."
              checked={enabled}
              onChange={setEnabled}
              icon={LuBellRing}
            />
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium">Notification voice</p>
            <div className="mt-2.5">
              <SegmentedControl<NotificationTone>
                label="Notification voice"
                value={tone}
                onChange={handleToneChange}
                options={NOTIFICATION_TONES}
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {toneHint}
            </p>
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium">Nudge cadence</p>
            <div className="mt-2.5">
              <SegmentedControl<ReminderCadence>
                label="Nudge cadence"
                value={cadence}
                onChange={setCadence}
                options={REMINDER_CADENCES}
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {cadenceHint}
            </p>
          </div>

          <div className="mt-6 divide-y divide-border border-y border-border">
            <ToggleRow
              label="Streak protection"
              description="Turn up the volume when a streak is hours away from slipping."
              checked={streakGuard}
              onChange={setStreakGuard}
              icon={LuFlame}
            />
            <ToggleRow
              label="Escalate after the first ignore"
              description="Miss the first nudge and the next one gets a little more personal."
              checked={escalate}
              onChange={setEscalate}
              icon={LuMegaphone}
            />
            <ToggleRow
              label="Roast me if I break a streak"
              description="A loving guilt trip to get you back on the horse the next day."
              checked={roast}
              onChange={setRoast}
              icon={LuBell}
            />
            <ToggleRow
              label="Celebrate every check-in"
              description="Confetti energy and mildly embarrassing praise for small wins."
              checked={celebrate}
              onChange={setCelebrate}
              icon={LuPartyPopper}
            />
            <ToggleRow
              label="Quiet hours"
              description="Hold the chaos overnight so you can actually sleep."
              checked={quietHours}
              onChange={setQuietHours}
              icon={LuMoon}
            />
          </div>

          {quietHours && (
            <div className="mt-4 flex flex-wrap items-end gap-4 rounded-xl bg-muted/50 px-4 py-3.5">
              <div className="space-y-2">
                <Label htmlFor="quiet-start" className="text-xs">
                  From
                </Label>
                <Input
                  id="quiet-start"
                  type="time"
                  value={quietStart}
                  onChange={(event) => setQuietStart(event.target.value)}
                  className="h-9 w-[120px] rounded-lg text-[13px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quiet-end" className="text-xs">
                  Until
                </Label>
                <Input
                  id="quiet-end"
                  type="time"
                  value={quietEnd}
                  onChange={(event) => setQuietEnd(event.target.value)}
                  className="h-9 w-[120px] rounded-lg text-[13px]"
                />
              </div>
              <p className="pb-2 text-[11px] text-muted-foreground">
                No nudges between {quietStart} and {quietEnd}.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <NotificationPreview
            sample={sample}
            enabled={enabled}
            quietHoursActive={quietHours}
          />

          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={handleTestNudge}
            disabled={!enabled}
            className="h-10 w-full cursor-pointer rounded-full text-[13px]"
          >
            <LuSend className="size-4" />
            Send test nudge
          </Button>

          {permission === "granted" ? (
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <LuCheck className="size-3.5" />
              Browser notifications allowed
            </p>
          ) : permission === "default" && supported ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => void handleRequestPermission()}
              className="h-10 w-full cursor-pointer rounded-full text-[13px]"
            >
              <LuBellRing className="size-4" />
              Allow browser notifications
            </Button>
          ) : (
            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
              Browser notifications are blocked. The preview above still shows
              what we would send.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
