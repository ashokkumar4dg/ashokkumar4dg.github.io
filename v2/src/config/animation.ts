// ============================================================
// Animation / Motion Configuration
// Centralised — change speeds & easings here
// ============================================================

export const ANIMATION = {
  // Durations (seconds)
  duration: {
    preloader: 2.4,
    entrance: 1.0,
    hover: 0.35,
    scrub: 1,
  },

  // GSAP easing strings
  ease: {
    entrance: "power3.out",
    expo: "expo.out",
    hover: "power2.out",
    back: "back.out(1.4)",
  },

  // Stagger
  stagger: {
    letters: 0.035,
    cards: 0.08,
    words: 0.04,
  },
} as const;

// ============================================================
// Theme / Design Tokens (override Tailwind here)
// ============================================================
export const THEME = {
  colors: {
    offWhite: "#EDEAE4",
    nearBlack: "#0B0B12",
    orange: "#F57C14",
    blue: "#3B82F6",
    green: "#10B981",
    pink: "#EC4899",
  },
  // Section background sequence (interpolated by scroll)
  sections: ["#EDEAE4", "#0B0B12", "#F57C14", "#EDEAE4"],
} as const;

