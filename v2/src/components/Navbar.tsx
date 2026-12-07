import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "../data/content";
import { scrollTo } from "../hooks/useLenis";
import { useMagnetic } from "../hooks/useMagnetic";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ctaRef = useMagnetic(0.35) as React.RefObject<HTMLAnchorElement>;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) scrollTo(target as HTMLElement, -80);
  };

  return (
    <>
      <nav
        className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-24px)] max-w-[640px]"
      >
        <div
          className="rounded-full px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-3 sm:gap-4 transition-all duration-500"
          style={{
            background: scrolled
              ? "rgba(11, 11, 18, 0.78)"
              : "rgba(11, 11, 18, 0.42)",
            backdropFilter: "blur(24px) saturate(190%)",
            WebkitBackdropFilter: "blur(24px) saturate(190%)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: scrolled
              ? "0 16px 40px -4px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08)"
              : "0 12px 32px -4px rgba(0, 0, 0, 0.14), 0 0 0 1px rgba(255, 255, 255, 0.06)",
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNav(e, "#hero")}
            className="flex items-center gap-2 text-[#EDEAE4] font-bold text-sm pl-1 py-1 group shrink-0"
            aria-label="Ashok Kumar Home"
          >
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center p-1 group-hover:bg-white/20 transition-colors">
              <img
                src="/assets/Logo_blk.svg"
                alt=""
                width="18"
                height="18"
                className="invert"
                loading="eager"
              />
            </div>
            <span className="tracking-tight font-bold text-sm">
              {SITE.nameShort}<span className="text-[#F57C14]">.</span>
            </span>
          </a>

          {/* Desktop nav links — centered, evenly spaced with pill tabs */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-0.5 border border-white/5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#EDEAE4]/75 hover:text-[#EDEAE4] hover:bg-white/10 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* CTA button (visible on sm and up) */}
            <a
              ref={ctaRef}
              href="#contact"
              onClick={(e) => handleNav(e, "#contact")}
              data-cursor="Talk"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#0B0B12] transition-all duration-300 hover:brightness-110 active:scale-95 shadow-sm shrink-0"
              style={{ background: "#F57C14" }}
            >
              <span>Let's Connect</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M7 17l9.2-9.2M17 17V7.8H7.8" />
              </svg>
            </a>

            {/* Mobile hamburger - min 44x44px touch target */}
            <button
              className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 text-[#EDEAE4] rounded-full hover:bg-white/10 active:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57C14]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className={`block h-0.5 w-4 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-4 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-4 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Tap backdrop to close */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[-1] bg-black/40 backdrop-blur-sm -m-4 md:hidden"
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2 rounded-2xl p-4 flex flex-col gap-1 border border-white/10"
                style={{
                  background: "rgba(11,11,18,0.96)",
                  boxShadow: "0 12px 36px rgba(0,0,0,0.4)",
                  transformOrigin: "top center",
                }}
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="px-4 py-3 rounded-xl text-[#EDEAE4]/80 hover:text-[#EDEAE4] hover:bg-white/5 active:bg-white/10 transition-all text-base font-medium min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => handleNav(e, "#contact")}
                  className="mt-2 text-center py-3.5 rounded-full font-semibold text-[#0B0B12] min-h-[48px] flex items-center justify-center text-sm shadow-md active:scale-98 transition-transform"
                  style={{ background: "#F57C14" }}
                >
                  Let's Connect ↗
                </a>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
