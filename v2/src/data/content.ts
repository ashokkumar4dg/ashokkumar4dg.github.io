// ============================================================
// CONTENT FILE — Edit all site content here
// ============================================================

export const SITE = {
  name: "Ashok Kumar",
  nameShort: "Ashok",
  handle: "@ashokkumar4dg",
  tagline: "Creative Mindset. Digital Skillset. Marketing Vision.",
  heroTagline: "Graphic Designer & Web Designer",
  heroSubline:
    "I help D2C brands, startups, and growing businesses build thoughtful visual systems and digital experiences that leave a lasting mark.",
  location: "Rajasthan, India",
  availability: "Open to select opportunities",
  email: "ashokkumar4dg@gmail.com",
  whatsapp: "https://wa.me/918696289847",
  phone: "+91 8696289847",
};

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "About Me", href: "#about" },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/ashokkumar4dg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ashokkumar4dg/" },
  { label: "Behance", href: "https://www.behance.net/ashokkumar4dg" },
  { label: "X / Twitter", href: "https://x.com/ashokkumar4dg" },
];

// ──────────────────────────────────────────────
// ABOUT / INTRO
// ──────────────────────────────────────────────
export const ABOUT_PARAGRAPH =
  "I believe good design makes things easier to understand, easier to use, and harder to forget. I work with D2C brands and growing businesses to bring clarity and consistency to their visual presence — from logos and Shopify storefronts to social campaigns and print pieces that make people stop scrolling.";

// ──────────────────────────────────────────────
// SERVICES
// ──────────────────────────────────────────────
export interface Service {
  title: string;
  oneliner: string;
  tags: string;
  iconColor: string; // gradient stop for the ring icon
  shape: "pentagon" | "diamond" | "circle" | "hexagon";
}

export const SERVICES: Service[] = [
  {
    title: "Brand Identity",
    oneliner: "Logos, visual systems & packaging that give your brand a clear, consistent voice.",
    tags: "Identity / Guidelines / Packaging",
    iconColor: "#3B82F6", // blue
    shape: "pentagon",
  },
  {
    title: "Digital Experiences",
    oneliner: "Thoughtful websites and Shopify storefronts that make browsing and buying feel natural.",
    tags: "Web Design / Shopify / UI–UX",
    iconColor: "#10B981", // green
    shape: "diamond",
  },
  {
    title: "Visual Communication",
    oneliner: "Social campaigns, book covers and print pieces that turn your message into something memorable.",
    tags: "Social Media / Editorial / Print",
    iconColor: "#EC4899", // pink
    shape: "circle",
  },
  {
    title: "Creative Strategy",
    oneliner: "AI-assisted creative workflows and brand direction that keep you ahead of the curve.",
    tags: "Strategy / AI Workflows / Direction",
    iconColor: "#F57C14", // orange
    shape: "hexagon",
  },
];

// ──────────────────────────────────────────────
// GALLERY WORKS (Visual Archive)
// ──────────────────────────────────────────────
export interface GallerySlide {
  type: "image" | "video";
  src: string;
  caption?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  img: string;
  link: string;
  video?: string;
  description?: string;
  slides?: GallerySlide[];
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Shubh Vivah — Royal Digital Patrika",
    category: "Wedding Web & Motion",
    img: "/assets/wedding/thumbnail.webp",
    video: "/assets/wedding/slide-03.mp4",
    link: "https://pataliyainvitation11dec.vercel.app/",
    description:
      "Designed in a Hindi-Rajasthani Royal aesthetic with warm gold-crimson tones, traditional Devanagari typography, and smooth scroll-triggered floral motion so guests feel the warmth of a physical royal patrika on mobile.",
    slides: [
      { type: "image", src: "/assets/wedding/thumbnail.webp", caption: "Royal Patrika Cover" },
      { type: "image", src: "/assets/wedding/slide-01.webp", caption: "Mobile Screen 01 — Welcome & Ganesh Vandana" },
      { type: "image", src: "/assets/wedding/slide-02.webp", caption: "Mobile Screen 02 — Events & Shubh Muhurat" },
      { type: "video", src: "/assets/wedding/slide-03.mp4", caption: "Full Interactive Mobile Walkthrough" },
    ],
  },
  {
    id: "g2",
    title: "Man Series — Shopify Flagship",
    category: "Web & Shopify",
    img: "/assets/manseries-mockup-laptop.webp",
    link: "work/man-series.html",
    description:
      "High-converting D2C men's skincare storefront built on Shopify with clean product hierarchy, trust badges, and thumb-friendly mobile checkout.",
    slides: [
      { type: "image", src: "/assets/manseries-mockup-laptop.webp", caption: "Desktop Storefront — Hero & Collection" },
      { type: "image", src: "/assets/manseries-mockup-mobile.webp", caption: "Mobile-First Shopping Experience" },
    ],
  },
];

