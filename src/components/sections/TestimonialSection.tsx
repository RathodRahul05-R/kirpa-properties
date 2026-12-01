"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useImageSequence } from "@/hooks/useImageSequence";
import { frameSrc3, clamp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 114;
const SCROLL_MULTIPLIER = 5;

const QUOTE_WORDS = [
  "“Kirpa",
  "didn't",
  "build",
  "us",
  "a",
  "house.",
  "They",
  "gave",
  "us",
  "a",
  "place",
  "the",
  "family",
  "will",
  "fight",
  "over",
  "for",
  "generations.”",
];

interface Props {
  prevReady: boolean;
  onReady?: () => void;
}

export function TestimonialSection({ prevReady, onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const dividerRef = useRef<HTMLDivElement>(null);
  const authorRef = useRef<HTMLDivElement>(null);

  const { isLoaded, drawFrame } = useImageSequence(canvasRef, FRAME_COUNT, frameSrc3);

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

  useEffect(() => {
    if (!prevReady || !isLoaded) return;
    const container = containerRef.current;
    if (!container) return;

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
          drawFrame(clamp(Math.round(p * (FRAME_COUNT - 1)), 0, FRAME_COUNT - 1));
          if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

          // ── Real-time Scroll Reading Animation ──
          // Words illuminate progressively between p = 0.05 and p = 0.72
          const readProgress = Math.max(0, Math.min(1, (p - 0.04) / 0.68));
          const activeWordIndex = Math.floor(readProgress * QUOTE_WORDS.length);

          wordsRef.current.forEach((wordEl, idx) => {
            if (!wordEl) return;
            if (idx <= activeWordIndex && readProgress > 0) {
              const isCurrent = idx === activeWordIndex && readProgress < 0.98;
              wordEl.style.opacity = "1";
              wordEl.style.color = isCurrent
                ? "#f97316"
                : idx >= 6
                ? "#fdf2d8"
                : "#ffffff";
              wordEl.style.textShadow = isCurrent
                ? "0 0 18px rgba(249,115,22,0.8)"
                : "0 0 12px rgba(255,255,255,0.25)";
              wordEl.style.transform = isCurrent ? "scale(1.06)" : "scale(1)";
            } else {
              wordEl.style.opacity = "0.24";
              wordEl.style.color = "rgba(255, 255, 255, 0.45)";
              wordEl.style.textShadow = "none";
              wordEl.style.transform = "scale(1)";
            }
          });

          // Divider expands once words are mostly read
          if (dividerRef.current) {
            const divProgress = Math.max(0, Math.min(1, (p - 0.68) / 0.14));
            dividerRef.current.style.transform = `scaleX(${divProgress})`;
            dividerRef.current.style.opacity = String(divProgress);
          }

          // Author attribution reveals right after
          if (authorRef.current) {
            const authorProgress = Math.max(0, Math.min(1, (p - 0.72) / 0.22));
            authorRef.current.style.opacity = String(authorProgress);
            authorRef.current.style.transform = `translateY(${(1 - authorProgress) * 12}px)`;
          }
        },
      });
      ScrollTrigger.refresh();
      onReady?.();
    }, container);

    return () => ctx.revert();
  }, [prevReady, isLoaded, drawFrame, onReady]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[100vh] overflow-hidden bg-charcoal"
      style={{ height: "100dvh", minHeight: "100vh" }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full"
        aria-hidden="true"
      />

      {/* Vignettes for optimal downside text contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,9,0.4) 0%, transparent 35%, rgba(10,10,9,0.72) 70%, rgba(10,10,9,0.95) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(10,10,9,0.6) 100%)",
        }}
      />

      {/* Section label */}
      <div className="absolute top-20 left-8 md:left-14 z-10 pointer-events-none">
        <p
          className="font-sans text-white/45 text-[9px] uppercase tracking-[0.28em]"
        >
          Client Words
        </p>
      </div>

      {/* Giant subtle watermark quote mark */}
      <span
        className="absolute left-8 md:left-14 top-24 font-serif text-white/[0.04] select-none pointer-events-none leading-none z-10"
        style={{ fontSize: "clamp(8rem, 18vw, 22rem)", lineHeight: 0.8 }}
        aria-hidden
      >
        “
      </span>

      {/* Downside Testimonial & Scrolling Reading Animation */}
      <div className="absolute bottom-14 md:bottom-20 inset-x-0 z-20 flex flex-col items-center justify-end px-6 sm:px-10 md:px-16 lg:px-24 text-center pointer-events-none">
        <blockquote
          className="font-serif max-w-4xl tracking-tight select-none drop-shadow-lg"
          style={{
            fontSize: "clamp(1.35rem, 2.5vw, 2.6rem)",
            lineHeight: 1.35,
          }}
        >
          {QUOTE_WORDS.map((word, i) => (
            <span
              key={i}
              ref={(el) => {
                wordsRef.current[i] = el;
              }}
              className="inline-block transition-all duration-150 mr-[0.28em]"
              style={{
                opacity: 0.24,
                color: "rgba(255, 255, 255, 0.45)",
                fontStyle: i >= 6 ? "italic" : "normal",
                willChange: "opacity, color, transform",
              }}
            >
              {word}
            </span>
          ))}
        </blockquote>

        {/* Gold divider line */}
        <div
          ref={dividerRef}
          className="mt-5 h-[1.5px] w-14 origin-center mx-auto transition-transform duration-200"
          style={{
            background:
              "linear-gradient(90deg, transparent, #c9a96e, transparent)",
            transform: "scaleX(0)",
            opacity: 0,
          }}
        />

        {/* Author attribution */}
        <div
          ref={authorRef}
          className="mt-3.5 flex flex-col items-center transition-all duration-200"
          style={{ opacity: 0, transform: "translateY(12px)" }}
        >
          <p className="font-sans text-white text-[14px] md:text-[15px] font-semibold tracking-wide drop-shadow-md">
            James &amp; Catherine Whitmore
          </p>
          <p className="font-sans text-[#c9a96e] text-[10.5px] md:text-[11.5px] font-medium mt-1 tracking-widest uppercase drop-shadow-sm">
            Cape Kirpa, Malibu — 2023
          </p>
        </div>
      </div>

      {/* Bottom ticker */}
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
                { text: "Free Consultation", accent: true },
                { text: "Beachfront Residences", accent: false },
                { text: "Dubai Real Estate", accent: false },
                { text: "Private Client Advisory", accent: true },
                { text: "Book A Site Visit", accent: true },
                { text: "Luxury Living", accent: false },
                { text: "Strategic Portfolios", accent: false },
                { text: "High Yield Assets", accent: true },
              ].map((item, j) => (
                <span key={`${copy}-${j}`} className="flex items-center">
                  <span
                    className="font-sans whitespace-nowrap px-7 text-[10px] uppercase"
                    style={{
                      letterSpacing: "0.22em",
                      color: item.accent ? "#c9a96e" : "rgba(255,255,255,0.55)",
                      fontWeight: item.accent ? 500 : 400,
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

      {/* Progress bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-20"
        style={{ background: "rgba(255,255,255,0.06)" }}
      >
        <div
          ref={barRef}
          className="h-full origin-left"
          style={{
            background: "linear-gradient(90deg, #c9a96e, #f97316)",
            transform: "scaleX(0)",
            transition: "none",
          }}
        />
      </div>
    </div>
  );
}
