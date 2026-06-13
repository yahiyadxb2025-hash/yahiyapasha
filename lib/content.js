// Central content source for Yahiyapasha.com
// English is the full source of truth. Roman Urdu (ur) is a partial override
// that falls back to English for anything not yet translated.

export const NAME = "Hazrat Syed Mohammed Yahiya Pasha";
export const HONORIFIC = "RH";

const en = {
  meta: {
    brand: "Yahiyapasha.com",
    subtitle: "Official Digital Repository of Hazrat Yahiya Pasha RH",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Biography", href: "/biography" },
    { label: "Teaching", href: "/teachings" },
    { label: "Legacy", href: "/legacy" },
    { label: "Media", href: "/media" },
    { label: "75th Urs Shareef", href: "/75th-urs-shareef" },
    { label: "Contact Us", href: "/contact" },
  ],

  hero: {
    eyebrow: "Official Digital Repository",
    title: "Hazrat Syed Mohammed\nYahiya Pasha RH",
    statement:
      "A sacred digital archive preserving the life, teachings, legacy, and spiritual guidance of Hazrat Yahiya Pasha RH — for generations to come.",
    ctas: [
      { label: "Biography", href: "/biography", variant: "gold" },
      { label: "Teachings", href: "/teachings", variant: "ghost" },
      { label: "Legacy", href: "/legacy", variant: "ghost" },
    ],
    scroll: "Scroll to explore",
  },

  spotlight: {
    eyebrow: "Occasion of Remembrance",
    badge: "Featured",
    title: "75th Urs Mubarak",
    summary:
      "The 75th annual Urs of Hazrat Syed Mohammed Yahiya Pasha RH gathers devotees in remembrance, prayer, and gratitude. Join the gatherings, recitations, and majālis held in his honour as we renew our connection to his timeless guidance.",
    points: [
      "Special majālis & spiritual gatherings",
      "Recitation, naʿt and qaseeda programs",
      "Community langar and ziyarat arrangements",
    ],
    cta: { label: "View Urs Details", href: "/75th-urs-shareef" },
    poster: "75th\nUrs Mubarak",
  },

  intro: {
    eyebrow: "Introduction",
    title: "Who Was Hazrat Yahiya Pasha RH?",
    body: [
      "Hazrat Syed Mohammed Yahiya Pasha RH was a luminary of spiritual guidance whose life embodied devotion, humility, and an unwavering service to the path of truth. His presence drew seekers from every walk of life toward remembrance and inner refinement.",
      "Through decades of teaching, gatherings, and personal example, he nurtured a living tradition of faith — one rooted in love of the Divine, reverence for the Ahl al-Bayt, and compassion for all creation.",
    ],
    quote:
      "The heart that remembers is never truly alone; in remembrance it finds its home.",
    cta: { label: "Read Full Biography", href: "/biography" },
    portrait: "Portrait",
  },

  teachings: {
    eyebrow: "Irshadat & Teachings",
    title: "Guidance for the Seeking Heart",
    intro:
      "Selected teachings and spiritual guidance drawn from a lifetime of remembrance, service, and love.",
    cta: { label: "Explore Teachings", href: "/teachings" },
    items: [
      {
        icon: "heart",
        title: "Remembrance of the Divine",
        excerpt:
          "On keeping the heart polished through constant dhikr and turning to the One in every moment.",
      },
      {
        icon: "hands",
        title: "Service & Humility",
        excerpt:
          "True elevation is found in lowering oneself for the sake of others and serving without expectation.",
      },
      {
        icon: "lamp",
        title: "Knowledge & Light",
        excerpt:
          "Seek knowledge that illuminates action, for light unacted upon is a lamp left unlit.",
      },
      {
        icon: "moon",
        title: "Patience & Trust",
        excerpt:
          "In trial there is refinement; in patience, nearness. Trust the wisdom woven into every decree.",
      },
    ],
  },

  legacy: {
    eyebrow: "The Continuing Legacy",
    title: "A Mission That Endures",
    intro:
      "His work did not end with his passing — it continues through teachings preserved, gatherings held, literature shared, and followers who carry the light forward.",
    timeline: [
      {
        year: "Teachings",
        title: "Preserved & Transmitted",
        text: "Irshadat and spiritual counsel recorded and shared so that future generations may learn directly from his words.",
      },
      {
        year: "Gatherings",
        title: "Living Remembrance",
        text: "Majālis, dars, and spiritual assemblies continue to gather devotees in his name throughout the year.",
      },
      {
        year: "Literature",
        title: "Written Heritage",
        text: "Books, treatises, and publications keep his thought accessible to scholars and seekers alike.",
      },
      {
        year: "Followers",
        title: "An Enduring Family",
        text: "A community of devotees and the noble lineage of his sons continue to nurture and extend his mission.",
      },
    ],
    cta: { label: "Discover the Legacy", href: "/legacy" },
  },

  sonsSection: {
    eyebrow: "The Noble Lineage",
    title: "The Four Sons",
    intro:
      "Carrying forward the spiritual mission of their father, each devoted to remembrance, guidance, and service.",
  },

  mission: {
    eyebrow: "Mission Today",
    title: "The Work That Continues",
    intro:
      "From gatherings to publications, the living mission touches every corner of the community.",
    items: [
      {
        icon: "users",
        title: "Spiritual Gatherings",
        text: "Regular majālis and assemblies of remembrance and devotion.",
      },
      {
        icon: "book",
        title: "Teachings & Dars",
        text: "Lessons and spiritual instruction rooted in his irshadat.",
      },
      {
        icon: "compass",
        title: "Community Guidance",
        text: "Counsel and support for seekers on the spiritual path.",
      },
      {
        icon: "star",
        title: "Urs & Events",
        text: "Annual commemorations and sacred occasions held in his honour.",
      },
      {
        icon: "library",
        title: "Publications",
        text: "Ongoing release of books, treatises, and spiritual writings.",
      },
      {
        icon: "archive",
        title: "Media Preservation",
        text: "Safeguarding photographs, recordings, and historical records.",
      },
    ],
  },

  works: {
    eyebrow: "Works & Teachings",
    title: "The Written Heritage",
    intro:
      "Featured books, publications, and spiritual writings that preserve a lifetime of guidance.",
    cta: { label: "Explore the Library", href: "/books" },
  },

  media: {
    eyebrow: "Media & Heritage Archive",
    title: "Moments Preserved in Time",
    intro:
      "A growing archive of photographs, recordings, and historical records honouring a sacred legacy.",
    tabs: ["Photos", "Videos", "Archives", "Historical Records"],
    cta: { label: "View Media Archive", href: "/media" },
  },

  visit: {
    eyebrow: "Visit & Connect",
    title: "Reach the Repository",
    intro:
      "For visits, queries, and devotional matters, we welcome you to connect with us.",
    location: {
      label: "Location",
      value: "Dargah & Repository Office\n(Address available on request)",
    },
    email: { label: "Email", value: "info@yahiyapasha.com" },
    phone: { label: "Phone / WhatsApp", value: "+91 00000 00000" },
    hours: { label: "Visiting Hours", value: "Open daily for ziyarat" },
    whatsappCta: "Message on WhatsApp",
    emailCta: "Send an Email",
  },

  footer: {
    about:
      "An official digital repository devoted to preserving the life, teachings, and enduring legacy of Hazrat Syed Mohammed Yahiya Pasha RH.",
    columns: [
      {
        title: "Explore",
        links: [
          { label: "Home", href: "/" },
          { label: "Biography", href: "/biography" },
          { label: "Legacy", href: "/legacy" },
          { label: "The Four Sons", href: "/legacy#sons" },
        ],
      },
      {
        title: "Teachings",
        links: [
          { label: "Irshadat & Teachings", href: "/teachings" },
          { label: "Books & Publications", href: "/books" },
          { label: "Urs Announcements", href: "/75th-urs-shareef" },
        ],
      },
      {
        title: "Archive",
        links: [
          { label: "Media & Heritage", href: "/media" },
          { label: "Visit & Connect", href: "/contact" },
        ],
      },
    ],
    rights: "All rights reserved.",
    madeWith: "Preserved with devotion.",
  },

  lang: {
    label: "Language",
    options: [
      { code: "en", label: "English" },
      { code: "ur", label: "Roman Urdu" },
    ],
  },

  common: {
    readMore: "Read More",
    viewProfile: "View Profile",
    backHome: "Back to Home",
    explore: "Explore",
    comingSoon: "Content is being prepared and will be added soon, inshaAllah.",
  },
};

