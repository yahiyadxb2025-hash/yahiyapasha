// ── 75th Urs Shareef — editable event content ──────────────────────────────
// Update the date, poster details, schedule, and highlights here.
// Everything below feeds the /75th-urs-shareef page.

// Target date for the countdown. Format: "YYYY-MM-DDTHH:mm:ss" (local time).
// Replace with the confirmed Urs date when available.
export const ursDate = "2026-12-01T19:30:00";

export const ursEvent = {
  title: "75th Urs Shareef",
  honoured: "Hazrat Syed Mohammed Yahiya Pasha RH",
  tagline:
    "A sacred gathering of remembrance, devotion, teachings, and spiritual connection.",
  badge: "Special Event",
  intro:
    "The 75th Urs Shareef brings devotees together for days of remembrance, recitation, teachings, and dua. Join us as we honour a timeless spiritual legacy and renew our connection to his guidance.",
  dateLabel: "1st December 2026 (Date to be confirmed)",
  locationLabel: "Dargah Shareef, Hazrat Yahiya Pasha RH",
};

// Daily activities timeline.
export const ursActivities = [
  {
    day: "Day 1",
    title: "Opening Ceremony",
    time: "After Maghrib",
    description: "Opening dua, recitation, and spiritual gathering.",
    icon: "lamp",
  },
  {
    day: "Day 2",
    title: "Dars & Teachings",
    time: "After Isha",
    description: "Spiritual teachings and remembrance gathering.",
    icon: "book",
  },
  {
    day: "Day 3",
    title: "Mehfil-e-Sama",
    time: "Evening",
    description: "Devotional gathering and spiritual poetry.",
    icon: "star",
  },
  {
    day: "Day 4",
    title: "Langar & Community Gathering",
    time: "Afternoon",
    description: "Community meal and public gathering.",
    icon: "users",
  },
  {
    day: "Final Day",
    title: "Main Urs Shareef Ceremony",
    time: "After Isha",
    description: "Main gathering, dua, and closing ceremony.",
    icon: "moon",
  },
];

// Spiritual highlights grid.
export const ursHighlights = [
  {
    title: "Quran Recitation",
    icon: "book",
    description: "Daily tilawat and blessings of the Holy Quran.",
  },
  {
    title: "Dars & Teachings",
    icon: "lamp",
    description: "Spiritual lessons rooted in his irshadat.",
  },
  {
    title: "Zikr Gathering",
    icon: "heart",
    description: "Assemblies of remembrance and devotion.",
  },
  {
    title: "Mehfil-e-Sama",
    icon: "star",
    description: "Devotional poetry and sacred recitation.",
  },
  {
    title: "Langar",
    icon: "users",
    description: "Community meal served to all visitors.",
  },
  {
    title: "Dua Ceremony",
    icon: "moon",
    description: "Collective prayer and closing supplication.",
  },
];

// Visitor information.
export const ursVisitorInfo = {
  location: "Dargah Shareef, Hazrat Yahiya Pasha RH\n(Full address available on request)",
  timings: "Open daily during the Urs — morning to late evening",
  parking: "Parking available near the main gate; arrive early on the final day",
  seating: "Separate and respectful family seating arrangements provided",
  contact: "+91 00000 00000",
};

// Gallery preview tiles (pure CSS — no external images required).
export const ursGallery = [
  { title: "The Sacred Gathering", tone: "from-emerald-600 to-emerald-900", span: "row-span-2" },
  { title: "Lamps of the Shrine", tone: "from-emerald-700 to-ink" },
  { title: "Devotees in Dua", tone: "from-emerald-800 to-emerald-950" },
  { title: "Mehfil-e-Sama", tone: "from-emerald-700 to-emerald-900" },
  { title: "Langar Service", tone: "from-emerald-600 to-emerald-800", span: "row-span-2" },
  { title: "The Dargah at Dusk", tone: "from-emerald-800 to-ink" },
  { title: "Recitation Majlis", tone: "from-emerald-700 to-emerald-950" },
];
