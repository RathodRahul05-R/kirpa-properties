"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BENTO_BLOG_CARDS, type BentoCardData } from "./blogData";

const TICKER_ITEMS = [
  { label: "PROJECTS HANDLED", text: "12 buildings · 31,33,500 sq.ft built-up" },
  { label: "CUSTOMERS", text: "Trusted by Amazon · DHL · CBRE · Turner & Townsend" },
  { label: "BUILD QUALITY", text: "QHSE-driven delivery with in-house RMC and site controls" },
  { label: "LEGACY", text: "37+ years of engineering experience" },
  { label: "OUR WORK", text: "213.06 acres under development across three parks" },
  { label: "DUBAI ADVISORY", text: "Off-plan investments, luxury handovers & NRI advisory" },
];

function BentoCard({ card }: { card: BentoCardData }) {
  return (
    <Link
      href={`/blog/${card.slug}`}
      className={`group relative block w-full ${card.heightClass} rounded-[20px] md:rounded-[22px] overflow-hidden bg-[#0c1322] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all duration-500 hover:border-white/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Subtle dark vignette & gradient overlay for crystal clear contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/40" />
      </div>

      {/* Top Bar: Number (left) & Arrow Action (right) */}
      <div className="absolute top-0 inset-x-0 p-4 md:p-5 flex items-start justify-between z-10 pointer-events-none">
        {card.number ? (
          <span className="font-sans text-xs md:text-[13px] font-semibold text-white/90 tracking-widest drop-shadow-sm">
            {card.number}
          </span>
        ) : (
          <span />
        )}

        {/* Top-Right Circle Arrow Action */}
        <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-sm md:text-base shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#061938] group-hover:text-white">
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </div>
      </div>

      {/* Bottom Content: Tag + Title + Subtitle */}
      <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 z-10 flex flex-col justify-end">
        {card.tag && (
          <span className="font-sans text-[11px] md:text-[11.5px] font-bold tracking-[0.14em] text-[#60a5fa] uppercase mb-1 drop-shadow-sm">
            {card.tag}
          </span>
        )}

        <h3 className="font-sans text-base md:text-lg lg:text-[20px] font-bold text-white leading-tight tracking-tight drop-shadow-md">
          {card.title}
        </h3>

        {card.subtitle && (
          <p className="font-sans text-[12px] md:text-[12.5px] text-white/80 font-normal leading-snug mt-1 line-clamp-2 drop-shadow-sm">
            {card.subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}

export function BlogBentoShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const col1 = BENTO_BLOG_CARDS.filter((c) => c.col === 1);
  const col2 = BENTO_BLOG_CARDS.filter((c) => c.col === 2);
  const col3 = BENTO_BLOG_CARDS.filter((c) => c.col === 3);
  const col4 = BENTO_BLOG_CARDS.filter((c) => c.col === 4);

  return (
    <div className="w-full bg-[#f4f5f8] text-[#111827] pt-24 md:pt-28 pb-0">
      {/* Editorial Header */}
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1 text-[11px] font-semibold tracking-widest uppercase text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
              KIRPA INSIGHTS &amp; PORTFOLIO
            </div>
            <h1 className="mt-3 font-sans text-3xl md:text-4xl lg:text-[42px] font-extrabold text-slate-950 tracking-tight">
              Developments, Handover &amp; Engineering
            </h1>
            <p className="mt-1.5 font-sans text-[14px] md:text-[15px] text-slate-600 max-w-2xl leading-relaxed">
              Explore Kirpa Properties&apos; flagship developments across Dubai — from structural steel works and offshore foundations to ultra-luxury beachfront handovers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {BENTO_BLOG_CARDS.length} Featured Milestones
            </span>
          </div>
        </div>
      </div>

      {/* Bento Grid Container */}
      <div className="max-w-[1480px] mx-auto px-3 sm:px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Column 1 */}
          <div className="flex flex-col gap-3.5">
            {col1.map((card) => (
              <BentoCard key={card.id} card={card} />
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-3.5">
            {col2.map((card) => (
              <BentoCard key={card.id} card={card} />
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3.5">
            {col3.map((card) => (
              <BentoCard key={card.id} card={card} />
            ))}
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-3.5">
            {col4.map((card) => (
              <BentoCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </div>



      {/* Bottom Moving Dark Navy Information Bar */}
      <div className="relative w-full bg-[#061938] border-t border-slate-800 text-white py-3.5 overflow-hidden shadow-inner">
        <div className="flex w-max animate-ticker whitespace-nowrap">
          {/* Repeat twice for continuous seamless loop */}
          {[1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center space-x-8 px-4">
              {TICKER_ITEMS.map((item, idx) => (
                <div
                  key={`${loopIdx}-${idx}`}
                  className="flex items-center space-x-3 text-xs md:text-[13px] font-sans tracking-wide"
                >
                  <span className="font-extrabold uppercase text-[#60a5fa] tracking-widest text-[11px] md:text-[12px]">
                    {item.label}
                  </span>
                  <span className="text-slate-200 font-medium">
                    {item.text}
                  </span>
                  <span className="text-[#38bdf8] text-[10px]">◆</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
