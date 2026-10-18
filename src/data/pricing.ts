export type Plan = {
  name: string;
  price: string;
  unit: string;
  credits: string;
  validity: string;
  /** Effective price per class, shown so packs can be compared */
  perClass?: string;
  perks?: string[];
  badge?: string;
  featured?: boolean;
};

export const packs: Plan[] = [
  {
    name: "Intro Offer",
    price: "600K",
    unit: "one time",
    credits: "3 classes",
    validity: "Valid 21 days",
    perClass: "200K",
    perks: ["For first-time guests", "Any class type"],
    featured: true,
  },
  { name: "Single Visit", price: "280K", unit: "one time", credits: "1 class", validity: "Valid 14 days", perClass: "280K" },
  { name: "5 Class Pack", price: "1.25M", unit: "one time", credits: "5 classes", validity: "Valid 45 days", perClass: "250K" },
  { name: "10 Class Pack", price: "2.5M", unit: "one time", credits: "10 classes", validity: "Valid 2 months", perClass: "250K" },
];

export const memberships: Plan[] = [
  {
    name: "Monthly Unlimited",
    price: "3.5M",
    unit: "per month",
    credits: "Unlimited classes",
    validity: "Month to month",
    perks: ["Up to 2 bookings a day", "No auto-renewal"],
  },
  {
    name: "Annual Unlimited",
    price: "20M",
    unit: "per year",
    credits: "Unlimited classes",
    validity: "Valid 12 months",
    perks: ["Credits renew daily"],
    badge: "Best value",
  },
];

/** What the price buys, in one line: per-class value for packs, billing period for memberships */
export const priceNote = (plan: Plan) => (plan.unit === "one time" && plan.perClass ? `Rp${plan.perClass} per class` : plan.unit);
