# Ashok Kumar — Premium Portfolio v2

A scroll-driven, award-level personal portfolio built with **Vite + React + TypeScript + Tailwind CSS + GSAP + Lenis + Matter.js**.

---

## 🚀 Getting Started

```bash
cd v2
npm install
npm run dev       # Development server → http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview the production build
```

---

## 📁 Folder Structure

```
v2/
├── src/
│   ├── data/
│   │   └── content.ts        ← ALL EDITABLE CONTENT HERE
│   ├── config/
│   │   └── animation.ts      ← Animation speeds, easings, theme tokens
│   ├── hooks/
│   │   ├── useLenis.ts       ← Lenis smooth scroll + GSAP integration
│   │   ├── useCustomCursor.ts← Custom dot/bubble cursor
│   │   └── useMagnetic.ts    ← Magnetic hover hook
│   ├── components/
│   │   ├── Preloader.tsx     ← 0-100 counter + curtain reveal
│   │   ├── Navbar.tsx        ← Floating pill navbar, magnetic CTA
│   │   └── Footer.tsx        ← 3-column footer with ghost name
│   ├── sections/
│   │   ├── HeroSection.tsx   ← Ghost name, portrait, parallax, CTAs
│   │   ├── AboutSection.tsx  ← Word-by-word scroll opacity reveal
│   │   ├── ServicesSection.tsx ← Fan card layout with ring icons
│   │   ├── GallerySection.tsx  ← Masonry gallery with lightbox
│   │   ├── ToolkitSection.tsx  ← Matter.js physics tiles
│   │   ├── ProjectsSection.tsx ← 2x2 clip-path reveal grid
│   │   └── CTASection.tsx    ← Orange circle wipe + staggered words
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
└── index.html
```

---

## Swapping Content

Open **`src/data/content.ts`** — everything is centralised:

| Variable | What it controls |
|---|---|
| `SITE` | Name, tagline, email, WhatsApp, location |
| `NAV_LINKS` | Navbar links |
| `SOCIAL_LINKS` | Footer social links |
| `ABOUT_PARAGRAPH` | Word-reveal paragraph in About |
| `SERVICES[]` | 4 service cards (title, oneliner, tags, icon colour, shape) |
| `GALLERY_ITEMS[]` | Masonry gallery (title, category, image path, link) |
| `TOOLS[]` | Physics-drop tool tiles (name, emoji, colour) |
| `PROJECTS[]` | 2x2 case study grid (title, subtitle, image, accent colour) |
| `QUICK_LINKS` | Footer quick links |

### Replacing Images

All images are referenced as `/assets/...` paths, served from the parent `/assets/` folder in dev.
For production: copy the `assets/` folder into `v2/public/assets/`.

---

## Tweaking Colours and Fonts

Edit **`src/config/animation.ts`** > `THEME.colors` for the palette.

Change the font in `index.html` (Google Fonts link) and in `src/index.css`:
```css
--font-sans: 'Plus Jakarta Sans', sans-serif;
```

---

## Tweaking Animation Speeds

Edit **`src/config/animation.ts`** > `ANIMATION`:

- `duration.entrance` — entrance animation length (default 1.0s)
- `duration.hover` — hover transition length (default 0.35s)
- `ease.entrance` — GSAP easing (default "power3.out")
- `stagger.letters` — letter stagger delay (default 0.035s)
- `stagger.cards` — service card stagger (default 0.08s)

---

## Accessibility

- Semantic HTML with aria labels
- `prefers-reduced-motion` respected — animations skip/fallback to simple fades
- Focus-visible states on all interactive elements
- Alt text on all images
- Keyboard navigable (Tab, Enter, Space, Escape for lightbox)
- Body text contrast meets WCAG AA

---

## Performance

- WebP images (already available in /assets/)
- Physics canvas only initialises when section enters viewport
- GSAP ScrollTrigger uses only transforms and opacity (GPU composited)
- Lenis + GSAP ticker integration for true 60fps
- `will-change` applied sparingly
