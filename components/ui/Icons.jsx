// Lightweight inline SVG icon set (stroke-based, inherits currentColor).
// Keeps the bundle free of icon-library dependencies.

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function Icon({ name, className = "", size }) {
  const props = { ...base, className, ...(size ? { width: size, height: size } : {}) };
  switch (name) {
    case "heart":
      return (
        <svg {...props}>
          <path d="M12 20s-7-4.4-9.2-8.4C1.3 8.4 3 5 6.2 5c1.9 0 3 1 1.8 0 0 0 1.5-1.8 3.3-1.8C14.5 3.2 16 5 16 5c3.2 0 4.9 3.4 3.4 6.6C17.2 15.6 12 20 12 20Z" />
        </svg>
      );
    case "hands":
      return (
        <svg {...props}>
          <path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10.5V7a1.5 1.5 0 0 1 3 0v6c0 3.5-2.5 6-6 6s-6-2.2-6.5-5.5L4 11a1.4 1.4 0 0 1 2.6-1l.4 1" />
        </svg>
      );
    case "lamp":
      return (
        <svg {...props}>
          <path d="M9 3h6M12 3v3M7.5 9a4.5 4.5 0 0 0 9 0c0-1.7-1-3-4.5-3S7.5 7.3 7.5 9ZM12 13.5V18M9 21h6" />
        </svg>
      );
    case "moon":
      return (
        <svg {...props}>
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
          <path d="M18 4l.6 1.4L20 6l-1.4.6L18 8l-.6-1.4L16 6l1.4-.6L18 4Z" />
        </svg>
      );
    case "users":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M21 20a6 6 0 0 0-4-5.6" />
        </svg>
      );
    case "book":
      return (
        <svg {...props}>
          <path d="M4 5.5A2 2 0 0 1 6 4h6v15H6a2 2 0 0 0-2 1.5V5.5ZM20 5.5A2 2 0 0 0 18 4h-6v15h6a2 2 0 0 1 2 1.5V5.5Z" />
        </svg>
      );
    case "compass":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
        </svg>
      );
    case "star":
      return (
        <svg {...props}>
          <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3Z" />
        </svg>
      );
    case "library":
      return (
        <svg {...props}>
          <path d="M5 4v16M9 4v16M13 5l4 15M3 20h18" />
        </svg>
      );
    case "archive":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
        </svg>
      );
    case "mail":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M5 4h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...props}>
          <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...props}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "play":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "globe":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
        </svg>
      );
    default:
      return null;
  }
}

// Brand-style social glyphs.
export function Social({ name, className = "" }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", className };
  switch (name) {
    case "facebook":
      return (
        <svg {...p}>
          <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4h1.4V5.5c-.7-.1-1.5-.2-2.3-.2-2.3 0-3.8 1.4-3.8 3.9v2H8v2.8h2.3V21h3.2Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...p}>
          <path d="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Zm0 5.3a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm4.1-5.4a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.5 7.3A3.7 3.7 0 0 0 16.7 5.5C15.8 5.2 13.7 5.3 12 5.3s-3.8-.1-4.7.2A3.7 3.7 0 0 0 5.5 7.3C5.2 8.2 5.3 10.3 5.3 12s-.1 3.8.2 4.7a3.7 3.7 0 0 0 1.8 1.8c.9.3 3 .2 4.7.2s3.8.1 4.7-.2a3.7 3.7 0 0 0 1.8-1.8c.3-.9.2-3 .2-4.7s.1-3.8-.2-4.7ZM17.4 16a2 2 0 0 1-1.4 1.4c-1 .4-3.3.3-4 .3s-3 .1-4-.3A2 2 0 0 1 6.6 16c-.4-1-.3-3.3-.3-4s-.1-3 .3-4A2 2 0 0 1 8 6.6c1-.4 3.3-.3 4-.3s3-.1 4 .3A2 2 0 0 1 17.4 8c.4 1 .3 3.3.3 4s.1 3-.3 4Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...p}>
          <path d="M21.6 8.2a2.5 2.5 0 0 0-1.7-1.8C18.3 6 12 6 12 6s-6.3 0-7.9.4A2.5 2.5 0 0 0 2.4 8.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 3.8 2.5 2.5 0 0 0 1.7 1.8C5.7 18 12 18 12 18s6.3 0 7.9-.4a2.5 2.5 0 0 0 1.7-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-3.8ZM10 14.7V9.3l4.7 2.7L10 14.7Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...p}>
          <path d="M12 3.5A8.4 8.4 0 0 0 4.6 16l-1.1 4 4.1-1.1A8.4 8.4 0 1 0 12 3.5Zm0 15.2a6.8 6.8 0 0 1-3.5-1l-.2-.1-2.4.6.6-2.3-.2-.2a6.8 6.8 0 1 1 5.7 3Zm3.8-5c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1-.6.7-.7.9-.2.2-.4.1a5.5 5.5 0 0 1-1.6-1 6 6 0 0 1-1.1-1.4c-.1-.2 0-.3.1-.4l.3-.4.2-.4v-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4a.9.9 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9 4.4 4.4 0 0 0 .9 2.3 10 10 0 0 0 3.8 3.3c.5.2.9.4 1.3.5a3 3 0 0 0 1.4.1c.4-.1 1.2-.5 1.4-1s.2-.9.1-1l-.3-.1Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg {...p}>
          <path d="M18.2 5h2.5l-5.5 6.3L21.7 20h-5l-3.9-5.1L8.3 20H5.8l5.9-6.7L5 5h5.1l3.5 4.7L18.2 5Zm-.9 13.5h1.4L9 6.4H7.5l9.8 12.1Z" />
        </svg>
      );
    default:
      return null;
  }
}
