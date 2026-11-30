"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  stat: { value: string; label: string };
  badgeColor: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "off-plan",
    num: "01",
    tag: "DEVELOPER ALLOCATION",
    title: "Off-Plan Property Investments",
    subtitle: "Early access, pre-launch pricing & verified escrow accounts",
    description:
      "We secure priority unit allocations directly with Dubai's tier-one developers including Emaar, DAMAC, Sobha, and Nakheel. Enjoy developer payment plans starting from 1% monthly with complete DLD escrow protection.",
    features: [
      "Zero commission on all developer off-plan projects",
      "Prime floor and view selection before public launches",
      "Certified Dubai Land Department escrow account security",
      "Flexible milestone-linked 60/40 & 70/30 payment structures",
    ],
    stat: { value: "8–14%", label: "Projected Capital Appreciation" },
    badgeColor: "bg-[#0284c7]/15 text-[#0284c7] border-[#0284c7]/30",
  },
  {
    id: "luxury",
    num: "02",
    tag: "SIGNATURE RESIDENCES",
    title: "Ultra-Luxury Property Acquisition",
    subtitle: "Turnkey beachfront villas, sky penthouses & private compounds",
    description:
      "From bespoke beachfront villas on Palm Jumeirah to full-floor penthouses in Downtown Dubai and Business Bay, we curate exceptional residential holdings with discrete private transaction support.",
    features: [
      "Access to exclusive private and off-market secondary listings",
      "Independent valuation & historical market price analytics",
      "Architectural inspection, fit-out review & view preservation",
      "Private VIP viewings and confidential contract execution",
    ],
    stat: { value: "AED 15M+", label: "Average Signature Portfolio Value" },
    badgeColor: "bg-[#f59e0b]/15 text-[#d97706] border-[#f59e0b]/30",
  },
  {
    id: "commercial",
    num: "03",
    tag: "STRATEGIC ASSETS",
    title: "Commercial & Land Transactions",
    subtitle: "Industrial plots, logistics hubs & prime development parcels",
    description:
      "Strategically acquiring commercial real estate and land parcels in high-growth corridors like Dubai South (Al Maktoum International Airport hub) and Dubai Silicon Oasis with long-term industrial yields.",
    features: [
      "Direct government authority land verification & zoning checks",
      "High-clearance warehouse & distribution centre acquisition",
      "Institutional 10-year triple-net lease underwriting",
      "Freehold & Free Zone title registration guidance",
    ],
    stat: { value: "9.5–12%", label: "Target Commercial Net Yield" },
    badgeColor: "bg-[#10b981]/15 text-[#059669] border-[#10b981]/30",
  },
  {
    id: "portfolio",
    num: "04",
    tag: "NRI & GLOBAL WEALTH",
    title: "Strategic Portfolio Advisory",
    subtitle: "End-to-end wealth building for Indians & overseas investors",
    description:
      "We cater specifically to Indians and Punjabis living abroad with a keen interest in investing in Dubai's booming real estate market, designing balanced portfolios across short-term holiday homes and long-term rental units.",
    features: [
      "Hands-on portfolio balancing across capital growth and cash flow",
      "Cross-border fund transfer & NRE/NRO remittance advisory",
      "Automated tenant leasing, rent roll collection & bank deposits",
      "Quarterly performance reporting and capital reallocation reviews",
    ],
    stat: { value: "1,200+", label: "Global NRI Investors Advised" },
    badgeColor: "bg-[#8b5cf6]/15 text-[#7c3aed] border-[#8b5cf6]/30",
  },
  {
    id: "golden-visa",
    num: "05",
    tag: "RESIDENCY & PRIVILEGE",
    title: "UAE Golden Visa & Legal Diligence",
    subtitle: "10-year renewable residency through real estate investment",
    description:
      "Qualify for the prestigious UAE 10-Year Golden Visa with property acquisitions of AED 2,000,000 or more. We manage the entire legal, medical, and immigration workflow for you and your family.",
    features: [
      "Full Dubai Land Department (DLD) and GDRFA liaison",
      "Inclusion of spouse, children, and domestic staff sponsorship",
      "Zero residency stay requirement (maintain visa from abroad)",
      "UAE bank account setup and Emirates ID concierge assistance",
    ],
    stat: { value: "10 Years", label: "Renewable UAE Residency Granted" },
    badgeColor: "bg-[#ea580c]/15 text-[#c2410c] border-[#ea580c]/30",
  },
  {
    id: "handover",
    num: "06",
    tag: "LIFECYCLE CARE",
    title: "Handover & Property Management",
    subtitle: "400-point snagging, tenant onboarding & key management",
    description:
      "Our relationship doesn't end at contract signing. Kirpa Properties inspects every square foot before handover, rectifies developer snags, and prepares your property for immediate occupancy or rental income.",
    features: [
      "Comprehensive digital 400-point architectural & MEP snag report",
      "Enforcing developer warranty and defect rectification",
      "Professional interior furnishing packages & photography",
      "Premium tenant placement with rigorous background screening",
    ],
    stat: { value: "400+", label: "Checkpoints Tested Per Inspection" },
    badgeColor: "bg-[#065f46]/15 text-[#047857] border-[#065f46]/30",
  },
];

