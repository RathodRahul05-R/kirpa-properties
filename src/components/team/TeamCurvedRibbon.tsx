"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS, type TeamMember } from "@/data/teamData";

/**
 * Continuous panoramic auto-scrolling leadership ribbon matching the user's reference.
 * Features an infinite seamless marquee with an amphitheater 3D curve (middle dips down,
 * outer cards tilt inward), hover-to-pause, and click-to-view details modal.
 */
export function TeamCurvedRibbon() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number>(0);
  const scrollPosRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);

  // Triple the list to ensure endless loop on wide displays
  const repeatedMembers = [...TEAM_MEMBERS, ...TEAM_MEMBERS, ...TEAM_MEMBERS];

  // Silky-smooth auto-scroll loop with continuous 3D panoramic curvature
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let lastTime = performance.now();
    const speed = 0.75; // Smooth cinematic velocity (~45px/sec)

    const animate = (time: number) => {
      const delta = Math.min((time - lastTime) / 16.666, 2.5);
      lastTime = time;

      if (!isHoveredRef.current) {
        scrollPosRef.current += speed * delta;
        const oneThird = track.scrollWidth / 3;
        if (scrollPosRef.current >= oneThird * 2) {
          scrollPosRef.current -= oneThird;
        }
        track.scrollLeft = scrollPosRef.current;
      }

      // Compute dynamic amphitheater curve for visible cards
      const centerX = window.innerWidth / 2;
      const maxDist = Math.max(window.innerWidth * 0.62, 550);
      const cards = track.querySelectorAll<HTMLElement>(".team-curve-card");

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.right < -80 || rect.left > window.innerWidth + 80) return;

        const cardCenterX = rect.left + rect.width / 2;
        const diff = cardCenterX - centerX;
        const factor = Math.max(-1.15, Math.min(1.15, diff / maxDist));

        // Curvature math matching reference:
        // Center dips down smoothly, outer cards rise and tilt slightly inward
        const curveY = (1 - factor * factor) * 26;
        const rotateZ = factor * 4.2;
        const scale = 1 - Math.abs(factor) * 0.04;

        card.style.transform = `translateY(${curveY}px) rotate(${rotateZ}deg) scale(${scale})`;
      });

      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const handlePointerEnter = useCallback(() => {
    isHoveredRef.current = true;
  }, []);

  const handlePointerLeave = useCallback(() => {
    isHoveredRef.current = false;
  }, []);

  const handleTrackScroll = useCallback(() => {
    if (trackRef.current && isHoveredRef.current) {
      scrollPosRef.current = trackRef.current.scrollLeft;
    }
  }, []);

  return (
    <section className="relative w-full bg-[#fbfbff] text-[#0f172a] pt-24 md:pt-32 pb-24 md:pb-32 overflow-hidden border-b border-slate-200/80">
      {/* Background Subtle Blueprint Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99, 102, 241, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top Header matching reference */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-14 mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            {/* Pill: ● LEADERSHIP */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#0052cc] animate-pulse" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#0052cc]">
                LEADERSHIP
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#0a2540] tracking-tight leading-[1.12]">
              The people{" "}
              <span className="text-[#0052cc]">
                behind Kirpa.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Directors, sales leaders and investment consultants driving acquisitions, off-plan allocations, and portfolio growth across Dubai.
            </p>
          </div>

          {/* Action button matching the reference */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0052cc] hover:bg-[#0747a6] text-white font-sans text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Connect with Team</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#0052cc] flex items-center justify-center font-bold text-xs">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Auto-Scrolling Panoramic Ribbon Track ── */}
      <div
        className="relative w-full overflow-hidden py-10"
        style={{ touchAction: "pan-y" }}
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        onTouchStart={handlePointerEnter}
        onTouchEnd={handlePointerLeave}
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="flex gap-7 sm:gap-9 md:gap-11 overflow-x-auto no-scrollbar scroll-smooth px-6 select-none"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            willChange: "scroll-position",
          }}
        >
          {repeatedMembers.map((member, idx) => (
            <div
              key={`${member.id}-${idx}`}
              onClick={() => setSelectedMember(member)}
              className="team-curve-card flex-shrink-0 w-[220px] sm:w-[250px] md:w-[270px] cursor-pointer transition-shadow duration-300 group"
              style={{
                willChange: "transform",
                transition: "transform 0.1s ease-out, box-shadow 0.3s ease",
              }}
            >
              {/* Photo Card with rounded corners matching reference */}
              <div className="relative w-full aspect-[9/12] rounded-3xl overflow-hidden bg-slate-100 shadow-[0_12px_32px_rgba(15,23,42,0.12)] border border-slate-200/90 group-hover:shadow-[0_20px_48px_rgba(0,82,204,0.22)] group-hover:border-blue-400 transition-all duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 250px, 280px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top quick tag */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#0052cc] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                    View Bio ↗
                  </span>
                </div>
              </div>

              {/* Name & Role beneath card matching reference */}
              <div className="mt-4 text-center px-1">
                <h3 className="font-sans text-sm sm:text-base font-bold text-[#0a2540] group-hover:text-[#0052cc] transition-colors line-clamp-1">
                  {member.name}
                </h3>
                <p className="mt-0.5 font-sans text-xs sm:text-[12.5px] font-medium text-slate-500 group-hover:text-slate-700 transition-colors line-clamp-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Interactive Member Bio Modal ── */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-9 shadow-2xl border border-slate-200 overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedMember(null)}
              aria-label="Close dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-base transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* Photo on left */}
              <div className="sm:col-span-5 relative aspect-[9/12] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-md">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>

              {/* Details on right */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0052cc] font-sans text-[10px] font-bold uppercase tracking-wider">
                    {selectedMember.role}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0a2540] mt-2">
                    {selectedMember.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-400 font-semibold uppercase tracking-widest mt-0.5">
                    Kirpa Properties · Dubai
                  </p>
                </div>

                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  {selectedMember.bio}
                </p>

                {/* Capability tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedMember.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-sans text-[11px] font-medium"
                    >
                      ✦ {tag}
                    </span>
                  ))}
                </div>

                {/* WhatsApp Consultation Action */}
                <div className="pt-2">
                  <a
                    href={`https://wa.me/918088905957?text=${encodeURIComponent(
                      `Hello ${selectedMember.name}, I would like to consult regarding Dubai real estate opportunities with Kirpa Properties.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0052cc] hover:bg-[#0747a6] text-white font-sans text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                  >
                    <span>Connect on WhatsApp</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
