"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FRESHLY_LISTED_PROPERTIES,
  type PropertyItem,
} from "@/components/properties/propertiesData";

function OpportunityCard({
  property,
  index,
}: {
  property: PropertyItem;
  index: number;
}) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareText = `${property.title} — ${property.area} (${property.askingPriceLabel}, ${property.rentalYieldPercent}% Yield)`;
    try {
      await navigator.clipboard.writeText(
        `${shareText} | ${window.location.origin}/properties`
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

  const specPills = [
    property.builtUpArea !== "—" ? property.builtUpArea : null,
    property.monthlyIncomeLabel,
    `${property.rentalYieldPercent}%`,
    property.khata,
  ].filter((v): v is string => Boolean(v));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="group rounded-2xl border border-[#e7e2d6] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)] hover:border-[#c9a96e]/60 flex flex-col"
    >
      {/* Photo */}
      <div className="relative h-56 w-full overflow-hidden bg-[#ebe7de]">
        <Image
          src={property.image}
          alt={`${property.title} in ${property.area}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? "Remove from saved properties" : "Save property"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 shadow flex items-center justify-center text-sm transition-transform duration-200 hover:scale-110 cursor-pointer"
        >
          <span className={saved ? "text-red-500" : "text-[#4b4943]"}>
            {saved ? "♥" : "♡"}
          </span>
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="flex items-center gap-1.5 font-sans text-[11px] text-[#78746b]">
          <svg
            width="12"
            height="12"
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

        <h3 className="mt-1.5 font-sans text-[16px] font-bold text-[#141413]">
          {property.title}
        </h3>

        <div className="mt-3">
          <p
            className="font-sans text-[9px] font-semibold uppercase text-[#8a857a]"
            style={{ letterSpacing: "0.1em" }}
          >
            Asking Price
          </p>
          <p className="mt-0.5 font-sans text-[22px] font-bold text-[#141413] leading-tight">
            {property.askingPriceLabel}
          </p>
        </div>

        {/* Spec pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {specPills.map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-[#e3ded3] bg-[#faf8f4] px-2 py-0.5 font-sans text-[11px] font-medium text-[#4a4842]"
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#f0ece3] flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-[#dfd9cc] bg-white py-2 text-[12px] font-semibold text-[#2d2c28] transition-colors hover:border-[#c9a96e] hover:bg-[#faf8f4] cursor-pointer"
          >
            <svg
              width="12"
              height="12"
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
            className="flex-1 flex items-center justify-center rounded-lg bg-[#0f172a] py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#1e293b]"
          >
            WhatsApp
          </a>

          <Link
            href="/properties"
            aria-label={`View ${property.area} in Properties`}
            className="w-9 h-9 rounded-lg border border-[#dfd9cc] bg-white flex items-center justify-center text-sm text-[#2d2c28] transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white flex-shrink-0"
          >
            →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/** "Freshly Listed Opportunities" preview strip rendered beneath AboutSection. */
export function FreshlyListedSection() {
  return (
    <section className="relative bg-[#f7f6f2] text-[#141413] py-14 md:py-20 px-6 md:px-14">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-sans text-2xl md:text-[34px] font-bold text-[#141413] tracking-tight">
              Freshly Listed Opportunities
            </h2>
            <p className="mt-1.5 font-sans text-[14px] text-[#6d6960]">
              New PG buildings and rental income assets as they come to market.
            </p>
          </div>

          <Link
            href="/properties"
            className="self-start md:self-auto font-sans text-[11px] font-semibold uppercase text-[#141413] border-b border-[#141413] pb-1 transition-colors hover:text-[#a8854f] hover:border-[#a8854f]"
            style={{ letterSpacing: "0.14em" }}
          >
            View All Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FRESHLY_LISTED_PROPERTIES.map((property, index) => (
            <OpportunityCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

