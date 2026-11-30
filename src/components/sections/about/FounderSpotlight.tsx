"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FOUNDER, FOUNDER_STATS } from "./aboutData";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  decimals: number;
}

/** Smoothly counts from zero to the target metric when scrolled into view. */
function AnimatedCounter({ target, suffix, decimals }: AnimatedCounterProps) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(parseFloat((target * ease).toFixed(decimals)));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

/** Executive spotlight for Founder & CEO Vijay Ram Illa. */
export function FounderSpotlight() {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.025] p-8 md:p-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center transition-all duration-500 hover:border-gold/45 hover:bg-white/[0.04] hover:shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_40px_rgba(201,169,110,0.08)]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EXPO_EASE }}
    >
      {/* Subtle top gold hairline accent on hover */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.85) 50%, transparent 100%)",
        }}
      />

      {/* Left: Founder circular portrait card */}
      <div className="lg:col-span-4 rounded-xl border border-white/[0.12] bg-charcoal p-8 flex flex-col items-center text-center justify-between transition-colors duration-500 group-hover:border-gold/30">
        <div className="relative flex flex-col items-center mt-2 mb-6">
          {/* Gold gradient ring around circular portrait */}
          <div
            className="w-44 h-44 rounded-full p-[2.5px] shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_0_32px_rgba(201,169,110,0.28)]"
            style={{
              background:
                "linear-gradient(135deg, #f3e0b5 0%, #c9a96e 45%, #8f6f3c 100%)",
            }}
          >
            <div className="relative w-full h-full rounded-full overflow-hidden bg-charcoal">
              <Image
                src={FOUNDER.image}
                alt={FOUNDER.attribution}
                fill
                sizes="176px"
                loading="eager"
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Overlapping Founder & CEO badge */}
          <span
            className="-mt-3.5 relative z-10 inline-flex items-center px-4 py-1 rounded-full bg-charcoal border border-gold/50 font-sans text-gold text-[10px] font-medium uppercase shadow-md transition-all duration-300 group-hover:border-gold group-hover:bg-black"
            style={{ letterSpacing: "0.22em" }}
          >
            {FOUNDER.role}
          </span>
        </div>

        <div className="w-full pt-5 border-t border-white/[0.1] transition-colors duration-500 group-hover:border-gold/25">
          <p className="font-serif text-white text-xl">{FOUNDER.name}</p>
          <p
            className="font-sans text-white/55 text-[11px] uppercase mt-1.5"
            style={{ letterSpacing: "0.14em" }}
          >
            {FOUNDER.attribution}
          </p>
        </div>
      </div>

      {/* Right: Founder narrative + animated metrics beneath content */}
      <div className="lg:col-span-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-6 h-px bg-gold transition-all duration-300 group-hover:w-10" />
          <p
            className="font-sans text-gold text-[10px] uppercase"
            style={{ letterSpacing: "0.28em" }}
          >
            {FOUNDER.eyebrow}
          </p>
        </div>

        <h3
          className="font-serif text-white mb-5"
          style={{ fontSize: "clamp(2rem, 3.4vw, 3.25rem)", lineHeight: 1.1 }}
        >
          {FOUNDER.name}
        </h3>

        <div className="space-y-4 max-w-2xl">
          {FOUNDER.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`font-sans text-[14px] md:text-[15px] leading-[1.8] transition-colors duration-300 ${
                index === 0
                  ? "text-white/80 group-hover:text-white/90"
                  : "text-white/65 group-hover:text-white/75"
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* 4-column animated key metrics directly under the bio content */}
        <div className="mt-8 pt-6 border-t border-white/[0.1] transition-colors duration-500 group-hover:border-gold/25 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FOUNDER_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group/stat relative overflow-hidden rounded-xl border border-white/[0.1] bg-black/40 px-4 py-4 text-left cursor-default transition-all duration-300 hover:border-gold/55 hover:bg-gold/[0.08] hover:shadow-[0_12px_28px_rgba(201,169,110,0.14)]"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.85) 50%, transparent 100%)",
                }}
              />
              <p className="font-serif text-white text-2xl md:text-[1.85rem] leading-none transition-colors duration-300 group-hover/stat:text-gold-light">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <div className="w-5 h-px bg-gold/60 my-2.5 transition-all duration-300 group-hover/stat:w-9 group-hover/stat:bg-gold" />
              <p
                className="font-sans text-white/60 text-[10px] uppercase leading-snug transition-colors duration-300 group-hover/stat:text-white/90"
                style={{ letterSpacing: "0.14em" }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
