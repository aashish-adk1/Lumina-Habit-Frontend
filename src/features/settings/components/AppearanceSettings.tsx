import { cn } from "cn";
import { LuMoon, LuSun } from "react-icons/lu";

import { useTheme, type Theme } from "@/lib/theme";

const THEME_OPTIONS: {
  value: Theme;
  label: string;
  icon: typeof LuSun;
}[] = [
  { value: "light", label: "Light", icon: LuSun },
  { value: "dark", label: "Dark", icon: LuMoon },
];

export default function AppearanceSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <section
      aria-labelledby="appearance-settings"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Look &amp; feel
        </p>
        <h2
          id="appearance-settings"
          className="mt-2 text-[15px] font-semibold tracking-[-0.02em]"
        >
          Appearance
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Pick the theme that makes showing up easiest.
        </p>
      </div>

      <div
        role="group"
        aria-label="Theme"
        className="mt-6 grid grid-cols-2 gap-2"
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const active = theme === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => setTheme(value)}
              aria-pressed={active}
              className={cn(
                "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-[13px] font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-foreground bg-muted text-foreground"
                  : "border-border text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
        Your choice is saved on this device and applied everywhere in Lumina
        Habit.
      </p>
    </section>
  );
}
