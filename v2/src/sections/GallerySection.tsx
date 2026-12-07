import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { GALLERY_ITEMS, type GalleryItem } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

// Deterministic layout data (unused at runtime, kept as reference)
// const LAYOUT = [...];

// Lightbox component with 4:5 (1080x1350) swipeable stack & autoplay video support
const Lightbox: React.FC<{ item: GalleryItem; onClose: () => void }> = ({ item, onClose }) => {
  const slides = item.slides && item.slides.length > 0
    ? item.slides
    : [{ type: item.video ? ("video" as const) : ("image" as const), src: item.video || item.img, caption: item.title }];
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prevSlide = () => setActiveIdx((i) => (i > 0 ? i - 1 : slides.length - 1));
  const nextSlide = () => setActiveIdx((i) => (i < slides.length - 1 ? i + 1 : 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && slides.length > 1) prevSlide();
      if (e.key === "ArrowRight" && slides.length > 1) nextSlide();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, slides.length]);

  const current = slides[activeIdx];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6"
      style={{ background: "rgba(11,11,18,0.94)", backdropFilter: "blur(14px)" }}
      onClick={onClose}
    >
      <div
        className="relative rounded-2xl overflow-hidden bg-[#0B0B12] border border-white/10 shadow-2xl flex flex-col"
        style={{ maxWidth: 680, maxHeight: "92vh", width: "100%" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button with 44px min touch target */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#F57C14] hover:text-[#0B0B12] active:scale-90 transition-all cursor-pointer"
          aria-label="Close lightbox"
        >
          <span className="text-xl font-bold leading-none">✕</span>
        </button>

        <div
          className="relative flex-1 overflow-hidden flex flex-col items-center justify-center p-3 sm:p-5 bg-black/40 select-none"
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || slides.length <= 1) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 40) prevSlide();
            else if (diff < -40) nextSlide();
            touchStartX.current = null;
          }}
        >
          <div className="relative w-full max-w-[380px] aspect-[4/5] max-h-[62vh] rounded-xl overflow-hidden bg-black/60 shadow-2xl flex items-center justify-center">
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            ) : (
              <img
                key={current.src}
                src={current.src}
                alt={current.caption || item.title}
                className="w-full h-full object-contain"
              />
            )}

            {slides.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#F57C14] hover:text-[#0B0B12] transition-all cursor-pointer"
                >
                  ‹
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#F57C14] hover:text-[#0B0B12] transition-all cursor-pointer"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Caption & Stack Dots */}
          {slides.length > 1 && (
            <div className="mt-3 flex flex-col items-center gap-2">
              {current.caption && (
                <p className="text-white/75 text-xs font-medium text-center">{current.caption}</p>
              )}
              <div className="flex items-center gap-1.5">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIdx ? "w-6 bg-[#F57C14]" : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-[#0B0B12] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5">
          <div className="max-w-lg">
            <h4 className="text-white font-bold text-base sm:text-lg">{item.title}</h4>
            <p className="text-[#F57C14] text-xs font-semibold tracking-wide uppercase mt-0.5">{item.category}</p>
            {item.description && (
              <p className="text-white/70 text-xs sm:text-sm leading-relaxed mt-2">{item.description}</p>
            )}
          </div>
          {item.link && (
            <a
              href={item.link}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
              className="px-4 py-2.5 rounded-full text-xs font-bold bg-[#F57C14] text-[#0B0B12] hover:brightness-110 active:scale-95 transition-all inline-flex items-center justify-center gap-1 shrink-0 self-start sm:self-center"
            >
              <span>{item.link.startsWith("http") ? "Visit Live Site" : "View Case"}</span>
              <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const GallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = document.querySelectorAll(".gallery-card");

      // Each card flies in from its "from" direction
      cards.forEach((card, i) => {
        const fromX = i % 2 === 0 ? -80 : 80;
        const fromY = 60 + (i % 3) * 20;

        gsap.fromTo(
          card,
          {
            x: fromX,
            y: fromY,
            opacity: 0,
            scale: 0.88,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
            delay: (i % 4) * 0.05,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden"
      style={{ background: "#0B0B12" }}
      aria-labelledby="gallery-title"
    >
      {/* Giant Ghost text background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <span
          className="font-extrabold text-[#EDEAE4] whitespace-nowrap block"
          style={{ fontSize: "clamp(3.5rem, 16vw, 14rem)", opacity: 0.04, letterSpacing: "-0.04em" }}
        >
          Visual Archive
        </span>
      </div>

      {/* Floating 3D-style glossy folder/blob elements */}
      <div
        aria-hidden="true"
        className="absolute top-16 right-[6%] pointer-events-none z-10 hidden sm:block opacity-70 animate-bounce"
        style={{ animationDuration: "6s" }}
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#3B82F6] to-[#60A5FA] p-0.5 shadow-xl rotate-12 flex items-center justify-center">
          <span className="text-2xl">📁</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-24 left-[5%] pointer-events-none z-10 hidden sm:block opacity-65 animate-bounce"
        style={{ animationDuration: "8s" }}
      >
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#EC4899] to-[#F472B6] p-0.5 shadow-xl -rotate-12 flex items-center justify-center">
          <span className="text-xl">✨</span>
        </div>
      </div>

      <div className="relative" style={{ zIndex: 1, maxWidth: 1100, margin: "0 auto" }}>
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs tracking-[0.25em] uppercase text-[#EDEAE4]/40 font-bold block mb-3">
            03 / Work Gallery
          </span>
          <h2
            id="gallery-title"
            className="font-extrabold text-[#EDEAE4] px-2"
            style={{ fontSize: "clamp(1.85rem, 5vw, 3.5rem)", letterSpacing: "-0.04em", lineHeight: 1.05 }}
          >
            Visual Archive
          </h2>
          <p className="text-[#EDEAE4]/50 text-xs sm:text-sm mt-2 max-w-sm mx-auto">
            A curated collection of poster art, editorial covers &amp; visual experiments
          </p>
        </div>

        {/* Balanced grid for 2 items, masonry columns when more are added */}
        <div
          className={
            GALLERY_ITEMS.length <= 2
              ? "grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-2xl mx-auto"
              : "columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4"
          }
        >
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={item.id}
              className="gallery-card break-inside-avoid rounded-xl overflow-hidden relative group cursor-pointer border border-white/5 bg-[#14141E]"
              style={{
                boxShadow: "0 12px 36px rgba(0,0,0,0.4)",
              }}
              onClick={() => setLightboxItem(item)}
              data-cursor="View"
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setLightboxItem(item); }}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{
                  aspectRatio:
                    GALLERY_ITEMS.length <= 2
                      ? "4/5"
                      : i % 3 === 0
                      ? "3/4"
                      : i % 3 === 1
                      ? "1/1"
                      : "4/5",
                }}
              />

              {/* Title overlay - visible on mobile tap/scrim & on desktop hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                <p className="text-white font-bold text-xs sm:text-sm line-clamp-1">{item.title}</p>
                <p className="text-white/60 text-[10px] sm:text-xs">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </section>
  );
};
