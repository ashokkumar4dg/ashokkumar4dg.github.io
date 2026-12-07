import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SITE } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

const words = ["Great", "Things", "Begin", "Together"];

export const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      if (sectionRef.current) sectionRef.current.style.clipPath = "none";
      const wordEls = wordsContainerRef.current?.querySelectorAll(".cta-word");
      if (wordEls) wordEls.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
      return;
    }

    const ctx = gsap.context(() => {
      const wordEls = wordsContainerRef.current?.querySelectorAll(".cta-word");
      if (!wordEls) return;

      gsap.fromTo(
        Array.from(wordEls),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Orange wipe expansion from bottom center
      gsap.fromTo(
        sectionRef.current,
        { clipPath: "circle(0% at 50% 100%)" },
        {
          clipPath: "circle(150% at 50% 100%)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 sm:py-32 px-5 sm:px-6 flex flex-col items-center justify-center text-center min-h-[65vh] sm:min-h-[75vh] relative overflow-hidden"
      style={{ background: "#F57C14" }}
      aria-labelledby="cta-title"
    >
      {/* Giant ghost text background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
      >
        <span
          className="font-extrabold text-[#0B0B12] whitespace-nowrap block"
          style={{ fontSize: "clamp(3.5rem, 18vw, 16rem)", opacity: 0.06, letterSpacing: "-0.04em" }}
        >
          Together
        </span>
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        <h2
          ref={wordsContainerRef}
          id="cta-title"
          className="font-extrabold text-[#0B0B12] mb-6 sm:mb-8 flex flex-wrap justify-center gap-x-2.5 sm:gap-x-4 leading-[1.0]"
          style={{ fontSize: "clamp(2rem, 7vw, 5rem)", letterSpacing: "-0.04em" }}
        >
          {words.map((word) => (
            <span key={word} className="cta-word inline-block" style={{ opacity: 0 }}>
              {word}
            </span>
          ))}
        </h2>

        <p className="text-[#0B0B12]/75 mb-8 sm:mb-10 text-sm sm:text-lg leading-relaxed max-w-md px-2">
          Have a brand to build, a digital store to launch, or a project in mind? Let's make it unforgettable.
        </p>

        {/* Buttons: full-width stacked on mobile, inline on sm+ */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto px-4 sm:px-0 justify-center">
          <a
            href={`mailto:${SITE.email}`}
            className="px-8 py-4 rounded-full font-bold text-[#F57C14] bg-[#0B0B12] hover:bg-[#0B0B12]/90 active:scale-95 transition-all text-sm min-h-[48px] flex items-center justify-center shadow-lg gap-2"
          >
            <span>Let's Talk</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-bold text-[#0B0B12] border-2 border-[#0B0B12]/40 hover:border-[#0B0B12] hover:bg-[#0B0B12]/5 active:scale-95 transition-all text-sm min-h-[48px] flex items-center justify-center gap-2"
          >
            <span>Say hello on WhatsApp</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <p className="mt-8 text-[#0B0B12]/50 text-xs sm:text-sm font-medium">
          {SITE.email} <span className="mx-1">•</span> Rajasthan, India <span className="mx-1">•</span> Worldwide
        </p>
      </div>
    </section>
  );
};
