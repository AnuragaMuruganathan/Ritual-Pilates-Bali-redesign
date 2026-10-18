export const site = {
  name: "Ritual Pilates Studio",
  tagline: "Reformer Pilates under the stars",
  whatsapp: "6281139601590",
  whatsappDisplay: "+62 811 3960 1590",
  email: "admin@ritualpilatesbali.com",
  instagram: "https://www.instagram.com/ritualpilatesbali/",
  instagramHandle: "@ritualpilatesbali",
  address: ["Jl. Kayu Tulang, Ruko Unit S2", "Canggu, Kuta Utara", "Bali 80351"],
  mapsUrl: "https://maps.google.com/?q=Ritual+Pilates+Studio+Canggu+Bali",
  mapsEmbed:
    "https://maps.google.com/maps?q=Ritual%20Pilates%20Studio%20Canggu%20Bali&z=16&output=embed",
  hours: [
    { days: "Mon – Sat", time: "8:00 am – 1:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/pricing", label: "Pricing" },
  { href: "/schedule", label: "Schedule" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;
