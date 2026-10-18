// Every answer restates facts already published elsewhere on the site (pricing, hours, address, class format).
export const faqs: { topic: string; items: { q: string; a: string[] }[] }[] = [
  {
    topic: "Booking",
    items: [
      {
        q: "How do I book?",
        a: [
          "Message us on WhatsApp with your preferred class and time — we’ll confirm your spot.",
          "New here? Start with the Intro Offer: 3 classes for Rp600K.",
        ],
      },
      {
        q: "What if a class is full?",
        a: ["Join the waitlist. If someone cancels, the next person is moved in and we’ll confirm with you."],
      },
    ],
  },
  {
    topic: "Beginners",
    items: [
      {
        q: "I’m new to Reformer Pilates. Where do I start?",
        a: [
          "Our Beginner’s Ritual is built for you. Every other class also suits all fitness levels.",
          "Arrive 10 minutes early on your first visit and let your instructor know — they’ll walk you through the equipment.",
        ],
      },
      {
        q: "How long is a class, and how many people are in it?",
        a: ["Every class is 50 minutes, with 8 Reformers per class."],
      },
    ],
  },
  {
    topic: "Pricing & packs",
    items: [
      {
        q: "How much does a class cost?",
        a: [
          "A single visit is Rp280K. Class packs bring it to Rp250K a class — 5 classes for Rp1.25M, or 10 for Rp2.5M.",
          "First time with us? The Intro Offer gives you 3 classes for Rp600K.",
        ],
      },
      {
        q: "When does my pack start?",
        a: ["Validity starts from your first booking, not the day you buy."],
      },
      {
        q: "Do memberships auto-renew?",
        a: [
          "No. Monthly Unlimited runs month to month with no auto-renewal, and lets you book up to 2 classes a day.",
          "Annual Unlimited is valid for 12 months.",
        ],
      },
    ],
  },
  {
    topic: "Policies",
    items: [
      {
        q: "What if I’m late?",
        a: ["Entry closes 5 minutes after class starts. Check-in opens 10 minutes before — please arrive early."],
      },
      {
        q: "How do cancellations work?",
        a: [
          "Cancel at least 8 hours before class to keep your credit.",
          "Later cancellations and no-shows forfeit the credit. Three no-shows pause future bookings.",
        ],
      },
    ],
  },
  {
    topic: "At the studio",
    items: [
      {
        q: "Where are you?",
        a: ["Jl. Kayu Tulang, Ruko Unit S2, Canggu, Kuta Utara, Bali 80351."],
      },
      {
        q: "When are you open?",
        a: ["Monday to Saturday, 8:00 am – 1:00 pm. We’re closed on Sundays."],
      },
    ],
  },
  {
    topic: "What to bring",
    items: [
      {
        q: "Do I need grip socks?",
        a: [
          "Yes — grip socks covering the whole sole are required for hygiene and safety.",
          "Forgot yours? Buy or rent a pair at the studio.",
        ],
      },
      {
        q: "What’s provided?",
        a: ["Sweat towels, water, cold towelettes and hair ties — all complimentary."],
      },
    ],
  },
];

export const topicId = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, "-");