// Roman Urdu overrides — only the most visible strings are translated for now.
const ur = {
  meta: {
    subtitle: "Hazrat Yahiya Pasha RH ka Sarkari Digital Zakhira",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Halaat-e-Zindagi", href: "/biography" },
    { label: "Taleem", href: "/teachings" },
    { label: "Wirasat", href: "/legacy" },
    { label: "Media", href: "/media" },
    { label: "75-wan Urs Shareef", href: "/75th-urs-shareef" },
    { label: "Rabta", href: "/contact" },
  ],
  hero: {
    eyebrow: "Sarkari Digital Zakhira",
    statement:
      "Ek muqaddas digital zakhira jo Hazrat Yahiya Pasha RH ki zindagi, taleemat, wirasat aur roohani rehnumai ko aane wali naslon ke liye mehfooz rakhta hai.",
    ctas: [
      { label: "Halaat-e-Zindagi", href: "/biography", variant: "gold" },
      { label: "Taleemat", href: "/teachings", variant: "ghost" },
      { label: "Wirasat", href: "/legacy", variant: "ghost" },
    ],
    scroll: "Dekhne ke liye scroll karein",
  },
  spotlight: {
    eyebrow: "Yaadgaar Mauqa",
    badge: "Khaas",
    title: "75-wan Urs Mubarak",
    cta: { label: "Urs ki Tafseelat", href: "/75th-urs-shareef" },
  },
  intro: {
    eyebrow: "Taaruf",
    title: "Hazrat Yahiya Pasha RH Kaun The?",
    cta: { label: "Mukammal Halaat Padhein", href: "/biography" },
  },
  teachings: {
    eyebrow: "Irshadat-o-Taleemat",
    title: "Talib-e-Haq Dilon ke liye Rehnumai",
    cta: { label: "Taleemat Dekhein", href: "/teachings" },
  },
  legacy: {
    eyebrow: "Jaari Wirasat",
    title: "Ek Mission Jo Qaayam Hai",
    cta: { label: "Wirasat Janein", href: "/legacy" },
  },
  sonsSection: {
    eyebrow: "Sharif Silsila",
    title: "Chaar Sahibzaade",
  },
  mission: {
    eyebrow: "Aaj ka Mission",
    title: "Wo Kaam Jo Jaari Hai",
  },
  works: {
    eyebrow: "Kitaben-o-Taleemat",
    title: "Tehreeri Wirasat",
    cta: { label: "Kutub-Khana Dekhein", href: "/books" },
  },
  media: {
    eyebrow: "Media-o-Wirasat Zakhira",
    title: "Lamhaat, Waqt mein Mehfooz",
    cta: { label: "Media Zakhira Dekhein", href: "/media" },
  },
  visit: {
    eyebrow: "Tashreef Laayein-o-Rabta",
    title: "Zakhira tak Rasai",
    whatsappCta: "WhatsApp par Paigham",
    emailCta: "Email Bhejein",
  },
  lang: {
    label: "Zaban",
  },
  common: {
    readMore: "Mazeed Padhein",
    viewProfile: "Profile Dekhein",
    backHome: "Wapas Home",
  },
};

// Deep-merge ur over en so missing translations fall back to English.
function isObject(v) {
  return v && typeof v === "object" && !Array.isArray(v);
}
function deepMerge(base, override) {
  if (!override) return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const key of Object.keys(override)) {
    if (isObject(base?.[key]) && isObject(override[key])) {
      out[key] = deepMerge(base[key], override[key]);
    } else {
      out[key] = override[key];
    }
  }
  return out;
}

const dictionaries = {
  en,
  ur: deepMerge(en, ur),
};

export function getContent(lang = "en") {
  return dictionaries[lang] || dictionaries.en;
}
