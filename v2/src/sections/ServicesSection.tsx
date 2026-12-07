import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SERVICES, type Service } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

// SVG icon with concentric rings + geometric center shape
const RingIcon: React.FC<{ color: string; shape: Service["shape"] }> = ({ color, shape }) => {
  const shapes: Record<Service["shape"], React.ReactNode> = {
    pentagon: (
      <polygon points="20,6 32,14 28,27 12,27 8,14" fill={color} opacity={0.9} />
    ),
    diamond: (
      <polygon points="20,6 34,20 20,34 6,20" fill={color} opacity={0.9} />
    ),
    circle: (
      <circle cx="20" cy="20" r="10" fill={color} opacity={0.9} />
    ),
    hexagon: (
      <polygon points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5" fill={color} opacity={0.9} />
    ),
  };

  return (
    <svg viewBox="0 0 40 40" width="56" height="56" aria-hidden="true">
      {/* Concentric rings */}
      {[18, 14, 10].map((r, i) => (
        <circle
          key={r}
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity={(0.18 + i * 0.1).toFixed(2) as unknown as number}
        />
      ))}
      {shapes[shape]}
    </svg>
  );
};

interface ServiceCardProps {
  service: Service;
  rotation: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, rotation }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    // Only apply hover interactions on fine-pointer devices (mouse), not touch
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(cardRef.current, {
      y: -12,
      rotate: 0,
      scale: 1.03,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(iconRef.current, {
      rotate: 360,
      duration: 2.5,
      ease: "power1.inOut",
    });
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktop = window.innerWidth >= 1024;
    gsap.to(cardRef.current, {
      y: 0,
      rotate: isDesktop ? rotation : 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="service-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4 cursor-default transition-all duration-300 w-full"
      style={{
        background: "#0B0B12",
        boxShadow: "0 16px 36px rgba(0,0,0,0.25)",
        minHeight: 220,
        transformOrigin: "bottom center",
      }}
    >
      {/* Icon */}
      <div ref={iconRef} className="w-12 h-12 sm:w-14 sm:h-14">
        <RingIcon color={service.iconColor} shape={service.shape} />
      </div>

      {/* Content */}
      <div>
        <h3 className="text-[#EDEAE4] font-bold text-lg mb-1.5 sm:mb-2" style={{ letterSpacing: "-0.02em" }}>
          {service.title}
        </h3>
        <p className="text-[#EDEAE4]/60 text-xs sm:text-sm leading-relaxed">{service.oneliner}</p>
      </div>

      <span className="text-[11px] sm:text-xs text-[#F57C14] font-semibold tracking-wide mt-auto uppercase">{service.tags}</span>
    </div>
  );
};

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const rotations = [-8, -3, 3, 8];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Heading colour scrub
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

      // Cards rise from below with stagger, settling into fan on desktop
      const isDesktop = window.innerWidth >= 1024;
      const cards = cardsRef.current?.querySelectorAll(".service-card");
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 80, opacity: 0, rotate: 0 },
            {
              y: 0,
              opacity: 1,
              rotate: isDesktop ? rotations[i] : 0,
              delay: i * 0.08,
              duration: 1.0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
      style={{ background: "#EDEAE4" }}
      aria-labelledby="services-title"
    >
      <div className="text-center mb-12 sm:mb-16" style={{ maxWidth: 640, margin: "0 auto 3rem" }}>
        <span className="text-xs tracking-[0.25em] uppercase text-[#0B0B12]/50 font-bold block mb-3">
          How I Can Help
        </span>
        <h2
          ref={headingRef}
          id="services-title"
          className="font-extrabold px-2"
          style={{ fontSize: "clamp(1.85rem, 5vw, 3.5rem)", letterSpacing: "-0.04em", lineHeight: 1.05 }}
        >
          What I Can Help You With
        </h2>
      </div>

      {/* Fan card layout on desktop, clean grid on mobile */}
      <div
        ref={cardsRef}
        className="relative grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap justify-center gap-4 sm:gap-6 items-end"
        style={{ maxWidth: 1040, margin: "0 auto", perspective: 1000 }}
      >
        {SERVICES.map((service, i) => (
          <div key={service.title} className="w-full lg:w-1/4">
            <ServiceCard service={service} rotation={rotations[i]} />
          </div>
        ))}
      </div>
    </section>
  );
};
