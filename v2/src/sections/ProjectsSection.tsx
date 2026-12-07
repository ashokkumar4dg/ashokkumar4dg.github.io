import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { PROJECTS } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Colour scrub on heading
      gsap.fromTo(
        headingRef.current,
        { color: "#aaa" },
        {
          color: "#0B0B12",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );

      // Each tile clip-path reveal
      const tiles = document.querySelectorAll(".project-tile");
      tiles.forEach((tile, i) => {
        const img = tile.querySelector("img");
        gsap.fromTo(
          tile,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.0,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: tile,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
              delay: i * 0.08,
              scrollTrigger: {
                trigger: tile,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6"
      style={{ background: "#EDEAE4" }}
      aria-labelledby="projects-title"
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <div className="mb-10 sm:mb-12">
          <span className="text-xs tracking-[0.25em] uppercase text-[#0B0B12]/50 font-bold block mb-3">
            05 / Case Studies
          </span>
          <h2
            ref={headingRef}
            id="projects-title"
            className="font-extrabold"
            style={{ fontSize: "clamp(1.85rem, 5vw, 3.5rem)", letterSpacing: "-0.04em", lineHeight: 1.05 }}
          >
            Behind the Visuals
          </h2>
          <p className="text-[#0B0B12]/60 text-xs sm:text-sm mt-2 max-w-sm">
            Selected digital flagships, brand identities, and editorial works
          </p>
        </div>

        {/* 2×2 grid with strict 8px gaps and large radius */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
              className="project-tile group relative overflow-hidden rounded-2xl block border border-black/5"
              style={{
                aspectRatio: "4/3",
                background: "#0B0B12",
              }}
              data-cursor="View"
              aria-label={`View project ${project.title}`}
            >
              <img
                src={project.img}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Info overlay: visible on mobile with gradient; animated on desktop hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B12]/95 via-[#0B0B12]/40 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-6">
                <div className="translate-y-0 sm:translate-y-4 sm:group-hover:translate-y-0 transition-transform duration-400 ease-out">
                  <span
                    className="text-[11px] sm:text-xs font-bold uppercase tracking-wider block"
                    style={{ color: project.accentColor }}
                  >
                    {project.category}
                  </span>
                  <h3 className="text-[#EDEAE4] font-bold text-lg sm:text-xl mt-1 leading-snug" style={{ letterSpacing: "-0.02em" }}>
                    {project.title}
                  </h3>
                  <p className="text-[#EDEAE4]/70 text-xs sm:text-sm mt-1">{project.subtitle}</p>
                </div>
              </div>

              {/* Always-visible top pill badge */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                <span
                  className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold text-[#0B0B12] shadow-sm backdrop-blur-xs"
                  style={{ background: project.accentColor }}
                >
                  {project.category}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* View All CTA - mobile friendly touch button */}
        <div className="flex justify-center px-4">
          <a
            href="https://www.behance.net/ashokkumar4dg"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[#0B0B12] text-sm transition-all hover:brightness-105 active:scale-95 shadow-md w-full sm:w-auto min-h-[48px]"
            style={{ background: "#F57C14" }}
          >
            <span className="relative block overflow-hidden" style={{ height: "1.25em" }}>
              <span className="flex items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-full">
                <span>View All Projects</span>
                <span aria-hidden="true">→</span>
              </span>
              <span className="absolute top-full left-0 flex items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-full">
                <span>View All Projects</span>
                <span aria-hidden="true">→</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

