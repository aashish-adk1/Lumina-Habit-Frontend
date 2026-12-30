export type NotificationTone = "gentle" | "cheesy" | "dramatic" | "sassy";

export type NotificationSample = {
  title: string;
  body: string;
};

export type NotificationToneOption = {
  value: NotificationTone;
  label: string;
  hint: string;
};

export const NOTIFICATION_TONES: NotificationToneOption[] = [
  {
    value: "gentle",
    label: "Gentle",
    hint: "Warm, quiet nudges that feel like a friendly tap on the shoulder.",
  },
  {
    value: "cheesy",
    label: "Cheesy",
    hint: "Pun-heavy encouragement with a side of confetti energy.",
  },
  {
    value: "dramatic",
    label: "Dramatic",
    hint: "Your streak is on the line and the clock is ticking.",
  },
  {
    value: "sassy",
    label: "Sassy",
    hint: "A little attitude, because guilt trips apparently work.",
  },
];

export const NOTIFICATION_SAMPLES: Record<
  NotificationTone,
  NotificationSample[]
> = {
  gentle: [
    {
      title: "A tiny nudge",
      body: "Your future self is quietly rooting for you. Two minutes on Deep Work is enough to keep the thread.",
    },
    {
      title: "No pressure, just presence",
      body: "One small check-in keeps the streak warm. You do not have to be perfect — just here.",
    },
    {
      title: "Still time for a small win",
      body: "Pick the easiest habit on your list and give it a minute. That counts, and it matters.",
    },
  ],
  cheesy: [
    {
      title: "Is that a streak I smell? 👀",
      body: "It has been a few hours since your last check-in. Even one tiny glass of water counts, superstar!",
    },
    {
      title: "Your habits miss you",
      body: "No, really. Hydration Goal has been staring at the door all afternoon. Come say hi!",
    },
    {
      title: "You've got this — and a little cheese",
      body: "Deep Work is waiting with open arms. Five focused minutes and we will cheer embarrassingly loud.",
    },
  ],
  dramatic: [
    {
      title: "🚨 YOUR STREAK IS ON THE LINE",
      body: "Deep Work is staring at you through the window. One session before midnight saves 6 days of hard work.",
    },
    {
      title: "The clock is plotting against you",
      body: "You have 4 hours left to check in. Do not let today become the day the streak ends.",
    },
    {
      title: "This is not a drill",
      body: "One habit. One tap. Everything you have built is hanging in the balance. Go, go, go.",
    },
  ],
  sassy: [
    {
      title: "Oh, so we're ignoring each other now?",
      body: "Hydration Goal would like a word. And a glass of water. Mostly the water.",
    },
    {
      title: "Cute streak. Be a shame if something happened to it.",
      body: "One check-in. That's it. Prove you're not all talk.",
    },
    {
      title: "We both know you're not busy",
      body: "Your phone is in your hand right now. Two minutes on Reading & Learning. Chop chop.",
    },
  ],
};

export type ReminderCadence = "gentle" | "steady" | "relentless";

export type ReminderCadenceOption = {
  value: ReminderCadence;
  label: string;
  hint: string;
};

export const REMINDER_CADENCES: ReminderCadenceOption[] = [
  {
    value: "gentle",
    label: "Gentle",
    hint: "One reminder a day, right when it is most useful.",
  },
  {
    value: "steady",
    label: "Steady",
    hint: "A morning nudge, an afternoon check-in, and one last call.",
  },
  {
    value: "relentless",
    label: "Relentless",
    hint: "Every couple of hours until the habit is checked off.",
  },
];
