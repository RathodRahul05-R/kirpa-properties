"use client";

import { useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { ScrollSection } from "@/components/sections/ScrollSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { LatestBlogSection } from "@/components/sections/LatestBlogSection";
import { PropertyCtaSection } from "@/components/sections/PropertyCtaSection";

export default function Home() {
  useLenis();

  // Each pin must be created AFTER the previous pin's spacer is in DOM
  const [heroReady, setHeroReady] = useState(false);
  const [testimonialReady, setTestimonialReady] = useState(false);

  // When navigated via /#about, jump to #about once layout pins settle
  useEffect(() => {
    if (window.location.hash !== "#about") return;
    const scrollToAbout = () => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const timer = window.setTimeout(scrollToAbout, 120);
    return () => window.clearTimeout(timer);
  }, [heroReady, testimonialReady]);

  return (
    <>
      <GrainOverlay />
      <Navigation />
      <main>
        {/* ── PINNED 1 — Hero (frames 1 · 300 frames) ── */}
        <HeroSection onReady={() => setHeroReady(true)} />

        {/* ── PINNED 2 — Client Words (frames 2 · 114 frames) ── */}
        <TestimonialSection
          prevReady={heroReady}
          onReady={() => setTestimonialReady(true)}
        />

        {/* ── PINNED 3 — Our Work (frames · 180 frames) ── */}
        <ScrollSection prevReady={testimonialReady} />

        {/* ── Normal sections ── */}
        <AboutSection />
        <LatestBlogSection />
        <PropertyCtaSection />
      </main>
    </>
  );
}
