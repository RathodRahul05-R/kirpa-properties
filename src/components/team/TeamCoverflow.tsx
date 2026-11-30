"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TEAM_MEMBERS, type TeamMember } from "@/data/teamData";

/**
 * 3D Coverflow carousel matching the user's reference demo (Autofy.ai leadership showcase).
 * Features 3D stacked depth, left/right navigation arrows, card click-to-center,
 * and dynamic active member details with gradient lines and capability pills.
 */
export function TeamCoverflow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = TEAM_MEMBERS.length;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  const activeMember: TeamMember = TEAM_MEMBERS[currentIndex];

  // Helper to calculate circular offset (-total/2 to +total/2)
  const getOffset = (index: number) => {
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative w-full bg-[#fcfbfe] text-[#0f172a] pt-28 md:pt-36 pb-20 md:pb-28 px-4 sm:px-6 md:px-12 overflow-hidden">
      {/* Background Subtle Blueprint Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(147, 51, 234, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(147, 51, 234, 0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient Top Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.25) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 80%)",
        }}
      />

      {/* Giant Background Watermark "OUR TEAM" */}
      <div className="absolute top-16 md:top-20 inset-x-0 flex justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-sans font-black tracking-[0.22em] text-transparent uppercase opacity-30"
          style={{
            fontSize: "clamp(5rem, 15vw, 13rem)",
            WebkitTextStroke: "1.5px rgba(168, 85, 247, 0.35)",
            background:
              "linear-gradient(180deg, rgba(192, 132, 252, 0.4) 0%, rgba(233, 213, 255, 0.05) 100%)",
            WebkitBackgroundClip: "text",
            lineHeight: 0.9,
          }}
          aria-hidden
        >
          OUR TEAM
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Top Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-300 bg-sky-50/80 backdrop-blur-sm mb-4 shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-sky-800">
            THE PEOPLE BEHIND KIRPA PROPERTIES
          </span>
        </motion.div>

        {/* Main Header */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-slate-900 tracking-tight leading-tight max-w-3xl"
        >
          Meet the{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 via-indigo-600 to-purple-600">
            Founders & Leaders
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-3.5 font-sans text-sm sm:text-base text-slate-600 max-w-xl"
        >
          Click or use arrows to navigate through our leadership & investment advisory team.
        </motion.p>

        {/* ── 3D Coverflow Stage with Left / Right Buttons ── */}
        <div className="relative w-full max-w-5xl h-[380px] sm:h-[440px] md:h-[480px] mt-10 md:mt-14 flex items-center justify-center">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Team Member"
            className="absolute left-2 sm:left-4 md:left-8 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#9333ea] hover:bg-[#7e22ce] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(147,51,234,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Team Member"
            className="absolute right-2 sm:right-4 md:right-8 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#1e1b4b] hover:bg-[#312e81] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(30,27,75,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* 3D Stack of Cards */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {TEAM_MEMBERS.map((member, index) => {
              const offset = getOffset(index);
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              // Calculate 3D transforms based on offset
              const xTranslation =
                offset === 0
                  ? 0
                  : offset === 1
                  ? 180
                  : offset === -1
                  ? -180
                  : offset === 2
                  ? 320
                  : -320;

              const scale = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.84 : 0.7;
              const zIndex = 30 - Math.abs(offset) * 10;
              const opacity = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.35;
              const rotateY = offset === 0 ? 0 : offset > 0 ? -16 : 16;
              const grayscale = offset === 0 ? "grayscale(0%)" : "grayscale(85%)";

              return (
                <motion.div
                  key={member.id}
                  onClick={() => setCurrentIndex(index)}
                  animate={{
                    x: xTranslation,
                    scale,
                    rotateY,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                  }}
                  className={`absolute w-[240px] sm:w-[280px] md:w-[320px] aspect-[9/12] rounded-3xl overflow-hidden cursor-pointer transition-shadow duration-300 ${
                    isCenter
                      ? "ring-4 ring-purple-500/50 shadow-[0_25px_60px_rgba(147,51,234,0.28)]"
                      : "shadow-lg hover:opacity-90"
                  }`}
                  style={{
                    filter: grayscale,
                    background: "#ffffff",
                  }}
                >
                  <div className="relative w-full h-full bg-slate-100">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      priority={isCenter}
                      sizes="(max-width: 768px) 280px, 340px"
                      className="object-cover object-top"
                    />

                    {/* Gradient overlay on bottom */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(15, 23, 42, 0.45) 0%, transparent 40%)",
                      }}
                    />

                    {/* Quick pill tag inside card */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-semibold text-white tracking-wider uppercase">
                        {member.role.split(" - ")[0]}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Active Member Details Below the Coverflow ── */}
        <div className="mt-8 md:mt-10 max-w-3xl w-full flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMember.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center text-center w-full"
            >
              {/* Name with Decorative Purple Lines and Diamond */}
              <div className="flex items-center justify-center gap-3 w-full">
                <span className="h-[1.5px] w-12 sm:w-20 md:w-28 bg-gradient-to-r from-transparent via-purple-300 to-purple-600 rounded-full" />
                <span className="text-purple-600 text-xs select-none">◆</span>
                <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {activeMember.name}
                </h2>
                <span className="text-purple-600 text-xs select-none">◆</span>
                <span className="h-[1.5px] w-12 sm:w-20 md:w-28 bg-gradient-to-l from-transparent via-purple-300 to-purple-600 rounded-full" />
              </div>

              {/* Designation Badge */}
              <p className="mt-2 font-sans text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-indigo-600">
                {activeMember.role}
              </p>

              {/* Bio Narrative */}
              <p className="mt-4 font-sans text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                {activeMember.bio}
              </p>

              {/* Capability & Focus Pills with Sparkles */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-6">
                {activeMember.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-purple-200/80 bg-purple-50/70 text-purple-800 text-xs font-semibold tracking-wide shadow-xs transition-all duration-200 hover:bg-purple-100 hover:border-purple-300"
                  >
                    <span className="text-purple-600 text-xs">✦</span>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Direct Consultation / Contact Quick Link */}
              <div className="mt-7 flex items-center gap-3">
                <a
                  href={`https://wa.me/918088905957?text=${encodeURIComponent(
                    `Hello ${activeMember.name}, I would like to consult regarding Dubai real estate opportunities.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-purple-700 text-white font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span>Connect with {activeMember.name.split(" ")[0]}</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
