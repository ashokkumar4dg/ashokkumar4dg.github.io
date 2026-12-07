import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import { TOOLS } from "../data/content";

export const ToolkitSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const renderRef = useRef<Matter.Render | null>(null);
  const hasTriggered = useRef(false);
  const logoImagesRef = useRef<Record<string, HTMLImageElement>>({});

  // Pre-load all official SVG logos
  useEffect(() => {
    TOOLS.forEach((tool) => {
      const img = new Image();
      img.src = tool.logoSvg;
      logoImagesRef.current[tool.name] = img;
    });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { Engine, Render, Runner, Bodies, World, Mouse, MouseConstraint, Events } = Matter;

    const init = () => {
      if (!canvasRef.current || !sectionRef.current) return;
      const W = sectionRef.current.clientWidth || window.innerWidth;
      // Fixed, responsive arena height so tiles land right in the visible area below heading
      const canvasH = Math.min(Math.max(window.innerHeight * 0.56, 420), 500);

      const engine = Engine.create({
        gravity: { y: prefersReduced ? 0 : 0.88 },
      });
      engineRef.current = engine;

      const render = Render.create({
        canvas: canvasRef.current,
        engine,
        options: {
          width: W,
          height: canvasH,
          background: "transparent",
          wireframes: false,
        },
      });
      renderRef.current = render;

      // Walls: Floor is right at canvasH - 10, perfectly visible inside the viewport
      const wallOpts = { isStatic: true, render: { fillStyle: "transparent" }, label: "wall" };
      World.add(engine.world, [
        Bodies.rectangle(W / 2, canvasH - 10, W * 2, 28, wallOpts), // Visible floor
        Bodies.rectangle(-20, canvasH / 2, 40, canvasH * 2, wallOpts), // Left
        Bodies.rectangle(W + 20, canvasH / 2, 40, canvasH * 2, wallOpts), // Right
      ]);

      // Tool tiles — sized for clean mobile & desktop presentation
      const isMobile = W < 640;
      const TOOL_W = isMobile ? Math.min(Math.max(W / 4.4, 76), 88) : 110;
      const TOOL_H = TOOL_W * 1.18;

      TOOLS.forEach((_tool, i) => {
        // Balanced drop X coordinates centered in the arena
        const slotCount = isMobile ? 4 : 5;
        const col = i % slotCount;
        const arenaW = Math.min(W, 960);
        const arenaLeft = (W - arenaW) / 2;
        const xStep = (arenaW - TOOL_W * 1.6) / (slotCount - 1 || 1);
        const x = arenaLeft + TOOL_W * 0.8 + col * xStep + (Math.random() - 0.5) * 14;
        // Start right above the canvas edge so tiles enter the visible area immediately
        const y = -TOOL_H * 0.4 - Math.floor(i / slotCount) * (TOOL_H + 24);

        const tile = Bodies.rectangle(x, y, TOOL_W, TOOL_H, {
          restitution: 0.42, // smooth realistic bounce
          friction: 0.35,
          frictionStatic: 0.8,
          frictionAir: 0.024, // silky smooth descent without jitter
          angle: (Math.random() - 0.5) * 0.28,
          render: {
            fillStyle: "#ffffff",
            strokeStyle: "rgba(0,0,0,0.06)",
            lineWidth: 1,
          },
          label: `tool-${i}`,
        });
        (tile as any).toolIndex = i;
        World.add(engine.world, tile);
      });

      // Mouse and Touch constraint for dragging
      const mouse = Mouse.create(render.canvas);
      // Remove default mousewheel listener so smooth scroll (Lenis) is never blocked
      mouse.element.removeEventListener("mousewheel", (mouse as any).mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", (mouse as any).mousewheel);

      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.25,
          render: { visible: false },
        },
      });
      World.add(engine.world, mc);
      render.mouse = mouse;

      // Custom afterRender: Draw authentic Polaroid cards with official software SVG logos
      Events.on(render, "afterRender", () => {
        const ctx = render.context;
        const bodies = engine.world.bodies.filter((b) => b.label?.startsWith("tool-"));
        const logos = logoImagesRef.current;

        bodies.forEach((body) => {
          const idx = (body as any).toolIndex as number;
          const tool = TOOLS[idx];
          if (!tool) return;
          const pos = body.position;
          const angle = body.angle;

          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.rotate(angle);

          // Realistic 3D multi-layered drop shadow
          ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
          ctx.shadowBlur = 22;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 10;

          // Rounded 3D polaroid card body with subtle vertical gradient
          const r = 16;
          const cardGrad = ctx.createLinearGradient(0, -TOOL_H / 2, 0, TOOL_H / 2);
          cardGrad.addColorStop(0, "#FFFFFF");
          cardGrad.addColorStop(1, "#F3F1EC");
          ctx.fillStyle = cardGrad;
          ctx.beginPath();
          ctx.roundRect(-TOOL_W / 2, -TOOL_H / 2, TOOL_W, TOOL_H, r);
          ctx.fill();

          // Reset shadow for crisp inner graphics
          ctx.shadowColor = "transparent";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;

          // Crisp 3D top-bevel highlight & subtle border
          ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Brand color accent pill at the top of the polaroid
          ctx.fillStyle = tool.color;
          ctx.beginPath();
          ctx.roundRect(-TOOL_W / 2, -TOOL_H / 2, TOOL_W, 5, [r, r, 0, 0]);
          ctx.fill();

          // Official software SVG logo
          const logoImg = logos[tool.name];
          const iconSize = Math.min(TOOL_W * 0.44, 44);
          if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
            ctx.drawImage(logoImg, -iconSize / 2, -TOOL_H * 0.28, iconSize, iconSize);
          } else {
            // High-contrast fallback badge with brand color
            ctx.fillStyle = tool.color;
            ctx.beginPath();
            ctx.roundRect(-iconSize / 2, -TOOL_H * 0.28, iconSize, iconSize, 8);
            ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.font = `bold ${Math.round(iconSize * 0.38)}px 'Plus Jakarta Sans', sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(tool.name.slice(0, 2), 0, -TOOL_H * 0.28 + iconSize / 2);
          }

          // Tool title below the logo
          ctx.fillStyle = "#0B0B12";
          ctx.font = `bold ${Math.round(TOOL_W * 0.125)}px 'Plus Jakarta Sans', sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(tool.name, 0, TOOL_H * 0.26);

          ctx.restore();
        });
      });

      const runner = Runner.create();
      runnerRef.current = runner;
      if (!prefersReduced) {
        Runner.run(runner, engine);
      }
      Render.run(render);
    };

    // IntersectionObserver triggers on first enter, and pauses physics when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!hasTriggered.current) {
              hasTriggered.current = true;
              init();
            } else if (runnerRef.current && engineRef.current && !prefersReduced) {
              Runner.run(runnerRef.current, engineRef.current);
            }
          } else if (hasTriggered.current && runnerRef.current) {
            Runner.stop(runnerRef.current);
          }
        });
      },
      { threshold: 0.02, rootMargin: "120px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      if (runnerRef.current) Runner.stop(runnerRef.current);
      if (renderRef.current) Render.stop(renderRef.current);
      if (engineRef.current) Engine.clear(engineRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      className="relative overflow-hidden pt-16 sm:pt-20 pb-10"
      style={{
        background: "#0B0B12",
        minHeight: "75vh",
      }}
      aria-labelledby="toolkit-title"
    >
      {/* Subtle grain overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }}
      />

      <div className="relative z-10 pb-3 text-center px-4 sm:px-6 max-w-xl mx-auto">
        <span className="text-xs tracking-[0.25em] uppercase text-[#EDEAE4]/40 font-bold block mb-3">
          04 / My Creative Toolkit
        </span>
        {/* Ghost heading */}
        <h2
          id="toolkit-title"
          className="font-extrabold px-2"
          style={{
            fontSize: "clamp(2rem, 6.5vw, 4.5rem)",
            color: "#EDEAE4",
            opacity: 0.14,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            userSelect: "none",
          }}
          aria-label="My Creative Toolkit"
        >
          Creative Toolkit
        </h2>
        <p className="text-[#EDEAE4]/55 text-xs sm:text-sm mt-3">
          Fling, toss &amp; rearrange the software tiles — powered by real-time physics
        </p>
      </div>

      {/* Physics canvas — perfectly positioned in view */}
      <div className="relative w-full flex justify-center">
        <canvas
          ref={canvasRef}
          className="w-full block"
          style={{
            height: "clamp(400px, 56vh, 500px)",
            touchAction: "manipulation",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
};
