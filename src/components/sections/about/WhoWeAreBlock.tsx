"use client";

import { motion } from "framer-motion";
import { ABOUT_INTRO, WHO_WE_ARE } from "./aboutData";
import { SectionHeader } from "./SectionHeader";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

/** Intro statement and concise "Who We Are" specialist positioning block. */
export function WhoWeAreBlock() {
  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      {/* Left column: Hero statement & interactive asset-class pills */}
      <div className="lg:col-span-5">
        <SectionHeader
          eyebrow={ABOUT_INTRO.eyebrow}
          title={
            <>
              {ABOUT_INTRO.headlineLead}
              <br />
              <em className="italic" style={{ color: "#c9a96e" }}>
                {ABOUT_INTRO.headlineAccent}
              </em>
            </>
          }
        />

        <motion.div
          className="mt-7 h-px w-20 bg-gold"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EXPO_EASE, delay: 0.1 }}
        />

        <motion.p
          className="font-sans text-white/80 text-[15px] leading-[1.8] mt-6 max-w-md"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EXPO_EASE, delay: 0.15 }}
        >
          {ABOUT_INTRO.summary}
        </motion.p>

        {/* Interactive asset-class pills */}
        <motion.div
          className="flex flex-wrap gap-2.5 mt-7"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EXPO_EASE, delay: 0.22 }}
        >
          {WHO_WE_ARE.assetClasses.map((asset) => (
            <motion.span
              key={asset}
              whileHover={{ y: -3, scale: 1.03 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group inline-flex items-center gap-2 font-sans text-[10px] uppercase text-ivory-300 border border-white/[0.14] bg-white/[0.03] px-3.5 py-2 rounded-full cursor-default transition-all duration-300 hover:border-gold/60 hover:bg-gold/[0.1] hover:text-white hover:shadow-[0_8px_24px_rgba(201,169,110,0.14)]"
              style={{ letterSpacing: "0.14em" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60 transition-transform duration-300 group-hover:scale-125 group-hover:bg-gold" />
              {asset}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Right column: Concise "Who We Are" card with elevated hover polish */}
      <motion.div
        className="lg:col-span-7 group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.025] p-8 md:p-11 transition-all duration-500 hover:border-gold/45 hover:bg-white/[0.045] hover:shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_40px_rgba(201,169,110,0.08)]"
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
        {/* Ambient radial highlight on hover */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 mb-5">
            <p
              className="font-sans text-gold text-[10px] uppercase"
              style={{ letterSpacing: "0.26em" }}
            >
              {WHO_WE_ARE.eyebrow}
            </p>
            <span className="h-px flex-1 bg-white/[0.1] transition-colors duration-500 group-hover:bg-gold/35" />
          </div>

          <h3 className="font-serif text-white text-2xl md:text-3xl leading-snug mb-5 transition-colors duration-300 group-hover:text-ivory">
            {WHO_WE_ARE.heading}
          </h3>

          <div className="space-y-4">
            {WHO_WE_ARE.paragraphs.map((paragraph, index) => (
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

          {/* HQ badge footer */}
          <div className="mt-7 pt-5 border-t border-white/[0.1] transition-colors duration-500 group-hover:border-gold/25 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_rgba(201,169,110,0.8)]" />
              <p className="font-sans text-ivory-300 text-[13px] leading-relaxed">
                {WHO_WE_ARE.headquartersNote}
              </p>
            </div>
            <span className="hidden sm:inline-block font-sans text-gold/50 text-xs transition-all duration-300 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
