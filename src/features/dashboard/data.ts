export type HabitKind = "timer" | "checkbox" | "count";

export type Habit = {
  id: string;
  title: string;
  cue: string;
  kind: HabitKind;
  /** Minutes for timers, glasses for counts, 1 for check-ins. */
  target: number;
  /** Minutes logged, current count, or 0/1 for check-ins. */
  progress: number;
  /** Consecutive days completed before today. */
  streak: number;
  unit?: string;
};

export const HABITS: Habit[] = [
  {
    id: "deep-work-code",
    title: "Deep Work & Code",
    cue: "After standup · one problem at a time",
    kind: "timer",
    target: 90,
    progress: 25,
    streak: 6,
    unit: "min",
  },
  {
    id: "morning-meditation",
    title: "Morning Meditation",
    cue: "Before opening your inbox",
    kind: "checkbox",
    target: 1,
    progress: 1,
    streak: 12,
  },
  {
    id: "hydration-goal",
    title: "Hydration Goal",
    cue: "Across the day",
    kind: "count",
    target: 8,
    progress: 6,
    streak: 9,
    unit: "glasses",
  },
  {
    id: "read-20-pages",
    title: "Read 20 Pages",
    cue: "Before bed · phone in another room",
    kind: "count",
    target: 20,
    progress: 20,
    streak: 14,
    unit: "pages",
  },
  {
    id: "afternoon-cardio",
    title: "Afternoon Cardio",
    cue: "After lunch · 30 minutes",
    kind: "timer",
    target: 30,
    progress: 0,
    streak: 4,
    unit: "min",
  },
];

/** Completed habits for Monday through Sunday of this week, before today. */
export const WEEK_HISTORY = [4, 5, 3, 5, 4, 2, 1];

export const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function isHabitComplete(habit: Habit) {
  return habit.progress >= habit.target;
}

export function habitStreak(habit: Habit) {
  return habit.streak + (isHabitComplete(habit) ? 1 : 0);
}
