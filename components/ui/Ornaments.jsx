// Islamic-geometry SVG ornaments used as dividers, frames, and backgrounds.

// Repeating eight-point-star tile, used as a faint background pattern.
export function GeometricPattern({ className = "", opacity = 0.06, color = "#c9a227" }) {
  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <pattern id="yp-star" width="60" height="60" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1">
            <path d="M30 6l6 12 12 6-12 6-6 12-6-12-12-6 12-6 6-12Z" />
            <circle cx="30" cy="30" r="3" />
            <path d="M0 30h60M30 0v60" strokeOpacity="0.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#yp-star)" />
    </svg>
  );
}

// Horizontal divider with a central medallion.
export function OrnamentDivider({ className = "", tone = "gold" }) {
  const stroke = tone === "ivory" ? "#f7f2e8" : "#c9a227";
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span
        className="h-px w-16 sm:w-28"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <g stroke={stroke} strokeWidth="1.2">
          <path d="M23 4l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" opacity="0.55" />
          <path d="M23 12l3.5 7.5L34 23l-7.5 3.5L23 34l-3.5-7.5L12 23l7.5-3.5L23 12Z" />
          <circle cx="23" cy="23" r="2.2" fill={stroke} stroke="none" />
        </g>
      </svg>
      <span
        className="h-px w-16 sm:w-28"
        style={{
          background: `linear-gradient(90deg, ${stroke}, transparent)`,
        }}
      />
    </div>
  );
}

// Corner flourish for premium cards.
export function CornerOrnament({ className = "", color = "#c9a227" }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 14V6a4 4 0 0 1 4-4h8"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M8 8h6M8 8v6" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

// Decorative arched frame (mihrab-style) used behind portraits.
export function ArchFrame({ className = "", children }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 300 380"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 370V150C10 70 70 10 150 10s140 60 140 140v220"
          stroke="#c9a227"
          strokeWidth="2"
          opacity="0.8"
        />
        <path
          d="M22 366V152c0-72 54-128 128-128s128 56 128 128v214"
          stroke="#c9a227"
          strokeWidth="0.8"
          opacity="0.5"
        />
      </svg>
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ borderRadius: "150px 150px 18px 18px" }}
      >
        {children}
      </div>
    </div>
  );
}