export function KirpaServicesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredServices =
    selectedCategory === "All"
      ? SERVICES_DATA
      : SERVICES_DATA.filter(
          (s) =>
            (selectedCategory === "Residential" && (s.id === "off-plan" || s.id === "luxury")) ||
            (selectedCategory === "Commercial" && (s.id === "commercial")) ||
            (selectedCategory === "Advisory" && (s.id === "portfolio" || s.id === "golden-visa" || s.id === "handover"))
        );

  return (
    <div className="w-full bg-[#f8f9fb] text-[#141413] pt-24 md:pt-28 pb-20">
      {/* ── Top Hero Header ── */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 mb-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#061938] px-3.5 py-1 text-[11px] font-semibold tracking-widest uppercase text-white shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse" />
            KIRPA PROPERTIES · DUBAI ADVISORY
          </div>

          <h1 className="mt-4 font-sans text-3xl md:text-5xl lg:text-[52px] font-extrabold text-[#0a1120] leading-[1.12] tracking-tight">
            Comprehensive Real Estate &amp; Investment Services
          </h1>

          <p className="mt-4 font-sans text-[15.5px] md:text-[17px] text-[#4a5260] leading-relaxed">
            Founded in March 2025, Kirpa Properties simplifies real estate investments in Dubai with a transparent, hands-on approach. We specialize in off-plan developments, luxury beachfront residences, commercial land, and long-term wealth portfolios for Indian and overseas NRI investors.
          </p>

          {/* Quick filter pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {["All", "Residential", "Commercial", "Advisory"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 font-sans text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#061938] text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {cat === "All" ? "All Services (6)" : `${cat} Focus`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Key Metrics Bar ── */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 mb-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 md:p-8 rounded-2xl bg-[#061938] text-white shadow-lg border border-slate-800">
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#f97316]">March 2025</p>
            <p className="text-xs text-slate-300 uppercase tracking-wider mt-1">Founded &amp; Headquartered</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-white">0% Fee</p>
            <p className="text-xs text-slate-300 uppercase tracking-wider mt-1">Direct Developer Commission</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#38bdf8]">8% – 12%</p>
            <p className="text-xs text-slate-300 uppercase tracking-wider mt-1">Net Rental Yield Targets</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#e2c48d]">100%</p>
            <p className="text-xs text-slate-300 uppercase tracking-wider mt-1">DLD Escrow Regulated</p>
          </div>
        </div>
      </div>

      {/* ── Services Cards Grid ── */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl bg-white p-7 md:p-8 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] hover:border-[#f97316]/50 transition-all duration-300"
            >
              <div>
                {/* Card Top: Number & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-slate-400">
                    {service.num}
                  </span>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider border ${service.badgeColor}`}
                  >
                    {service.tag}
                  </span>
                </div>

                <h3 className="font-sans text-xl md:text-[22px] font-bold text-slate-900 group-hover:text-[#f97316] transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 mt-1 mb-4">
                  {service.subtitle}
                </p>

                <p className="text-[13.5px] text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2.5 border-t border-slate-100 pt-5 mb-6">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-[#f97316] font-bold mt-0.5">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Stat + Contact Action */}
              <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-sans text-base font-extrabold text-slate-900 leading-none">
                    {service.stat.value}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium">
                    {service.stat.label}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-[#061938] hover:text-white text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span>Inquire</span>
                  <span className="text-[10px]">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Bottom Dedicated Consultation Banner ── */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 mt-16">
        <div className="rounded-3xl bg-gradient-to-r from-[#061938] via-[#09224d] to-[#061938] p-8 md:p-14 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-slate-700">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#f97316]/20 text-[#f97316] text-[11px] font-bold uppercase tracking-widest mb-3">
              Direct Executive Advisory
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to explore Dubai&apos;s most lucrative property opportunities?
            </h2>
            <p className="mt-3 text-slate-300 text-sm md:text-base leading-relaxed">
              Connect directly with Founder &amp; CEO Manpreet Kaur, Founder &amp; Managing Director Dr. Jai Chatha, and our senior sales advisory team for customized portfolio consultations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="https://wa.me/918088905957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-sans text-xs md:text-[13px] font-bold uppercase text-white shadow-lg hover:bg-[#20ba5a] transition-all hover:scale-105"
            >
              <span>WhatsApp Us Directly</span>
              <span>↗</span>
            </a>

            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3 font-sans text-xs md:text-[13px] font-bold uppercase text-white backdrop-blur-md transition-all hover:scale-105"
            >
              <span>Meet Our Team</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
