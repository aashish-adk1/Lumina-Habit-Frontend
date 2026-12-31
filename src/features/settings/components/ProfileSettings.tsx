import { useState, type FormEvent } from "react";
import { LuCheck } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ProfileSettingsProps = {
  onSaved: (name: string) => void;
};

export default function ProfileSettings({ onSaved }: ProfileSettingsProps) {
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex@luminahabit.com");
  const [timezone, setTimezone] = useState("Europe/Berlin");
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
    onSaved(name.trim() || "Alex Rivera");
  }

  return (
    <section
      aria-labelledby="profile-settings"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Account
        </p>
        <h2
          id="profile-settings"
          className="mt-2 text-[15px] font-semibold tracking-[-0.02em]"
        >
          Profile
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          The name and email shown across your workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="settings-name" className="text-xs">
            Display name
          </Label>
          <Input
            id="settings-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setSaved(false);
            }}
            className="h-10 rounded-lg text-[13px]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="settings-email" className="text-xs">
            Email
          </Label>
          <Input
            id="settings-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSaved(false);
            }}
            className="h-10 rounded-lg text-[13px]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="settings-timezone" className="text-xs">
            Timezone
          </Label>
          <Input
            id="settings-timezone"
            value={timezone}
            onChange={(event) => {
              setTimezone(event.target.value);
              setSaved(false);
            }}
            className="h-10 rounded-lg text-[13px]"
          />
          <p className="text-[11px] text-muted-foreground">
            Used to time your reminders and daily reset.
          </p>
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-10 cursor-pointer rounded-full px-5 text-[13px]"
        >
          {saved ? (
            <>
              <LuCheck className="size-4" />
              Saved
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </form>
    </section>
  );
}
