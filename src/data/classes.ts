export type RitualClass = {
  slug: string;
  name: string;
  image: string;
  /** object-position for the tall arch card crop */
  cardPosition?: string;
  duration: string;
  level: string;
  focus: string;
  short: string;
  description: string;
  idealFor: string;
};

export const classes: RitualClass[] = [
  {
    slug: "daily-ritual",
    name: "Daily Ritual",
    image: "/images/daily-ritual.jpg",
    cardPosition: "38% center",
    duration: "50 min",
    level: "Open to all",
    focus: "Full body",
    short: "Our signature full-body sculpt.",
    description:
      "A full-body Reformer workout that sculpts and tones through controlled, purposeful movement.",
    idealFor: "A complete session focused on muscle sculpting and overall strength.",
  },
  {
    slug: "strength-ritual",
    name: "Strength Ritual",
    image: "/images/strength-ritual.jpg",
    cardPosition: "32% center",
    duration: "50 min",
    level: "Open to all",
    focus: "Glutes & lower body",
    short: "Heavier springs. Stronger glutes.",
    description:
      "A glute and lower-body focused class that builds strength and endurance with heavier springs.",
    idealFor: "A lower-body session that targets and builds glute strength.",
  },
  {
    slug: "balance-ritual",
    name: "Balance Ritual",
    image: "/images/balance-ritual.jpg",
    cardPosition: "40% center",
    duration: "50 min",
    level: "Open to all",
    focus: "Stretch & recovery",
    short: "Stretch, release, restore.",
    description:
      "A Reformer stretch class that improves flexibility and releases tension after an intense week.",
    idealFor: "A gentle, restorative class for flexibility, balance and recovery.",
  },
  {
    slug: "beginners-ritual",
    name: "Beginner’s Ritual",
    image: "/images/beginners-ritual.jpg",
    cardPosition: "72% center",
    duration: "50 min",
    level: "Beginner",
    focus: "Foundations",
    short: "Your first step on the Reformer.",
    description:
      "Master the basics — alignment, smooth transitions and controlled movement — at an easy pace.",
    idealFor: "Anyone new to Reformer Pilates or building confidence with the basics.",
  },
];
