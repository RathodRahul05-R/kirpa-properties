"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

interface PreloaderProps {
  progress: number;
  isComplete: boolean;
  onDone: () => void;
}

export function Preloader({ progress, isComplete, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [displayPercent, setDisplayPercent] = useState(0);

  // Smoothly interpolate percentage counter
  useEffect(() => {
    let animId: number;
    const target = isComplete ? 100 : Math.min(99, Math.round(progress * 100));

    const updateCounter = () => {
      setDisplayPercent((prev) => {
        if (prev < target) {
          const step = Math.max(1, Math.ceil((target - prev) * 0.15));
          return Math.min(target, prev + step);
        }
        return prev;
      });
      animId = requestAnimationFrame(updateCounter);
    };

    animId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animId);
  }, [progress, isComplete]);

  // Logo entrance animation
  useEffect(() => {
    gsap.fromTo(
      ".pl-content",
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.1 }
    );
  }, []);

  // Bar progress scaling
  useEffect(() => {
    if (barRef.current) {
      const scaleVal = isComplete ? 1 : Math.max(0.05, progress);
      barRef.current.style.transform = `scaleX(${scaleVal})`;
    }
  }, [progress, isComplete]);

  // Hard safety fallback timeout (max 2.5 seconds) ensuring UI always unlocks
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      onDone();
    }, 2500);

    return () => clearTimeout(safetyTimer);
  }, [onDone]);

  // Complete & smooth curtain lift animation
  useEffect(() => {
    if (!isComplete) return;

    // Small delay so 100% is visible for a moment
    const timeout = setTimeout(() => {
      gsap.timeline({ onComplete: onDone })
        .to(barRef.current, { scaleX: 1, duration: 0.25 })
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: "power3.inOut",
        });
    }, 350);

    return () => clearTimeout(timeout);
  }, [isComplete, onDone]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden bg-black text-white select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[360px] h-[360px] rounded-full bg-[#f97316]/10 blur-[90px] animate-pulse" />
      </div>

      <div className="pl-content relative z-10 flex flex-col items-center">
        {/* Kirpa Logo with gentle ambient star halo */}
        <div className="relative flex items-center justify-center mb-8">
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 blur-md pointer-events-none animate-pulse" />
          <Image
            src="/images/kirpa-logo-white.png"
            alt="Kirpa"
            width={320}
            height={100}
            priority
            style={{ width: "auto", height: "auto" }}
            className="w-52 sm:w-64 md:w-80 max-h-24 object-contain drop-shadow-[0_8px_24px_rgba(255,255,255,0.15)]"
          />
        </div>

        {/* Dynamic Percentage Counter */}
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <span className="font-mono text-xs sm:text-[13px] font-semibold tracking-widest text-[#d4b882]">
            {String(displayPercent).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] sm:text-xs text-[#a8854f]">%</span>
        </div>

        {/* Animated Scrolling Shimmer Progress Bar */}
        <div
          className="relative overflow-hidden rounded-full"
          style={{
            width: "220px",
            height: "2px",
            background: "rgba(255,255,255,0.12)",
          }}
        >
          {/* Active fill */}
          <div
            ref={barRef}
            className="absolute inset-0 origin-left rounded-full transition-transform duration-300 ease-out"
            style={{
              background: "linear-gradient(90deg, #9e7a45 0%, #c9a96e 50%, #f5e6c8 100%)",
              transform: "scaleX(0.05)",
            }}
          />

          {/* Continuous scrolling light shimmer wave */}
          <div
            className="absolute inset-0 pointer-events-none animate-shimmer"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)",
              width: "50%",
            }}
          />
        </div>

        {/* Tagline */}
        <p
          className="mt-6 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-white/50 text-center"
        >
          Dubai Real Estate · Curated Advisory
        </p>
      </div>

      {/* Shimmer animation keyframe */}
      <style jsx>{`
        @keyframes shimmerLine {
          0% {
            transform: translateX(-150%);
          }
          100% {
            transform: translateX(350%);
          }
        }
        .animate-shimmer {
          animation: shimmerLine 1.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
