export type Slot = { time: string; cls: string; coach: string };

export const schedule: { day: string; short: string; slots: Slot[] }[] = [
  {
    day: "Monday",
    short: "Mon",
    slots: [
      { time: "8:00", cls: "Beginner’s Ritual", coach: "Jenna M." },
      { time: "10:00", cls: "Daily Ritual", coach: "Ella B." },
      { time: "11:00", cls: "Strength Ritual", coach: "Ella B." },
      { time: "12:00", cls: "Strength Ritual", coach: "Ella B." },
    ],
  },
  {
    day: "Tuesday",
    short: "Tue",
    slots: [
      { time: "8:00", cls: "Strength Ritual", coach: "Sophie F." },
      { time: "9:00", cls: "Daily Ritual", coach: "Jenna M." },
      { time: "10:00", cls: "Strength Ritual", coach: "Jenna M." },
      { time: "11:00", cls: "Daily Ritual", coach: "Shayla H." },
      { time: "12:00", cls: "Daily Ritual", coach: "Shayla H." },
    ],
  },
  {
    day: "Wednesday",
    short: "Wed",
    slots: [
      { time: "8:00", cls: "Daily Ritual", coach: "Sophie F." },
      { time: "9:00", cls: "Daily Ritual", coach: "Jenna M." },
      { time: "10:00", cls: "Beginner’s Ritual", coach: "Jenna M." },
      { time: "11:00", cls: "Strength Ritual", coach: "Shayla H." },
      { time: "12:00", cls: "Strength Ritual", coach: "Shayla H." },
    ],
  },
  {
    day: "Thursday",
    short: "Thu",
    slots: [
      { time: "9:00", cls: "Strength Ritual", coach: "Justine B." },
      { time: "10:00", cls: "Strength Ritual", coach: "Justine B." },
      { time: "11:00", cls: "Daily Ritual", coach: "Shayla H." },
      { time: "12:00", cls: "Daily Ritual", coach: "Shayla H." },
    ],
  },
  {
    day: "Friday",
    short: "Fri",
    slots: [
      { time: "9:00", cls: "Daily Ritual", coach: "Ella B." },
      { time: "10:00", cls: "Daily Ritual", coach: "Ella B." },
      { time: "11:00", cls: "Strength Ritual", coach: "Molly S." },
      { time: "12:00", cls: "Balance Ritual", coach: "Molly S." },
    ],
  },
  {
    day: "Saturday",
    short: "Sat",
    slots: [
      { time: "9:00", cls: "Daily Ritual", coach: "Sophie F." },
      { time: "10:00", cls: "Daily Ritual", coach: "Sophie F." },
      { time: "11:00", cls: "Strength Ritual", coach: "Sophie F." },
      { time: "12:00", cls: "Daily Ritual", coach: "Sophie F." },
    ],
  },
];