// ──────────────────────────────────────────────
// TOOLS / CREATIVE TOOLKIT (Official Software SVG Logos)
// ──────────────────────────────────────────────
export interface Tool {
  name: string;
  color: string;
  logoSvg: string;
}

export const TOOLS: Tool[] = [
  {
    name: "Figma",
    color: "#F24E1E",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 57'><path fill='%231abcfe' d='M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z'/><path fill='%230acf83' d='M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z'/><path fill='%23ff7262' d='M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z'/><path fill='%23f24e1e' d='M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z'/><path fill='%23a259ff' d='M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z'/></svg>`,
  },
  {
    name: "Photoshop",
    color: "#31A8FF",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%23001E36'/><text x='50%25' y='58%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='22' fill='%2331A8FF'>Ps</text></svg>`,
  },
  {
    name: "Illustrator",
    color: "#FF9A00",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%23330000'/><text x='50%25' y='58%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='22' fill='%23FF9A00'>Ai</text></svg>`,
  },
  {
    name: "Canva",
    color: "#00C4CC",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><circle cx='24' cy='24' r='22' fill='%2300C4CC'/><text x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-weight='bold' font-style='italic' font-size='24' fill='%23FFFFFF'>C</text></svg>`,
  },
  {
    name: "Shopify",
    color: "#95BF47",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%2395BF47'/><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF'>S</text></svg>`,
  },
  {
    name: "WordPress",
    color: "#21759B",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><circle cx='24' cy='24' r='22' fill='%2321759B'/><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-weight='bold' font-size='24' fill='%23FFFFFF'>W</text></svg>`,
  },
  {
    name: "CapCut",
    color: "#0B0B12",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%230B0B12' stroke='%23FFFFFF' stroke-width='1.5'/><path fill='%23FFFFFF' d='M14 17l8 7-8 7V17zm20 0l-8 7 8 7V17z'/></svg>`,
  },
  {
    name: "ChatGPT",
    color: "#10A37F",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%2310A37F'/><circle cx='24' cy='24' r='12' fill='none' stroke='%23FFFFFF' stroke-width='3'/><circle cx='24' cy='24' r='5' fill='%23FFFFFF'/></svg>`,
  },
  {
    name: "Midjourney",
    color: "#5E5CE6",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%232B2D42'/><path fill='%23FFFFFF' d='M24 10c-3 8-7 14-12 18 6-2 11-2 15 2 2-7 4-13 8-18-4 4-8 9-11 15v-17z'/></svg>`,
  },
  {
    name: "Affinity",
    color: "#1B72BE",
    logoSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='10' fill='%231B72BE'/><polygon points='24,10 38,36 10,36' fill='none' stroke='%23FFFFFF' stroke-width='4'/><polygon points='24,17 33,34 15,34' fill='%23FFFFFF'/></svg>`,
  },
];

// ──────────────────────────────────────────────
// CASE STUDY / PROJECTS GRID
// ──────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  img: string;
  link: string;
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: "p0",
    title: "Shubh Vivah — Digital Invite",
    subtitle: "Interactive Wedding Website · Motion & UI",
    category: "Web & Motion",
    img: "/assets/wedding/thumbnail.webp",
    link: "https://pataliyainvitation11dec.vercel.app/",
    accentColor: "#F57C14",
  },
  {
    id: "p1",
    title: "Man Series",
    subtitle: "Shopify Storefront · UI/UX Design",
    category: "Web & Shopify",
    img: "/assets/manseries-mockup-laptop.webp",
    link: "work/man-series.html",
    accentColor: "#22C55E",
  },
];

// ──────────────────────────────────────────────
// QUICK LINKS (footer)
// ──────────────────────────────────────────────
export const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

