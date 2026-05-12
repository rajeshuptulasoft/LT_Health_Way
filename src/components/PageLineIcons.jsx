import React from "react";

/** Stroke / line icons in the style of common Flaticon outline packs (hand-authored SVG paths). */

export function LineIconCheck({ size = 14, stroke = "#fff", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 6L9 17l-5-5" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconStarFill({ size = 16, fill = "#f5a623", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path fill={fill} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function LineIconHospital({ size = 28, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 6v4M14 8h-4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <rect x="4" y="10" width="16" height="12" rx="2" stroke={stroke} strokeWidth="2" />
      <path d="M9 22v-4h6v4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconHeart({ size = 28, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LineIconStethoscope({ size = 28, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4.8 2.3A.5.5 0 1 1 5 3v1" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M6 3a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M10 2v2M14 2v2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M19.5 12.5a3.5 3.5 0 1 1-5 5L14 16" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconTrophy({ size = 22, stroke = "#fff", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M4 22h16" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconMoon({ size = 32, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconUsers({ size = 32, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" stroke={stroke} strokeWidth="2" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconMedal({ size = 32, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="9" r="6" stroke={stroke} strokeWidth="2" />
      <path d="M8.5 14.5L6 22l6-3 6 3-2.5-7.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconClipboard({ size = 36, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="2" width="8" height="4" rx="1" stroke={stroke} strokeWidth="2" />
      <path d="M9 12h6M9 16h6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconHandshake({ size = 36, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 17l2 2a1.74 1.74 0 1 0 3-3l-3-3" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M14 14l2.41 2.41a1.74 1.74 0 1 0 3-3L16 10" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M3 11l3 3M6 8l3-3 3 3M9 11l3-3 3 3M12 8v13" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconBabyBottle({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 2h6v3H9V2z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 5h4v2a4 4 0 0 1-4 4V5z" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M10 11c0 3 2 5 5 5h-6a4 4 0 0 1-4-4V9h5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconPen({ size = 14, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 20h9" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconCalendar({ size = 14, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" stroke={stroke} strokeWidth="2" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconClockLine({ size = 14, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="2" />
      <path d="M12 7v5l3 3" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconChevronDown({ size = 16, stroke = "currentColor", className, style }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} aria-hidden>
      <path d="M6 9l6 6 6-6" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconPlus({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconX({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 6L6 18M6 6l12 12" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconArrowRight({ size = 16, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12h14M12 5l7 7-7 7" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconArrowLeft({ size = 16, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M19 12H5M12 19l-7-7 7-7" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconPhone({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.91.3 1.81.56 2.7a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.26 1.79.44 2.7.56A2 2 0 0 1 22 16.92z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LineIconSearch({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="8" stroke={stroke} strokeWidth="2" />
      <path d="M21 21l-4.35-4.35" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconShield({ size = 16, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconMail({ size = 16, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 6l-10 7L2 6" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconMapPin({ size = 16, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="3" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function LineIconLock({ size = 14, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="11" width="18" height="11" rx="2" stroke={stroke} strokeWidth="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconFlask({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 3h6v5l4 9a4 4 0 0 1-3.58 5H8.58a4 4 0 0 1-3.58-5l4-9V3z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 14h6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconTrendUp({ size = 18, stroke = "currentColor", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M23 6l-9 9-5-5-8 8" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 6h6v6" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconQuote({ size = 48, stroke = "rgba(5,189,236,0.15)", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 10h6v8H5v-6c0-2 1.5-4 4-4v2c-.8 0-1.3.4-1.5 1H7v5zm10 0h6v8h-8v-6c0-2 1.5-4 4-4v2c-.8 0-1.3.4-1.5 1H17v5z" fill={stroke} />
    </svg>
  );
}
