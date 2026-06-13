// Structured datasets: the four sons, books, media gallery items.
// Names/roles below are respectful placeholders to be replaced with final content.

export const sons = [
  {
    slug: "eldest-son",
    name: "Hazrat Sahibzada (Eldest Son) RH",
    role: "Custodian of the Spiritual Mission",
    note: "Continued his father's gatherings and guidance, serving as a beacon for devotees seeking the path.",
    initials: "I",
  },
  {
    slug: "second-son",
    name: "Hazrat Sahibzada (Second Son) RH",
    role: "Teacher & Spiritual Guide",
    note: "Devoted to teaching and the transmission of irshadat to a new generation of seekers.",
    initials: "II",
  },
  {
    slug: "third-son",
    name: "Hazrat Sahibzada (Third Son) RH",
    role: "Keeper of Literature & Knowledge",
    note: "Preserved and extended the written heritage, ensuring the teachings remained accessible.",
    initials: "III",
  },
  {
    slug: "fourth-son",
    name: "Hazrat Sahibzada (Fourth Son) RH",
    role: "Servant of the Community",
    note: "Dedicated to community welfare, gatherings, and carrying forward the family's legacy of service.",
    initials: "IV",
  },
];

export function getSon(slug) {
  return sons.find((s) => s.slug === slug);
}

export const books = [
  {
    title: "Irshadat-e-Yahiya",
    subtitle: "Collected Spiritual Guidance",
    description:
      "A curated collection of teachings and counsel on remembrance, refinement, and the path to the Divine.",
    accent: "from-emerald-700 to-emerald-900",
  },
  {
    title: "Maqamat-e-Roohani",
    subtitle: "Stations of the Spirit",
    description:
      "Reflections on the inner stations of the seeker and the discipline of the heart.",
    accent: "from-emerald-600 to-emerald-800",
  },
  {
    title: "Anwar-e-Mehfil",
    subtitle: "Lights of the Gathering",
    description:
      "Discourses and addresses delivered across decades of spiritual assemblies.",
    accent: "from-emerald-800 to-ink",
  },
  {
    title: "Tazkirah-e-Wirasat",
    subtitle: "A Memoir of Legacy",
    description:
      "An account of the lineage, the four sons, and the continuing mission.",
    accent: "from-emerald-700 to-emerald-950",
  },
];

// Media gallery — pure CSS tiles so nothing depends on external images.
export const gallery = {
  Photos: [
    { title: "The Sacred Gathering", tone: "from-emerald-600 to-emerald-900" },
    { title: "Devotees in Remembrance", tone: "from-emerald-700 to-ink" },
    { title: "The Dargah at Dusk", tone: "from-emerald-800 to-emerald-950" },
    { title: "Hands Raised in Prayer", tone: "from-emerald-600 to-emerald-800" },
    { title: "Lamps of the Shrine", tone: "from-emerald-700 to-emerald-900" },
    { title: "A Quiet Courtyard", tone: "from-emerald-800 to-ink" },
  ],
  Videos: [
    { title: "Majlis Recitation", tone: "from-emerald-700 to-emerald-950" },
    { title: "Urs Procession", tone: "from-emerald-600 to-emerald-900" },
    { title: "Spiritual Discourse", tone: "from-emerald-800 to-ink" },
  ],
  Archives: [
    { title: "Handwritten Notes", tone: "from-emerald-700 to-emerald-900" },
    { title: "Early Manuscripts", tone: "from-emerald-800 to-emerald-950" },
    { title: "Letters & Counsel", tone: "from-emerald-600 to-emerald-800" },
  ],
  "Historical Records": [
    { title: "Lineage Records", tone: "from-emerald-700 to-ink" },
    { title: "Foundation of the Dargah", tone: "from-emerald-800 to-emerald-950" },
    { title: "Chronicles of the Urs", tone: "from-emerald-600 to-emerald-900" },
  ],
};
