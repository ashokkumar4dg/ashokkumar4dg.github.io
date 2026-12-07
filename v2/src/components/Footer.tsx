import React from "react";
import { SITE, QUICK_LINKS, SOCIAL_LINKS } from "../data/content";

const UnderlineLink: React.FC<{ href: string; children: React.ReactNode; external?: boolean }> = ({
  href,
  children,
  external,
}) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="group relative inline-block text-[#0B0B12]/60 hover:text-[#0B0B12] active:text-[#F57C14] transition-colors duration-300 text-sm py-1.5 min-h-[36px] flex items-center"
  >
    <span>{children}</span>
    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#F57C14] group-hover:w-full transition-all duration-300" />
  </a>
);

export const Footer: React.FC = () => {
  return (
    <footer
      className="relative overflow-hidden pb-8 pt-16 sm:pt-24 px-5 sm:px-6"
      style={{ background: "#EDEAE4" }}
      aria-label="Footer"
    >
      {/* Giant ghost name — cropped at bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none"
        style={{ lineHeight: 0.75 }}
      >
        <span
          className="font-extrabold text-[#0B0B12] block text-center"
          style={{
            fontSize: "clamp(3.5rem, 20vw, 18rem)",
            opacity: 0.06,
            letterSpacing: "-0.04em",
            transform: "translateY(20%)",
          }}
        >
          {SITE.name}
        </span>
      </div>

      <div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 mb-12 sm:mb-16"
        style={{ maxWidth: 1000, margin: "0 auto 3rem" }}
      >
        {/* Column 1: Tagline */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img
              src="/assets/Logo_blk.svg"
              alt="Ashok Kumar logo"
              width="24"
              height="24"
            />
            <span className="font-bold text-[#0B0B12] text-base">{SITE.name}</span>
          </div>
          <p className="text-[#0B0B12]/60 text-xs sm:text-sm leading-relaxed max-w-xs">
            {SITE.tagline}
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3
            className="font-bold text-xs sm:text-sm uppercase tracking-wider mb-2 sm:mb-3"
            style={{ color: "#F57C14" }}
          >
            Quick Links
          </h3>
          <ul className="flex flex-col gap-0.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <UnderlineLink href={link.href}>{link.label}</UnderlineLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div>
          <h3
            className="font-bold text-xs sm:text-sm uppercase tracking-wider mb-2 sm:mb-3"
            style={{ color: "#F57C14" }}
          >
            Connect Me On
          </h3>
          <ul className="flex flex-col gap-0.5">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <UnderlineLink href={link.href} external>
                  {link.label} ↗
                </UnderlineLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#0B0B12]/40 text-center sm:text-left border-t border-black/5 pt-6"
        style={{ maxWidth: 1000, margin: "0 auto" }}
      >
        <span>© 2026 {SITE.name}. All rights reserved.</span>
        <span>A little clarity. A lot of intention.</span>
      </div>
    </footer>
  );
};

