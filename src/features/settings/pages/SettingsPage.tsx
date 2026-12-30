import { useState } from "react";

import AppearanceSettings from "../components/AppearanceSettings";
import NotificationSettings from "../components/NotificationSettings";
import ProfileSettings from "../components/ProfileSettings";

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState("Alex Rivera");
  const firstName = displayName.trim().split(/\s+/)[0] || "friend";

  return (
    <>
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Workspace · preferences
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-tighter">
            Settings
          </h1>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed text-muted-foreground">
            Shape how Lumina Habit looks, sounds, and nudges you, {firstName}.
          </p>
        </div>
      </section>

      <NotificationSettings />

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ProfileSettings onSaved={setDisplayName} />
        <AppearanceSettings />
      </div>
    </>
  );
}
