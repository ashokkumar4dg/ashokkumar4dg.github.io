import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SITE } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

// Split text into chars with overflow-hidden wrappers
function splitChars(text: string) {
  return text.split("").map((char, i) => (
    <span key={i} className="overflow-clip inline-block">
      <span className="inline-block char-letter" style={{ display: char === " " ? "inline" : "inline-block" }}>
        {char === " " ? "\u00A0" : char}
      </span>
    </span>
  ));
}

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const greetRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const chars = document.querySelectorAll(".char-letter");

      if (!prefersReduced) {
        // Entrance TL
        const tl = gsap.timeline({ delay: 0.1 });

        // Ghost name reveal
        tl.fromTo(
          chars,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            stagger: 0.025,
          }
        )
          .fromTo(
            portraitRef.current,
            { scale: 1.12, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
            "-=0.7"
          )
          .fromTo(
            greetRef.current,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.6"
          )
          .fromTo(
            taglineRef.current,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.5"
          )
          .fromTo(
            scrollIndicatorRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.6, ease: "power2.out" },
            "-=0.2"
          );

        // Mouse parallax using gsap.quickTo for zero-allocation 60fps updates
        const section = sectionRef.current;
        if (!section) return;
        const ghostX = gsap.quickTo(ghostRef.current, "x", { duration: 1.2, ease: "power1.out" });
        const ghostY = gsap.quickTo(ghostRef.current, "y", { duration: 1.2, ease: "power1.out" });
        const portraitX = gsap.quickTo(portraitRef.current, "x", { duration: 1.0, ease: "power1.out" });
        const portraitY = gsap.quickTo(portraitRef.current, "y", { duration: 1.0, ease: "power1.out" });
        const decorX = gsap.quickTo(decorRef.current, "x", { duration: 1.4, ease: "power1.out" });
        const decorY = gsap.quickTo(decorRef.current, "y", { duration: 1.4, ease: "power1.out" });

        const onMove = (e: MouseEvent) => {
          const { clientX, clientY } = e;
          const { innerWidth: W, innerHeight: H } = window;
          const nx = (clientX / W - 0.5) * 2;
          const ny = (clientY / H - 0.5) * 2;

          ghostX(nx * 25);
          ghostY(ny * 15);
          portraitX(nx * 12);
          portraitY(ny * 8);
          decorX(nx * 35);
          decorY(ny * 20);
        };
        section.addEventListener("mousemove", onMove, { passive: true });

        // Scroll: portrait drifts up
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(portraitRef.current, { y: p * -80 });
            gsap.set(ghostRef.current, { y: p * -40 });
          },
        });

        return () => section.removeEventListener("mousemove", onMove);
      } else {
        // Fallback fades
        gsap.from([greetRef.current, taglineRef.current, portraitRef.current], {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative min-h-[100dvh] overflow-hidden flex flex-col items-center justify-between pt-28 sm:pt-36 pb-8 sm:pb-12 px-4 sm:px-6"
      style={{ background: "#EDEAE4" }}
    >
      {/* Giant ghost name — back layer */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-[35%] -translate-y-1/2 flex justify-center pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <span
          className="font-extrabold text-[#0B0B12] ghost-text whitespace-nowrap"
          style={{ fontSize: "clamp(4rem, 20vw, 19rem)", letterSpacing: "-0.04em", opacity: 0.08 }}
        >
          {splitChars(SITE.name)}
        </span>
      </div>

      {/* Decorative floating blobs */}
      <div
        ref={decorRef}
        aria-hidden="true"
        className="absolute top-[20%] right-[6%] pointer-events-none select-none z-0 hidden sm:block"
      >
        <div
          className="w-16 h-16 rounded-full opacity-65"
          style={{
            background: "conic-gradient(from 180deg, #F57C14, #EC4899, #3B82F6, #10B981, #F57C14)",
            filter: "blur(2px)",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-[28%] left-[6%] pointer-events-none select-none z-0 hidden sm:block"
      >
        <div
          className="w-12 h-12 rounded-full opacity-50"
          style={{
            background: "conic-gradient(from 90deg, #10B981, #3B82F6, #EC4899)",
            filter: "blur(1px)",
          }}
        />
      </div>

      {/* Portrait & Content — middle layer */}
      <div className="relative w-full max-w-2xl mx-auto flex flex-col items-center z-10 my-auto">
        {/* Greeting pill */}
        <div
          ref={greetRef}
          className="mb-4 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B0B12]/80 border border-[#0B0B12]/15 bg-white/60 backdrop-blur-md text-center shadow-xs"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2 align-middle animate-pulse" />
          <span>Hello, I'm {SITE.nameShort}</span>
          <span> — {SITE.availability}</span>
        </div>

        {/* Ashok Thoughtful Portrait — Close-up Framing with Seamless Downside Background Blend */}
        <div className="relative my-2 sm:my-3 flex justify-center">
          <img
            ref={portraitRef}
            src="/assets/Ashok_Thoughtful_Portrait.webp?v=2.0"
            alt="Ashok Kumar, 3D Thoughtful Portrait"
            loading="eager"
            fetchPriority="high"
            width={709}
            height={1016}
            className="relative object-contain z-10 transition-transform duration-300 pointer-events-none select-none"
            style={{
              maxHeight: "clamp(340px, 52vh, 580px)",
              width: "auto",
              filter: "drop-shadow(0 16px 28px rgba(11, 11, 18, 0.06))",
              WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
            }}
          />
        </div>

        {/* Tagline below portrait */}
        <h1
          ref={taglineRef}
          className="mt-3 sm:mt-5 text-center font-extrabold text-[#0B0B12] px-2 leading-[1.05]"
          style={{ fontSize: "clamp(1.45rem, 4.2vw, 2.5rem)", letterSpacing: "-0.04em" }}
        >
          {SITE.heroTagline}
        </h1>
        <p className="mt-2 text-center text-[#0B0B12]/65 text-xs sm:text-sm md:text-base leading-relaxed max-w-lg px-4">
          {SITE.heroSubline}
        </p>

        {/* Action CTA buttons */}
        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row w-full sm:w-auto px-4 sm:px-0 gap-3 justify-center items-stretch sm:items-center">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 rounded-full font-bold text-[#0B0B12] text-sm transition-all hover:brightness-110 active:scale-95 text-center shadow-md min-h-[48px] flex items-center justify-center gap-2"
            style={{ background: "#F57C14" }}
          >
            <span>Explore my work</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 rounded-full font-semibold text-sm border border-[#0B0B12]/25 text-[#0B0B12] bg-white/40 hover:bg-white/80 active:bg-white/90 backdrop-blur-xs transition-all text-center min-h-[48px] flex items-center justify-center gap-2 shadow-xs"
          >
            <span>Have a project in mind?</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Scroll Indicator — Placed with guaranteed clearance below buttons */}
        <div
          ref={scrollIndicatorRef}
          className="mt-7 sm:mt-9 flex flex-col items-center gap-1.5 pointer-events-none select-none z-10"
          aria-hidden="true"
        >
          <span className="text-[#0B0B12]/50 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-bold">
            Scroll Down
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-[#0B0B12]/30 flex justify-center pt-1.5 bg-white/20 backdrop-blur-xs shadow-xs">
            <div className="w-1.5 h-2.5 rounded-full bg-[#F57C14] animate-bounce" />
          </div>
        </div>
      </div>

      {/* Bottom categories banner */}
      <div className="w-full flex flex-wrap justify-center sm:justify-between items-center gap-2 text-center text-xs text-[#0B0B12]/50 px-2 sm:px-4 z-10 pt-2 border-t border-black/5" style={{ maxWidth: 1100 }}>
        <span className="font-semibold tracking-wide">
          Brand Identity <span className="text-[#F57C14]">•</span> Social Media <span className="text-[#F57C14]">•</span> Web & Shopify
        </span>
        <span className="hidden sm:inline text-[#0B0B12]/40 font-medium">{SITE.location}</span>
      </div>
    </section>
  );
};

