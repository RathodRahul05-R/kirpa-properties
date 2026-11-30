"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PropertyItem } from "./propertiesData";

interface PropertyCardProps {
  property: PropertyItem;
}

/** Single VJR Estate rental-income listing card. */
export function PropertyCard({ property }: PropertyCardProps) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareText = `${property.title} — ${property.area} (${property.askingPriceLabel}, ${property.rentalYieldPercent}% Rental Yield)`;
    try {
      await navigator.clipboard.writeText(
        `${shareText} | ${window.location.href}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello VJR Estate, I am interested in ${property.title} in ${property.area} (${property.askingPriceLabel}, ${property.rentalYieldPercent}% Yield). Please share details.`
  );

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group rounded-2xl border border-[#e6e2d8] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_18px_42px_rgba(0,0,0,0.1)] hover:border-[#c9a96e]/60 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-[#ece8df]">
        <Image
          src={property.image}
          alt={`${property.title} in ${property.area}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Photo count badge */}
        <span className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-white">
          {property.photoCount} {property.photoCount === 1 ? "Photo" : "Photos"}
        </span>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? "Remove from saved properties" : "Save property"}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm shadow flex items-center justify-center text-base transition-transform duration-200 hover:scale-110 cursor-pointer"
        >
          <span className={saved ? "text-red-500" : "text-[#4b4943]"}>
            {saved ? "♥" : "♡"}
          </span>
        </button>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-sans text-[17px] font-bold text-[#141413] leading-snug">
          {property.title}
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[12px] text-[#6d6a62]">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{property.area}</span>
        </p>

        <p
          className="mt-2 font-sans text-[10px] font-semibold uppercase text-[#43413c]"
          style={{ letterSpacing: "0.08em" }}
        >
          {property.listedBy}
        </p>

        <div className="my-4 h-px bg-[#efece4]" />

        {/* Price & Yield */}
        <div>
          <p
            className="font-sans text-[10px] font-medium uppercase text-[#888378]"
            style={{ letterSpacing: "0.1em" }}
          >
            Asking Price
          </p>
          <p className="mt-0.5 font-sans text-[28px] font-bold text-[#141413] leading-tight">
            {property.askingPriceLabel}
          </p>
          <p className="mt-1 font-sans text-[13px] font-semibold text-[#16a34a]">
            {property.rentalYieldPercent}% Rental Yield
          </p>
        </div>

        {/* Metrics grid */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div>
            <p
              className="font-sans text-[9px] font-medium uppercase text-[#888378] leading-tight"
              style={{ letterSpacing: "0.08em" }}
            >
              Monthly Rental Income
            </p>
            <p className="mt-1 font-sans text-[13px] font-semibold text-[#16a34a]">
              {property.monthlyIncomeLabel}
            </p>
          </div>
          <div>
            <p
              className="font-sans text-[9px] font-medium uppercase text-[#888378] leading-tight"
              style={{ letterSpacing: "0.08em" }}
            >
              Built-up Area
            </p>
            <p className="mt-1 font-sans text-[13px] font-semibold text-[#1f1e1b]">
              {property.builtUpArea}
            </p>
          </div>
          <div>
            <p
              className="font-sans text-[9px] font-medium uppercase text-[#888378] leading-tight"
              style={{ letterSpacing: "0.08em" }}
            >
              Units
            </p>
            <p className="mt-1 font-sans text-[13px] font-semibold text-[#1f1e1b]">
              {property.units}
            </p>
          </div>
        </div>

        <div className="mt-3">
          <p
            className="font-sans text-[9px] font-medium uppercase text-[#888378]"
            style={{ letterSpacing: "0.08em" }}
          >
            Khata
          </p>
          <p className="mt-0.5 font-sans text-[13px] font-semibold text-[#1f1e1b]">
            {property.khata}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#f1eee7] grid grid-cols-12 gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="col-span-5 flex items-center justify-center gap-1.5 rounded-xl border border-[#ddd8cc] bg-white py-2.5 text-[12px] font-semibold text-[#2d2c28] transition-colors hover:border-[#c9a96e] hover:bg-[#faf8f4] cursor-pointer"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>{copied ? "Copied!" : "Share"}</span>
          </button>

          <a
            href={`https://wa.me/?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-7 flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

