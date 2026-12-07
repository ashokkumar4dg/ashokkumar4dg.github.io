import { useState, useCallback, useEffect } from "react";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { ServicesSection } from "./sections/ServicesSection";
import { GallerySection } from "./sections/GallerySection";
import { ToolkitSection } from "./sections/ToolkitSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { CTASection } from "./sections/CTASection";
import { useLenis } from "./hooks/useLenis";
import { useCustomCursor } from "./hooks/useCustomCursor";

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Prevent scroll during preloader cleanly in effect
  useEffect(() => {
    document.body.style.overflow = preloaderDone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [preloaderDone]);

  // Global hooks
  useLenis();
  useCustomCursor();

  return (
    <>
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <div
        style={{
          opacity: preloaderDone ? 1 : 0,
          transition: "opacity 0.5s ease",
          pointerEvents: preloaderDone ? "auto" : "none",
        }}
      >
        {/* Skip to content */}
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#F57C14] focus:text-[#0B0B12] focus:rounded-lg focus:font-semibold"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <GallerySection />
          <ToolkitSection />
          <ProjectsSection />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  );
}
