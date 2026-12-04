export const COURSE = {
  brandName: "PranaFlow",
  slug: "yoga-for-stress-relief",
  title: "Yoga for Stress Relief",
  subtitle:
    "A 5-day guided yoga, breathwork & relaxation program (45 mins/day) to release daily tension and restore calm.",
  priceInr: 399,
  duration: "5 Days · 45 mins/day",
  sessionLength: "45 mins / day",
  totalDays: 5,
  level: "Beginner-friendly",
  language: "English",
  accessDays: 90,
  instructor: {
    name: "Ananya Sharma",
    credentials: "Certified Hatha & Restorative Yoga Teacher · 8+ years teaching",
    bio: "Ananya specializes in practical, accessible yoga for working professionals and beginners. Her sessions focus on slow, mindful movement and nervous-system regulation without intimidating poses.",
  },
  modules: [
    {
      time: "Day 1 · 45 mins",
      title: "Grounding & Nervous System Reset",
      image: "/images/hero-yoga.jpg",
      description:
        "Gentle foundational stretches and calming breathwork to release surface tension and settle your mind.",
      activities: [
        { time: "00–10 min", title: "Box Breathing & Body Scan" },
        { time: "10–25 min", title: "Gentle Spine & Cat-Cow Mobility" },
        { time: "25–38 min", title: "Grounding Seated Forward Folds" },
        { time: "38–45 min", title: "Guided Savasana Relaxation" },
      ],
    },
    {
      time: "Day 2 · 45 mins",
      title: "Neck, Shoulder & Upper-Back Release",
      image: "/images/day2-neck.jpg",
      description:
        "Targeted movements for desk stiffness, posture fatigue, and upper-body tightness.",
      activities: [
        { time: "00–08 min", title: "Diaphragmatic Breathing" },
        { time: "08–22 min", title: "Desk-Tension Neck & Shoulder Rolls" },
        { time: "22–37 min", title: "Chest Openers & Puppy Pose Flow" },
        { time: "37–45 min", title: "Supported Upper-Back Rest" },
      ],
    },
    {
      time: "Day 3 · 45 mins",
      title: "Breathwork & Mental Clarity",
      image: "/images/breathwork-focus.jpg",
      description:
        "Guided pranayama techniques and mindful flow to quiet racing thoughts and restore focus.",
      activities: [
        { time: "00–12 min", title: "Alternate Nostril Breathing (Nadi Shodhana)" },
        { time: "12–28 min", title: "Slow Sun-Salutation Variations" },
        { time: "28–38 min", title: "Standing Balance & Focus Hold" },
        { time: "38–45 min", title: "Silent Mindful Stillness" },
      ],
    },
    {
      time: "Day 4 · 45 mins",
      title: "Hip Opening & Restorative Flow",
      image: "/images/day4-hips.jpg",
      description:
        "Slow, floor-based sequences to release deeply held physical and emotional stress.",
      activities: [
        { time: "00–08 min", title: "Slow Exhale Reset" },
        { time: "08–24 min", title: "Gentle Hip & Hamstring Release" },
        { time: "24–37 min", title: "Reclined Twists & Pigeon Prep" },
        { time: "37–45 min", title: "Deep Restorative Savasana" },
      ],
    },
    {
      time: "Day 5 · 45 mins",
      title: "Full-Body Integration & Deep Relaxation",
      image: "/images/benefits-calm.jpg",
      description:
        "A complete 45-minute mind-body reset and guided Savasana you can repeat anytime.",
      activities: [
        { time: "00–10 min", title: "Centering Breath & Intention" },
        { time: "10–28 min", title: "Full-Body Stress-Relief Flow" },
        { time: "28–38 min", title: "Cooling Twists & Legs-Up-the-Wall" },
        { time: "38–45 min", title: "Yoga Nidra Body-Scan Wind-Down" },
      ],
    },
  ],
  benefits: [
    "Build a calm 5-day routine (45 minutes/day) that fits easily before or after work",
    "Release stiffness in your neck, shoulders, hips, and lower back",
    "No flexibility or prior yoga experience required—just a mat or comfortable floor",
    "Replay any of the 5 sessions as often as you like for 90 days on any device",
  ],
  faqs: [
    {
      q: "Do I need prior yoga experience?",
      a: "Not at all. Every movement across all 5 days is explained clearly at a gentle pace for complete beginners.",
    },
    {
      q: "How is the 5-day program structured?",
      a: "You get 5 pre-recorded guided sessions of 45 minutes each—follow one per day or go at your own pace.",
    },
    {
      q: "How long will I have access to the course?",
      a: "You get unlimited playback of all 5 sessions for 90 days from the date of your one-time ₹399 payment.",
    },
    {
      q: "What payment methods are accepted?",
      a: "UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and Netbanking.",
    },
  ],
} as const;
