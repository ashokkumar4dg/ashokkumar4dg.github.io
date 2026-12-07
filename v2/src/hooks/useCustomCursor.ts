import { useEffect, useRef } from "react";

export function useCustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only enable custom cursor on fine-pointer devices (mouse/trackpad), not touchscreens
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasFinePointer || prefersReduced) return;

    const dot = document.createElement("div");
    dot.id = "cursor-dot";
    dot.style.cssText = `
      position: fixed; top: 0; left: 0; width: 8px; height: 8px;
      background: #F57C14; border-radius: 50%; pointer-events: none;
      z-index: 9999; will-change: transform;
      transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
      transition: opacity 0.25s ease;
    `;
    document.body.appendChild(dot);
    dotRef.current = dot;

    const bubble = document.createElement("div");
    bubble.id = "cursor-bubble";
    bubble.style.cssText = `
      position: fixed; top: 0; left: 0; width: 40px; height: 40px;
      border: 1.5px solid rgba(245,124,20,0.5); border-radius: 50%;
      pointer-events: none; z-index: 9998; will-change: transform;
      transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
      transition: width 0.35s cubic-bezier(0.16,1,0.3,1),
                  height 0.35s cubic-bezier(0.16,1,0.3,1),
                  opacity 0.3s ease, background 0.3s ease;
      display: flex; align-items: center; justify-content: center;
      font-size: 10px; font-weight: 700; letter-spacing: 0.05em;
      color: #F57C14; opacity: 0;
    `;
    document.body.appendChild(bubble);
    bubbleRef.current = bubble;

    let mouseX = -100;
    let mouseY = -100;
    let bubbleX = -100;
    let bubbleY = -100;
    let animId: number;
    let activeTarget: HTMLElement | null = null;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      bubbleX = lerp(bubbleX, mouseX, 0.14);
      bubbleY = lerp(bubbleY, mouseY, 0.14);
      bubble.style.transform = `translate3d(${bubbleX}px, ${bubbleY}px, 0) translate(-50%, -50%)`;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);

    // Event delegation — zero duplicate listeners, zero MutationObserver overhead
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a, button, [data-cursor]") as HTMLElement | null;
      if (!target || target === activeTarget) return;
      activeTarget = target;
      const label = target.dataset.cursor || "View";
      bubble.style.width = "80px";
      bubble.style.height = "80px";
      bubble.style.background = "rgba(245,124,20,0.12)";
      bubble.style.opacity = "1";
      bubble.textContent = label;
      dot.style.opacity = "0";
    };

    const onOut = (e: MouseEvent) => {
      if (!activeTarget) return;
      const related = (e.relatedTarget as HTMLElement | null)?.closest("a, button, [data-cursor]") as HTMLElement | null;
      if (related === activeTarget) return;
      activeTarget = null;
      bubble.style.width = "40px";
      bubble.style.height = "40px";
      bubble.style.background = "transparent";
      bubble.style.opacity = "0";
      bubble.textContent = "";
      dot.style.opacity = "1";
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      dot.remove();
      bubble.remove();
    };
  }, []);

  return { dotRef, bubbleRef };
}
