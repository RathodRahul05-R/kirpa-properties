"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const SERVICE_LINKS = [
  { label: "All Services", href: "/services" },
  { label: "Off-Plan Investments", href: "/services#off-plan" },
  { label: "Luxury Acquisitions", href: "/services#luxury" },
  { label: "Commercial & Land", href: "/services#commercial" },
  { label: "Strategic Advisory", href: "/services#portfolio" },
  { label: "UAE Golden Visa", href: "/services#golden-visa" },
] as const;

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Kirpa Properties", href: "/#about" },
  { label: "Meet Our Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Blog & Milestones", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;

const INSIGHTS_LINKS = [
  { label: "All Milestones & Blog", href: "/blog" },
  {
    label: "Block B1000 Rising",
    href: "/blog/block-b1000-rising",
  },
  {
    label: "Palm Villa Handover",
    href: "/blog/block-b900-handover",
  },
  {
    label: "Dubai South Logistics",
    href: "/blog/distribution-centre-aerial",
  },
  {
    label: "Dubai Marina Tower",
    href: "/blog/deep-racking-structure",
  },
] as const;

/** Site-wide dark architectural footer with verified Kirpa Properties links. */
export function Footer() {
  return (
    <footer className="relative bg-[#071124] text-white border-t border-white/[0.08] overflow-hidden">
      {/* Subtle top gold gradient hairline */}
      <div
        className="pointer-events-none h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.55) 50%, transparent 100%)",
        }}
      />

      <div className="max-w-screen-xl mx-auto px-6 md:px-14 pt-14 pb-10">
        {/* Top CTA strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/[0.1]">
          <div>
            <p
              className="font-sans text-[#c9a96e] text-[10px] font-semibold uppercase"
              style={{ letterSpacing: "0.26em" }}
            >
              Kirpa Properties Dubai
            </p>
            <h2 className="mt-2 font-serif text-2xl md:text-[32px] text-white leading-tight">
              Curate your next high-yield Dubai real estate portfolio.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/918088905957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 font-sans text-[11px] font-bold uppercase text-white shadow-sm transition-all duration-300 hover:bg-[#20ba5a] hover:shadow-[0_10px_28px_rgba(37,211,102,0.28)]"
              style={{ letterSpacing: "0.1em" }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>WhatsApp Us</span>
            </motion.a>

            <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.03] px-5 py-3 font-sans text-[11px] font-semibold uppercase text-white transition-all duration-300 hover:border-[#c9a96e] hover:bg-[#c9a96e]/15 hover:text-[#f3e0b5]"
                style={{ letterSpacing: "0.1em" }}
              >
                <span>Talk to Specialist</span>
                <span>↗</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Main footer columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/[0.08]">
          {/* Brand & Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <Link href="/" aria-label="Kirpa Properties Home" className="inline-block group">
                <div className="relative h-11 px-4 rounded-xl bg-[#fd6c35] flex items-center justify-center shadow-[0_6px_20px_rgba(253,108,53,0.35)] transition-all duration-300 group-hover:scale-105 border border-white/20">
                  <Image
                    src="/images/kirpa-logo-white.png"
                    alt="Kirpa Logo"
                    width={112}
                    height={38}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </Link>
              <p
                className="mt-2.5 font-sans text-[#ff6535] text-[10px] font-bold uppercase"
                style={{ letterSpacing: "0.2em" }}
              >
                Kirpa Properties · Dubai, UAE
              </p>
            </div>

            <p className="font-sans text-[13.5px] text-white/65 leading-relaxed max-w-sm">
              Your trusted partner in Dubai&apos;s real estate market. Founded in March 2025, specializing in off-plan
              investments, strategic land acquisitions, and end-to-end portfolio management for Indian and global overseas investors.
            </p>

            <div className="pt-2 space-y-2.5 text-[13px] font-sans text-white/75">
              <div className="flex items-center gap-2.5">
                <span className="text-[#c9a96e]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>Downtown Dubai &amp; Business Bay, UAE</span>
              </div>

              <a
                href="https://wa.me/918088905957"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#c9a96e] transition-colors"
              >
                <span className="text-[#c9a96e]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>WhatsApp Advisory · Mon – Sat</span>
              </a>

              <a
                href="mailto:contact@kirpaproperties.com"
                className="flex items-center gap-2.5 hover:text-[#c9a96e] transition-colors"
              >
                <span className="text-[#c9a96e]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>contact@kirpaproperties.com</span>
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-2">
            <h3
              className="font-sans text-[10px] font-semibold uppercase text-white/45 mb-4"
              style={{ letterSpacing: "0.22em" }}
            >
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block font-sans text-[13px] text-white/75 transition-all duration-200 hover:text-[#c9a96e] hover:translate-x-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h3
              className="font-sans text-[10px] font-semibold uppercase text-white/45 mb-4"
              style={{ letterSpacing: "0.22em" }}
            >
              Company
            </h3>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block font-sans text-[13px] text-white/75 transition-all duration-200 hover:text-[#c9a96e] hover:translate-x-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Insights Links */}
          <div className="md:col-span-2">
            <h3
              className="font-sans text-[10px] font-semibold uppercase text-white/45 mb-4"
              style={{ letterSpacing: "0.22em" }}
            >
              Milestones
            </h3>
            <ul className="space-y-2.5">
              {INSIGHTS_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block font-sans text-[13px] text-white/75 transition-all duration-200 hover:text-[#c9a96e] hover:translate-x-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Office Card */}
          <div className="md:col-span-2">
            <div className="rounded-xl border border-white/[0.12] bg-white/[0.03] p-5 flex flex-col justify-between h-full transition-all duration-300 hover:border-[#c9a96e]/50 hover:bg-white/[0.05]">
              <div>
                <p
                  className="font-sans text-[9.5px] font-semibold uppercase text-white/45"
                  style={{ letterSpacing: "0.22em" }}
                >
                  Advisory Office
                </p>
                <p className="mt-3 font-sans text-[14px] font-semibold text-white leading-snug">
                  Downtown Dubai &amp;
                  <br />
                  Business Bay
                </p>
                <p className="mt-2 font-sans text-[12px] text-white/55 leading-relaxed">
                  Mon – Sat, 9:30 AM – 7:30 PM
                </p>
              </div>

              <Link
                href="/team"
                className="mt-6 inline-flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-sans text-[10px] font-semibold uppercase text-white transition-all duration-300 hover:border-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#071124]"
                style={{ letterSpacing: "0.14em" }}
              >
                <span>Meet Our Team</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] font-sans text-white/45">
          <p>
            © 2026 Kirpa Properties. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-[#c9a96e] transition-colors">
              Home
            </Link>
            <Link href="/#about" className="hover:text-[#c9a96e] transition-colors">
              About
            </Link>
            <Link href="/team" className="hover:text-[#c9a96e] transition-colors">
              Our Team
            </Link>
            <Link href="/services" className="hover:text-[#c9a96e] transition-colors">
              Services
            </Link>
            <Link href="/blog" className="hover:text-[#c9a96e] transition-colors">
              Milestones
            </Link>
            <Link href="/contact" className="hover:text-[#c9a96e] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
