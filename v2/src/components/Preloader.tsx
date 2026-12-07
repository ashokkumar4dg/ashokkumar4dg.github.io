import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const curtainRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTimeout(onComplete, 300);
      return;
    }

    let current = 0;
    const target = 100;
    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease in out
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      current = Math.round(eased * target);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        // Animate curtain out
        const tl = gsap.timeline({ onComplete });
        tl.to(curtainRef.current, {
          scaleY: 0,
          duration: 0.9,
          ease: "expo.out",
          transformOrigin: "top center",
        });
      }
    };

    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "#0B0B12" }}
    >
      <div ref={nameRef} className="relative flex flex-col items-center">
        <div className="flex items-end gap-2">
          <span
            ref={counterRef}
            className="text-[#EDEAE4] font-extrabold leading-none"
            style={{ fontSize: "clamp(5rem, 15vw, 12rem)", letterSpacing: "-0.04em" }}
          >
            {String(count).padStart(2, "0")}
          </span>
          <span className="text-[#F57C14] text-2xl font-bold pb-4">%</span>
        </div>
        <div
          className="h-px bg-[#EDEAE4]/10 mt-6 w-full"
          style={{ width: `${count}%`, transition: "width 0.05s linear" }}
        />
      </div>
    </div>
  );
};

