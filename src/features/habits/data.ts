import { CiCalculator1 } from "react-icons/ci";
import {
  LuBike,
  LuBookOpen,
  LuBrain,
  LuCalendarCheck,
  LuCheck,
  LuCode,
  LuDroplets,
  LuFootprints,
  LuPenLine,
  LuSunrise,
  LuTimer,
  LuWind,
} from "react-icons/lu";

export type HabitKind = "timer" | "checkbox" | "count";
export type HabitStatus = "on-track" | "needs-attention" | "completed" | "archived";

export type Habit = {
  id: string;
  title: string;
  cue: string;
  description: string;
  icon: typeof LuCode;
  kind: HabitKind;
  frequency: string;
  target: number;
  unit?: string;
  streak: number;
  bestStreak: number;
  status: HabitStatus;
  /** Completion over the last seven days, oldest first. */
  recent: boolean[];
  /** Lower numbers were added more recently. */
  added: number;
};

export const HABITS: Habit[] = [
  {
    id: "deep-work-code",
    title: "Deep Work & Code",
    cue: "After standup · one problem at a time",
    description: "Protect a single block for the hardest problem of the day.",
    icon: LuCode,
    kind: "timer",
    frequency: "Daily · 90 min",
    target: 90,
    unit: "min",
    streak: 6,
    bestStreak: 14,
    status: "on-track",
    recent: [true, true, false, true, true, true, false],
    added: 9,
  },
  {
    id: "morning-meditation",
    title: "Morning Meditation",
    cue: "Before opening your inbox",
    description: "Ten quiet minutes before the day starts making requests.",
    icon: LuSunrise,
    kind: "timer",
    frequency: "Every morning · 10 min",
    target: 10,
    unit: "min",
    streak: 12,
    bestStreak: 28,
    status: "completed",
    recent: [true, true, true, false, true, true, true],
    added: 8,
  },
  {
    id: "hydration-goal",
    title: "Hydration Goal",
    cue: "Across the day",
    description: "Keep water on the desk and count each glass as you go.",
    icon: LuDroplets,
    kind: "count",
    frequency: "Daily · 8 glasses",
    target: 8,
    unit: "glasses",
    streak: 9,
    bestStreak: 21,
    status: "on-track",
    recent: [true, true, true, false, true, true, true],
    added: 7,
  },
  {
    id: "read-20-pages",
    title: "Read 20 Pages",
    cue: "Before bed · phone in another room",
    description: "A small, reliable reading target that fits on a busy day.",
    icon: LuBookOpen,
    kind: "count",
    frequency: "Daily · 20 pages",
    target: 20,
    unit: "pages",
    streak: 14,
    bestStreak: 30,
    status: "completed",
    recent: [true, true, true, true, false, true, true],
    added: 6,
  },
  {
    id: "afternoon-cardio",
    title: "Afternoon Cardio",
    cue: "After lunch · 30 minutes",
    description: "A brisk walk or a short ride to reset the afternoon slump.",
    icon: LuBike,
    kind: "timer",
    frequency: "Mon, Wed, Fri · 30 min",
    target: 30,
    unit: "min",
    streak: 4,
    bestStreak: 11,
    status: "needs-attention",
    recent: [true, false, true, false, true, false, false],
    added: 5,
  },
  {
    id: "evening-journal",
    title: "Evening Journal",
    cue: "After dinner · one page",
    description: "Write down what worked and what you would do differently.",
    icon: LuPenLine,
    kind: "checkbox",
    frequency: "Daily",
    target: 1,
    streak: 7,
    bestStreak: 19,
    status: "on-track",
    recent: [true, true, true, true, true, false, true],
    added: 4,
  },
  {
    id: "weekly-review",
    title: "Weekly Review",
    cue: "Sunday morning · 20 minutes",
    description: "Look back at the week and choose one thing to adjust.",
    icon: LuCalendarCheck,
    kind: "checkbox",
    frequency: "Sundays",
    target: 1,
    streak: 5,
    bestStreak: 8,
    status: "on-track",
    recent: [false, false, false, false, false, false, true],
    added: 3,
  },
  {
    id: "stretch-break",
    title: "Stretch Break",
    cue: "Mid-afternoon · away from the desk",
    description: "Five minutes of movement between long meetings.",
    icon: LuWind,
    kind: "checkbox",
    frequency: "Weekdays",
    target: 1,
    streak: 3,
    bestStreak: 9,
    status: "needs-attention",
    recent: [true, true, false, true, true, false, false],
    added: 2,
  },
  {
    id: "cold-start",
    title: "Cold Start",
    cue: "Right after waking up",
    description: "A short cold shower to make the first minute feel different.",
    icon: LuBrain,
    kind: "checkbox",
    frequency: "Daily",
    target: 1,
    streak: 2,
    bestStreak: 6,
    status: "needs-attention",
    recent: [true, false, true, true, false, true, false],
    added: 1,
  },
];

export const ARCHIVED_HABITS: Habit[] = [
  {
    id: "language-drills",
    title: "Language Drills",
    cue: "Commute · 15 minutes",
    description: "A daily drill that stopped fitting the new commute.",
    icon: LuPenLine,
    kind: "count",
    frequency: "Daily · 15 min",
    target: 15,
    unit: "min",
    streak: 0,
    bestStreak: 12,
    status: "archived",
    recent: [false, false, false, false, false, false, false],
    added: 0,
  },
  {
    id: "step-challenge",
    title: "Step Challenge",
    cue: "All day",
    description: "Finished the challenge and retired the tracker.",
    icon: LuFootprints,
    kind: "count",
    frequency: "Daily · 10k steps",
    target: 10000,
    unit: "steps",
    streak: 0,
    bestStreak: 24,
    status: "archived",
    recent: [false, false, false, false, false, false, false],
    added: 0,
  },
];

export const KIND_LABEL: Record<HabitKind, string> = {
  timer: "Timer",
  checkbox: "Check-in",
  count: "Counter",
};

export const KIND_ICON: Record<HabitKind, typeof LuCode> = {
  timer: LuTimer,
  checkbox: LuCheck,
  count: CiCalculator1,
};

export const STATUS_LABEL: Record<HabitStatus, string> = {
  "on-track": "On track",
  "needs-attention": "Needs a nudge",
  completed: "Done today",
  archived: "Archived",
};

export function recentCount(habit: Habit) {
  return habit.recent.filter(Boolean).length;
}
