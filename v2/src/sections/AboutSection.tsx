import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ABOUT_PARAGRAPH } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const words = ABOUT_PARAGRAPH.split(" ");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const validWords = wordsRef.current.filter(Boolean);
      gsap.fromTo(
        validWords,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 40%",
            scrub: 1.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 sm:py-32 px-5 sm:px-6 flex flex-col items-center"
      style={{ background: "#EDEAE4" }}
    >
      <div style={{ maxWidth: 740 }} className="w-full">
        <span className="text-xs tracking-[0.25em] uppercase text-[#0B0B12]/50 font-bold mb-6 sm:mb-8 block">
          02 / A Little About Me
        </span>

        <p
          className="font-bold leading-snug sm:leading-relaxed mb-8 sm:mb-10 text-[#0B0B12]"
          style={{ fontSize: "clamp(1.2rem, 3.2vw, 1.85rem)", letterSpacing: "-0.02em" }}
        >
          {words.map((word, i) => (
            <React.Fragment key={i}>
              <span
                ref={(el) => { wordsRef.current[i] = el; }}
                style={{ opacity: 0.15, display: "inline" }}
              >
                {word}
              </span>
              {i < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </p>

        {/* Small dark pill button as specified in prompt */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#0B0B12] text-[#EDEAE4] hover:bg-[#F57C14] hover:text-[#0B0B12] active:scale-95 transition-all duration-300 min-h-[44px] shadow-sm"
        >
          <span>Know More</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
};

