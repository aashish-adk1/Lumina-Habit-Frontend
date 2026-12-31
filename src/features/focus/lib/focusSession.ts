export const HABIT_NAME = "Deep Work & Code";
export const HABIT_KIND_LABEL = "Timer habit";
export const TARGET_MINUTES = 1;
export const TARGET_SECONDS = TARGET_MINUTES * 60;
export const TICK_COUNT = 60;
export const SESSION_LABEL = "07 / 12";
export const STREAK_DAYS = 6;

export function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
