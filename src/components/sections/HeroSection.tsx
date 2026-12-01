"use client";


import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { useImageSequence } from "@/hooks/useImageSequence";
import { Preloader } from "@/components/ui/Preloader";
import { clamp } from "@/lib/utils";


gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 300;
const SCROLL_MULTIPLIER = 8;

const HERO_TAGLINES = [
  { text: "Where life is\nbuilt to be\nlived in.", start: 0, end: 0.24 },
  { text: "The coastline\nis our canvas.", start: 0.27, end: 0.5 },
  { text: "Crafted with intent.\nBuilt to endure.", start: 0.53, end: 0.76 },
  { text: "Kirpa Properties.\nDubai.", start: 0.79, end: 1 },
];

interface HeroProps {
  onReady?: () => void;
}

export function HeroSection({ onReady }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const autoProgressRef = useRef(0);
  const isUserScrolledRef = useRef(false);

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeTag, setActiveTag] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isReduced, setIsReduced] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { loadProgress, isLoaded, drawFrame } = useImageSequence(canvasRef, FRAME_COUNT);

  // ── env ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    setIsReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // ── canvas size ───────────────────────────────────────────────────────────
  const syncCanvas = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const isTouch =
      typeof window !== "undefined" &&
      (window.innerWidth < 1024 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0);
    const maxDpr = isTouch ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    c.width = Math.round(window.innerWidth * dpr);
    c.height = Math.round(window.innerHeight * dpr);
    drawFrame(Math.round(progressRef.current * (FRAME_COUNT - 1)), true);
  }, [drawFrame]);

  useEffect(() => {
    syncCanvas();
    window.addEventListener("resize", syncCanvas);
    return () => window.removeEventListener("resize", syncCanvas);
  }, [syncCanvas]);

  // ── ScrollTrigger ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!preloaderDone) return;
    const container = containerRef.current;
    if (!container) return;

    if (isReduced) {
      onReady?.();
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${window.innerHeight * SCROLL_MULTIPLIER}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate(self) {
          const p = self.progress;
          progressRef.current = p;

          // If user scrolled, stop auto-play preview
          if (p > 0.005) {
            isUserScrolledRef.current = true;
            setIsAutoPlaying(false);
          }

          const idx = clamp(Math.round(p * (FRAME_COUNT - 1)), 0, FRAME_COUNT - 1);
          drawFrame(idx);

          const bar = document.getElementById("hero-progress");
          if (bar) bar.style.transform = `scaleX(${p})`;

          const ti = HERO_TAGLINES.findIndex((t) => p >= t.start && p <= t.end);
          if (ti !== -1) setActiveTag(ti);
        },
      });
    }, container);

    ScrollTrigger.refresh();
    onReady?.();

    return () => ctx.revert();
  }, [preloaderDone, isReduced, drawFrame, onReady]);

  // ── Starting Automatic 3D Scrolling Animation ─────────────────────────────
  useEffect(() => {
    if (!preloaderDone || isReduced) return;

    let animId: number;
    let forward = true;

    const autoAnimate = () => {
      // Only run auto-play when user hasn't manually scrolled down
      if (!isUserScrolledRef.current && isAutoPlaying && window.scrollY < 10) {
        if (forward) {
          autoProgressRef.current += 0.0012;
          if (autoProgressRef.current >= 0.5) {
            forward = false;
          }
        } else {
          autoProgressRef.current -= 0.001;
          if (autoProgressRef.current <= 0) {
            forward = true;
          }
        }

        const p = autoProgressRef.current;
        progressRef.current = p;
        const idx = clamp(Math.round(p * (FRAME_COUNT - 1)), 0, FRAME_COUNT - 1);
        drawFrame(idx);

        const bar = document.getElementById("hero-progress");
        if (bar) bar.style.transform = `scaleX(${p})`;

        const ti = HERO_TAGLINES.findIndex((t) => p >= t.start && p <= t.end);
        if (ti !== -1) setActiveTag(ti);

        animId = requestAnimationFrame(autoAnimate);
      }
    };

    animId = requestAnimationFrame(autoAnimate);

    // Stop auto-play on user interaction
    const handleUserInteraction = () => {
      isUserScrolledRef.current = true;
      setIsAutoPlaying(false);
      cancelAnimationFrame(animId);
    };

    window.addEventListener("wheel", handleUserInteraction, { passive: true });
    window.addEventListener("touchstart", handleUserInteraction, { passive: true });
    window.addEventListener("keydown", handleUserInteraction, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("wheel", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
  }, [preloaderDone, isReduced, isMobile, isAutoPlaying, drawFrame]);

  // Smooth scroll down helper
  const handleScrollExplore = () => {
    isUserScrolledRef.current = true;
    setIsAutoPlaying(false);
    window.scrollBy({ top: window.innerHeight * 1.5, behavior: "smooth" });
  };

  // Toggle Auto Tour helper
  const toggleAutoTour = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      isUserScrolledRef.current = true;
    } else {
      isUserScrolledRef.current = false;
      setIsAutoPlaying(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // ── entrance ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!preloaderDone) return;
    gsap.fromTo(
      ".hu",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.08 }
    );
  }, [preloaderDone]);

  // ── render ───────────────────────────────────────────────────────────────
  return (
    <>
      <AnimatePresence>
        {!preloaderDone && (
          <Preloader
            progress={loadProgress}
            isComplete={isLoaded}
            onDone={() => setPreloaderDone(true)}
          />
        )}
      </AnimatePresence>

      <div
        ref={containerRef}
        id="hero"
        className="relative w-full h-[100dvh] min-h-[100vh] overflow-hidden bg-charcoal"
        style={{ height: "100dvh", minHeight: "100vh" }}
      >
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block w-full h-full"
          role="img"
          aria-label="Kirpa Development Group — cinematic sequence"
        />

        {/* Subtle vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,9,0.75) 0%, rgba(10,10,9,0.15) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(10,10,9,0.35) 0%, transparent 45%)",
          }}
        />

        {/* TOP-LEFT small descriptor */}
        <div
          className="hu absolute top-20 left-8 md:left-14 pointer-events-none z-20"
          style={{ opacity: 0 }}
        >
          <p
            className="font-sans text-white/55 text-[11px] leading-relaxed max-w-[160px]"
            style={{ letterSpacing: "0.04em" }}
          >
            We curate architectural<br />
            developments embracing<br />
            Dubai&apos;s coastline &amp; skyline.
          </p>
        </div>

        {/* BOTTOM-LEFT: scroll-synced tagline (Desktop md+) */}
        <div
          className="hu absolute bottom-24 md:bottom-28 left-8 md:left-14 pointer-events-none z-20 hidden md:block"
          style={{ opacity: 0 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTag}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {HERO_TAGLINES[activeTag]?.text.split("\n").map((line, i) => (
                <p
                  key={i}
                  className="font-serif text-white drop-shadow-md"
                  style={{
                    fontSize: "clamp(1.6rem, 2.8vw, 3rem)",
                    lineHeight: 1.15,
                    fontStyle: i === 1 && activeTag === 0 ? "italic" : "normal",
                    opacity: i === 0 ? 1 : 0.85,
                  }}
                >
                  {line}
                </p>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM-CENTER: Actions & Animated Scroll Indicator (Desktop md+) */}
        <div
          className="hu absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-auto hidden md:flex flex-col items-center gap-3 z-30"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/services"
                className="glass-light flex items-center gap-3 pl-6 pr-2 py-2 rounded-full font-sans font-medium text-white text-[12px] shadow-lg"
                style={{ letterSpacing: "0.05em" }}
              >
                Explore Services
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    color: "#111110",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,1)",
                  }}
                >
                  ↗
                </span>
              </Link>
            </motion.div>

            {/* Auto Tour Toggle Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={toggleAutoTour}
              className="flex items-center gap-2 px-4 py-2 rounded-full font-sans font-medium text-[11px] uppercase tracking-wider backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer shadow-lg"
            >
              <span className={`w-2 h-2 rounded-full ${isAutoPlaying ? "bg-[#22c55e] animate-pulse" : "bg-white/40"}`} />
              {isAutoPlaying ? "Auto 3D Active" : "Play 3D Tour ▶"}
            </motion.button>
          </div>

          {/* Animated Scroll To Explore Indicator */}
          <button
            type="button"
            onClick={handleScrollExplore}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group"
          >
            {/* Animated mouse icon */}
            <div className="w-4 h-6 rounded-full border border-white/50 flex items-start justify-center p-1 group-hover:border-white">
              <div className="w-1 h-1.5 rounded-full bg-[#f97316] animate-bounce" />
            </div>
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">
              Scroll To Explore
            </span>
            <span className="text-[11px] animate-bounce">↓</span>
          </button>
        </div>

        {/* MOBILE & TABLET (< md): Stacked headline and actions with zero overlap */}
        <div
          className="hu absolute bottom-14 left-6 right-6 flex flex-col items-start gap-4 z-30 md:hidden pointer-events-auto"
          style={{ opacity: 0 }}
        >
          <div>
            <p
              className="text-white/60 font-sans text-[9px] uppercase tracking-[0.24em] mb-2"
            >
              Kirpa Properties · Dubai
            </p>
            <h1 className="font-serif text-white text-3xl sm:text-4xl leading-tight drop-shadow-md">
              Where life is built<br />
              <em className="italic">to be lived in.</em>
            </h1>
          </div>

          {/* Stacked Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="/services"
              className="glass-light flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full font-sans font-medium text-white text-[11px] shadow-lg"
              style={{ letterSpacing: "0.05em" }}
            >
              Explore Services
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs"
                style={{
                  background: "rgba(255,255,255,0.92)",
                  color: "#111110",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,1)",
                }}
              >
                ↗
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleAutoTour}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full font-sans font-medium text-[10px] uppercase tracking-wider backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer shadow-lg"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAutoPlaying ? "bg-[#22c55e] animate-pulse" : "bg-white/40"
                }`}
              />
              {isAutoPlaying ? "Auto 3D Active" : "Play 3D Tour ▶"}
            </button>
          </div>

          {/* Quick scroll down hint */}
          <button
            type="button"
            onClick={handleScrollExplore}
            className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors cursor-pointer text-[10px] uppercase tracking-[0.16em] pt-0.5"
          >
            <span>Scroll to explore</span>
            <span className="text-[10px] animate-bounce">↓</span>
          </button>
        </div>

        {/* Bottom ticker — looping strip */}
        <div
          className="absolute left-0 right-0 overflow-hidden pointer-events-none z-10"
          style={{
            bottom: "1px",
            height: "38px",
            background: "rgba(0,0,0,0.65)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            className="flex items-center h-full"
            style={{
              animation: "hero-ticker 32s linear infinite",
              width: "max-content",
            }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {[
                  { text: "Kirpa Properties", accent: true },
                  { text: "Dubai Real Estate", accent: false },
                  { text: "Beachfront Residences", accent: false },
                  { text: "Off-Plan Investment Advisory", accent: true },
                  { text: "Palm Jumeirah & Downtown", accent: false },
                  { text: "Book A Private Consultation", accent: true },
                  { text: "High Rental Yield Portfolios", accent: false },
                  { text: "Golden Visa Assistance", accent: false },
                  { text: "End-to-End Handover Support", accent: true },
                ].map((item, j) => (
                  <span key={`${copy}-${j}`} className="flex items-center">
                    <span
                      className="font-sans whitespace-nowrap px-7 text-[10px] uppercase"
                      style={{
                        letterSpacing: "0.22em",
                        color: item.accent ? "#c9a96e" : "rgba(255,255,255,0.65)",
                        fontWeight: item.accent ? 600 : 400,
                      }}
                    >
                      {item.text}
                    </span>
                    <span
                      style={{
                        color: "rgba(201,169,110,0.45)",
                        fontSize: "6px",
                        flexShrink: 0,
                      }}
                    >
                      ◆
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom edge: thin progress bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px z-20"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            id="hero-progress"
            className="h-full origin-left"
            style={{
              background: "linear-gradient(90deg, #a8854f, #c9a96e, #f97316)",
              transform: "scaleX(0)",
              transition: "none",
            }}
          />
        </div>
      </div>
    </>
  );
}
