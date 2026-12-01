"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS, type TeamMember } from "@/data/teamData";

// Repeating ticker items specified by the user
const TICKER_ITEMS = [
  "BUILD QUALITY",
  "OUR WORK",
  "EXPERIENCE",
  "PROJECTS",
  "OUR TEAM",
  "TRANSPARENT ADVISORY",
  "OFF-PLAN INVESTMENTS",
  "DUBAI REAL ESTATE",
  "STRATEGIC PORTFOLIOS",
  "GLOBAL DIASPORA",
];

/**
 * Premium 3D Team Carousel matching the user's reference design and motion specs:
 * 1. Continuous, infinite horizontal movement from right to left via requestAnimationFrame.
 * 2. 3D curved amphitheater gallery arrangement (cards at center are prominent & larger,
 *    cards moving toward edges gradually change perspective, scale, translateY, translateZ and rotateY).
 * 3. Profile names and designations move together with cards in 3D space.
 * 4. Header (title, subtitle, CTA button) remains stationary.
 * 5. Dark navy-blue moving information bar at the bottom with repeating items & dots.
 * 6. Interactive click-to-view bio modal & drag/touch swipe support.
 */
export function Team3DCarousel() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number>(0);
  const scrollOffsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // 2 sets of team members = 20 cards on track, guaranteeing seamless looping on any viewport
  const items = [...TEAM_MEMBERS, ...TEAM_MEMBERS];
  const count = items.length;

  // Render loop using requestAnimationFrame for 60/120fps fluid 3D transforms
  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const delta = Math.min((time - lastTimeRef.current) / 16.666, 2.5);
      lastTimeRef.current = time;

      const container = containerRef.current;
      if (!container) {
        rafIdRef.current = requestAnimationFrame(animate);
        return;
      }

      // Responsive card spacing and dimensions
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      const cardSpacing = isMobile ? 240 : isTablet ? 275 : 310;
      const totalTrackLength = count * cardSpacing;

      // Advance scroll offset if not paused by hover or drag
      if (!isHoveredRef.current && !isDraggingRef.current && !prefersReducedMotion) {
        const speed = isMobile ? 0.85 : 0.95; // Smooth cinematic velocity (~55px/sec)
        scrollOffsetRef.current = (scrollOffsetRef.current + speed * delta) % totalTrackLength;
      }

      const stageWidth = container.clientWidth || window.innerWidth;
      const centerX = stageWidth / 2;
      const maxDistance = stageWidth * 0.58;

      const cardElements = container.querySelectorAll<HTMLElement>(".team-3d-card-wrapper");

      cardElements.forEach((cardEl, idx) => {
        // Compute circular distance from current scroll offset
        const naturalX = idx * cardSpacing;
        let diff = naturalX - scrollOffsetRef.current;

        // Wrap diff into [-totalTrackLength / 2, totalTrackLength / 2]
        while (diff > totalTrackLength / 2) diff -= totalTrackLength;
        while (diff < -totalTrackLength / 2) diff += totalTrackLength;

        // Normalized offset: -1 at left edge, 0 at center, +1 at right edge
        const u = diff / maxDistance;

        // Hide cards that are completely off screen
        if (Math.abs(u) > 1.35) {
          cardEl.style.opacity = "0";
          cardEl.style.pointerEvents = "none";
          return;
        }

        // Center prominence: cards near center are larger & pushed forward
        const absU = Math.abs(u);
        const scale = 1.06 - Math.pow(absU, 1.25) * 0.22; // Center: 1.06, Edges: ~0.84
        const translateZ = (1 - Math.pow(Math.min(absU, 1), 1.4)) * 75; // Center pushes +75px towards viewer

        // 3D curved gallery arrangement (concave amphitheater curve matching screenshot)
        // Middle cards dip down smoothly along curve, edges rise
        const curveY = (1 - u * u) * 28;

        // Subtle realistic Y-axis rotation (cards on right tilt left inward, cards on left tilt right inward)
        const rotateY = -u * 17;

        // Subtle Z tilt matching the curved lens arc
        const rotateZ = u * 3.5;

        // Smooth edge fade
        const opacity = absU > 1.15 ? Math.max(0, 1 - (absU - 1.15) / 0.2) : 1;

        // Z-Index hierarchy: center cards are on top of edge cards
        const zIndex = Math.round((1 - Math.min(absU, 1)) * 50) + 10;

        // Absolute horizontal position
        const posX = centerX + diff - (cardEl.offsetWidth / 2);

        cardEl.style.transform = `translate3d(${posX}px, ${curveY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
        cardEl.style.zIndex = `${zIndex}`;
        cardEl.style.opacity = `${opacity}`;
        cardEl.style.pointerEvents = opacity > 0.3 ? "auto" : "none";
      });

      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [count]);

  // Pointer drag/swipe interaction handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = e.clientX;
    const isMobile = window.innerWidth < 640;
    const cardSpacing = isMobile ? 240 : 310;
    const totalTrackLength = count * cardSpacing;

    scrollOffsetRef.current = (scrollOffsetRef.current - deltaX + totalTrackLength) % totalTrackLength;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="relative w-full bg-white text-[#0f172a] overflow-hidden pt-16 md:pt-24 border-t border-slate-100">
      {/* ── Stationary Section Header (Heading, Subtitle, CTA) ── */}
      <div className="relative z-30 max-w-screen-xl mx-auto px-6 md:px-14 mb-10 md:mb-14">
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
            <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#0a2540] tracking-tight leading-[1.12]">
              The people behind{" "}
              <span className="text-[#ff6535]">
                Kirpa.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-3 font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Directors, project leads and investment consultants driving delivery across Kirpa Properties.
            </p>
          </div>

          {/* CTA button: Meet the full team → */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0052cc] hover:bg-[#0747a6] text-white font-sans text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Meet the full team</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#0052cc] flex items-center justify-center font-bold text-xs">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── 3D Horizontal Team Carousel Stage ── */}
      <div
        className="relative w-full h-[440px] sm:h-[480px] md:h-[530px] overflow-hidden select-none cursor-grab active:cursor-grabbing"
        onMouseEnter={() => { isHoveredRef.current = true; }}
        onMouseLeave={() => { isHoveredRef.current = false; }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          perspective: "1200px",
          perspectiveOrigin: "50% 45%",
          touchAction: "pan-y",
        }}
      >
        {/* Soft edge fade masks on left and right */}
        <div
          className="pointer-events-none absolute top-0 left-0 bottom-0 w-16 sm:w-28 md:w-40 z-20"
          style={{
            background: "linear-gradient(to right, rgba(255,255,255,0.95) 0%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-16 sm:w-28 md:w-40 z-20"
          style={{
            background: "linear-gradient(to left, rgba(255,255,255,0.95) 0%, transparent 100%)",
          }}
        />

        {/* 3D Track Container */}
        <div
          ref={containerRef}
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {items.map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMember(member);
              }}
              className="team-3d-card-wrapper absolute top-6 sm:top-8 w-[210px] sm:w-[240px] md:w-[265px] flex flex-col items-center group cursor-pointer transition-shadow duration-300"
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              {/* Portrait Photo Card */}
              <div
                className="relative w-full aspect-[9/12] rounded-3xl overflow-hidden bg-white shadow-[0_16px_36px_rgba(15,23,42,0.14)] border border-slate-200/90 group-hover:border-[#0052cc] group-hover:shadow-[0_24px_50px_rgba(0,82,204,0.25)] transition-all duration-300"
                style={{
                  backfaceVisibility: "hidden",
                }}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 240px, 270px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  priority={index < 5}
                />

                {/* Subtle vignette on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Quick Bio Pill Badge on Hover */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#0052cc] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                    View Profile ↗
                  </span>
                </div>
              </div>

              {/* Name & Designation beneath card (moves together in 3D space) */}
              <div className="mt-4 text-center px-1 w-full">
                <h4 className="font-sans text-sm sm:text-base font-bold text-[#0a2540] group-hover:text-[#0052cc] transition-colors line-clamp-1">
                  {member.name}
                </h4>
                <p className="mt-0.5 font-sans text-xs sm:text-[12.5px] font-medium text-slate-500 group-hover:text-slate-700 transition-colors line-clamp-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Moving Information Bar (Continuous infinite scrolling ticker) ── */}
      <div className="relative w-full overflow-hidden bg-[#061938] py-4 border-t border-[#0d2a5c] z-30">
        <div
          className="flex items-center whitespace-nowrap select-none"
          style={{
            animation: "hero-ticker 32s linear infinite",
            width: "max-content",
          }}
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex items-center">
              {TICKER_ITEMS.map((item, itemIndex) => (
                <span
                  key={`${copyIndex}-${itemIndex}`}
                  className="flex items-center text-xs md:text-[13px] px-6 font-bold uppercase tracking-[0.2em] text-white/90"
                >
                  <span className="text-white font-semibold">{item}</span>
                  <span className="mx-5 text-[#38bdf8] text-base leading-none select-none">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Interactive Member Bio Modal ── */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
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
    </div>
  );
}
