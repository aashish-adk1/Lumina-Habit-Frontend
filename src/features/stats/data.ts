import {
  LuBike,
  LuBookOpen,
  LuCode,
  LuSunrise,
} from "react-icons/lu";
import type { IconType } from "react-icons";

export type Period = "Week" | "Month" | "Year";

export type DayPoint = {
  label: string;
  name: string;
  hours: number;
};

export type PeriodData = {
  range: string;
  points: DayPoint[];
};

export const TARGET_HOURS = 2.5;
/** Top of the chart scale, leaving a little headroom above the tallest bar. */
export const CHART_MAX_HOURS = 4.4;

export const PERIODS: Period[] = ["Week", "Month", "Year"];

export const PERIOD_DATA: Record<Period, PeriodData> = {
  Week: {
    range: "Mon – Sun, this week",
    points: [
      { label: "Mon", name: "Monday", hours: 3.2 },
      { label: "Tue", name: "Tuesday", hours: 3.6 },
      { label: "Wed", name: "Wednesday", hours: 2.4 },
      { label: "Thu", name: "Thursday", hours: 4.1 },
      { label: "Fri", name: "Friday", hours: 3.3 },
      { label: "Sat", name: "Saturday", hours: 1.8 },
      { label: "Sun", name: "Sunday", hours: 2.9 },
    ],
  },
  Month: {
    range: "Oct 1 – Oct 24, 2026",
    points: [
      3.2, 3.6, 2.4, 4.1, 2.9, 1.9, 2.4, 3.9, 3.4, 3.0, 4.1, 2.9, 1.8, 3.8,
      3.1, 4.0, 2.8, 2.4, 4.1, 2.2, 3.6, 3.9, 3.2, 2.9,
    ].map((hours, index) => ({
      label: String(index + 1),
      name: `Oct ${index + 1}`,
      hours,
    })),
  },
  Year: {
    range: "Jan – Dec 2026",
    points: [
      { label: "Jan", name: "January", hours: 2.9 },
      { label: "Feb", name: "February", hours: 3.1 },
      { label: "Mar", name: "March", hours: 2.4 },
      { label: "Apr", name: "April", hours: 3.4 },
      { label: "May", name: "May", hours: 2.7 },
      { label: "Jun", name: "June", hours: 2.2 },
      { label: "Jul", name: "July", hours: 3.0 },
      { label: "Aug", name: "August", hours: 3.3 },
      { label: "Sep", name: "September", hours: 2.6 },
      { label: "Oct", name: "October", hours: 3.2 },
      { label: "Nov", name: "November", hours: 2.8 },
      { label: "Dec", name: "December", hours: 3.1 },
    ],
  },
};

export const Y_TICKS = [0, 1, 2, 3, 4];

export function formatHours(hours: number) {
  return `${hours.toFixed(1)}h`;
}

export function percentFromBottom(hours: number) {
  return (hours / CHART_MAX_HOURS) * 100;
}

export type HabitTimeEntry = {
  title: string;
  icon: IconType;
  time: string;
  percent: number;
  barClassName: string;
};

export const TIME_BY_HABIT: HabitTimeEntry[] = [
  {
    title: "Deep Work & Code",
    icon: LuCode,
    time: "32h 15m",
    percent: 59,
    barClassName: "bg-foreground",
  },
  {
    title: "Reading & Learning",
    icon: LuBookOpen,
    time: "12h 40m",
    percent: 23,
    barClassName: "bg-foreground/70",
  },
  {
    title: "Meditation & Mindfulness",
    icon: LuSunrise,
    time: "5h 25m",
    percent: 10,
    barClassName: "bg-foreground/45",
  },
  {
    title: "Cardio & Fitness",
    icon: LuBike,
    time: "4h 00m",
    percent: 8,
    barClassName: "bg-foreground/25",
  },
];

export type HeatLevel = 0 | 1 | 2 | 3 | 4 | "empty";

export type HeatCell = {
  label: string;
  level: HeatLevel;
};

export type ConsistencyRow = {
  title: string;
  icon: IconType;
  cells: HeatCell[];
};

export const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const HEAT_CELL_CLASS: Record<HeatLevel, string> = {
  0: "bg-muted/60 text-muted-foreground",
  1: "bg-foreground/10 text-foreground",
  2: "bg-foreground/30 text-foreground",
  3: "bg-foreground/60 text-background",
  4: "bg-foreground text-background",
  empty:
    "border border-dashed border-border bg-transparent text-muted-foreground/70",
};

export const LEGEND_SWATCHES = [
  "bg-foreground/10",
  "bg-foreground/30",
  "bg-foreground/60",
  "bg-foreground/80",
  "bg-foreground",
];

export const WEEKLY_CONSISTENCY: ConsistencyRow[] = [
  {
    title: "Deep Work",
    icon: LuCode,
    cells: [
      { label: "4.5h", level: 4 },
      { label: "5.0h", level: 4 },
      { label: "4.0h", level: 3 },
      { label: "5.5h", level: 4 },
      { label: "4.2h", level: 3 },
      { label: "2.0h", level: 2 },
      { label: "Rest", level: 0 },
    ],
  },
  {
    title: "Reading",
    icon: LuBookOpen,
    cells: [
      { label: "1.5h", level: 1 },
      { label: "2.0h", level: 2 },
      { label: "1.0h", level: 1 },
      { label: "2.0h", level: 2 },
      { label: "1.5h", level: 1 },
      { label: "2.5h", level: 2 },
      { label: "2.0h", level: 2 },
    ],
  },
  {
    title: "Meditation",
    icon: LuSunrise,
    cells: [
      { label: "45m", level: 3 },
      { label: "45m", level: 3 },
      { label: "–", level: "empty" },
      { label: "45m", level: 3 },
      { label: "45m", level: 3 },
      { label: "60m", level: 4 },
      { label: "60m", level: 4 },
    ],
  },
  {
    title: "Cardio",
    icon: LuBike,
    cells: [
      { label: "60m", level: 4 },
      { label: "Rest", level: 0 },
      { label: "60m", level: 4 },
      { label: "Rest", level: 0 },
      { label: "60m", level: 4 },
      { label: "60m", level: 4 },
      { label: "Rest", level: 0 },
    ],
  },
];
