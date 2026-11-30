"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ChannelCardItem {
  title: string;
  badge: string;
  value: string;
  description: string;
  actionLabel: string;
  href: string;
  external?: boolean;
  iconBg: string;
  iconColor: string;
  badgeBg: string;
  badgeColor: string;
  actionColor: string;
  icon: ReactNode;
}

const CONTACT_CHANNELS: ChannelCardItem[] = [
  {
    title: "Call Us",
    badge: "Direct Link",
    value: "+91 8088905957",
    description: "Mon – Sat, 9:30 AM – 7:30 PM",
    actionLabel: "Contact",
    href: "tel:+918088905957",
    iconBg: "bg-[#f3efe6]",
    iconColor: "text-[#9a7234]",
    badgeBg: "bg-[#f6f1e6]",
    badgeColor: "text-[#8a6529]",
    actionColor: "text-[#9a7234]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "WhatsApp",
    badge: "Direct Link",
    value: "+91 8088905957",
    description: "Fastest response — typically within minutes",
    actionLabel: "Open",
    href: "https://wa.me/918088905957",
    external: true,
    iconBg: "bg-[#eafaf0]",
    iconColor: "text-[#16a34a]",
    badgeBg: "bg-[#eafaf0]",
    badgeColor: "text-[#15803d]",
    actionColor: "text-[#16a34a]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    title: "Email Us",
    badge: "Direct Link",
    value: "info@vjrestate.com",
    description: "For detailed enquiries & documentation",
    actionLabel: "Contact",
    href: "mailto:info@vjrestate.com",
    iconBg: "bg-[#eef2ff]",
    iconColor: "text-[#3b5bdb]",
    badgeBg: "bg-[#eef2ff]",
    badgeColor: "text-[#3b5bdb]",
    actionColor: "text-[#3b5bdb]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    title: "Office Hours",
    badge: "Direct Link",
    value: "Mon – Sat, 9:30 AM – 7:30 PM",
    description: "Walk-ins welcome at our AECS Layout, Bangalore office",
    actionLabel: "Open in Maps",
    href: "https://www.google.com/maps/search/?api=1&query=AECS+Layout%2C+Bangalore",
    external: true,
    iconBg: "bg-[#eef6fb]",
    iconColor: "text-[#0284c7]",
    badgeBg: "bg-[#eef6fb]",
    badgeColor: "text-[#0369a1]",
    actionColor: "text-[#0284c7]",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

/** Dedicated VJR Estate Get In Touch page with overlapping hero cards layout. */
export function ContactExperience() {
  return (
    <main className="min-h-screen bg-[#f5f6fa] text-[#141413] pb-20">
      {/* Top Dark Hero Header (leaves bottom room for overlapping cards) */}
      <section
        className="relative overflow-hidden text-white pt-28 pb-28 md:pt-32 md:pb-32 px-6 md:px-14"
        style={{
          background:
            "linear-gradient(135deg, #071124 0%, #0d1b38 52%, #19162e 100%)",
        }}
      >
        {/* Ambient radial highlight */}
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,169,110,0.18) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-screen-xl mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-sans text-[12px] text-white/60 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden>›</span>
            <span className="text-white font-medium">Contact Us</span>
          </nav>

          {/* Support / Brand Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-sm px-4 py-1.5 mb-5">
            <span className="text-[#c9a96e] text-xs" aria-hidden>
              ✦
            </span>
            <span
              className="font-sans text-[10px] font-semibold uppercase text-white/90"
              style={{ letterSpacing: "0.18em" }}
            >
              VJR Estate · Get In Touch
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1
                className="font-sans font-bold text-white tracking-tight"
                style={{
                  fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)",
                  lineHeight: 1.08,
                }}
              >
                Let’s talk about{" "}
                <span style={{ color: "#d4b882" }}>your next asset.</span>
              </h1>

              <p className="mt-4 font-sans text-white/75 text-[15px] md:text-[16px] leading-relaxed">
                Rental income properties, PG buildings and commercial assets
                across Bangalore — our team responds to every enquiry, fast.
              </p>
            </div>

            {/* Online Specialist Status Pill */}
            <div className="self-start lg:self-auto inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-md px-5 py-3.5 shadow-lg">
              <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="font-sans text-[13px] font-semibold text-white leading-tight">
                  Specialist Team Online
                </p>
                <p className="mt-0.5 font-sans text-[11px] font-medium text-emerald-300">
                  Fastest response — typically within minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Channel Cards */}
      <section className="relative z-20 -mt-16 md:-mt-20 px-6 md:px-14">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CHANNELS.map((channel, index) => (
              <motion.a
                key={channel.title}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#e6e7ef] bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-[#c9a96e]/75 hover:shadow-[0_26px_60px_rgba(15,23,42,0.14)] flex flex-col justify-between"
              >
                {/* Top hover accent */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                  style={{
                    background:
                      "linear-gradient(90deg, #a8854f 0%, #d4b882 50%, #a8854f 100%)",
                  }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-xl ${channel.iconBg} ${channel.iconColor} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                    >
                      {channel.icon}
                    </span>

                    <span
                      className={`rounded-full ${channel.badgeBg} ${channel.badgeColor} px-3 py-1 font-sans text-[10px] font-bold uppercase`}
                      style={{ letterSpacing: "0.08em" }}
                    >
                      {channel.badge}
                    </span>
                  </div>

                  <p
                    className="mt-6 font-sans text-[10.5px] font-semibold uppercase text-[#7a7e87]"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    {channel.title}
                  </p>

                  <p className="mt-1 font-sans text-[16px] font-bold text-[#111110] leading-snug">
                    {channel.value}
                  </p>

                  <p className="mt-1.5 font-sans text-[12.5px] text-[#6d717a] leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t border-[#f1f2f6] flex items-center justify-between font-sans text-[12.5px] font-semibold ${channel.actionColor}`}
                >
                  <span>{channel.actionLabel}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Office + Selling a Property */}
      <section className="pt-14 md:pt-16 px-6 md:px-14">
        <div className="max-w-screen-xl mx-auto grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Visit Our Office */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6 group rounded-2xl border border-[#e5e0d4] bg-white p-8 md:p-11 flex flex-col justify-between shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#c9a96e]/70 hover:shadow-[0_22px_50px_rgba(15,23,42,0.09)]"
          >
            <div>
              <p
                className="font-sans text-[#a8854f] text-[10px] font-semibold uppercase"
                style={{ letterSpacing: "0.24em" }}
              >
                Visit Our Office
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-[36px] text-[#141413] leading-tight">
                Sit with us over the numbers
              </h2>
              <p className="mt-4 font-sans text-[14.5px] text-[#5e5b54] leading-[1.8]">
                The best property decisions happen face to face. Walk into our
                AECS Layout office and review rent rolls, occupancy and pricing
                with a specialist — no obligation, no pressure.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#eeebe2] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#141413]">
                <span className="w-8 h-8 rounded-full bg-[#faf8f4] border border-[#e5dfd2] flex items-center justify-center text-[#a8854f]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="font-sans text-[14px] font-semibold">
                  AECS Layout, Bangalore
                </span>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=AECS+Layout%2C+Bangalore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#071124] px-5 py-2.5 font-sans text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#a8854f] hover:shadow-md"
              >
                <span>Open in Maps</span>
                <span>↗</span>
              </a>
            </div>
          </motion.div>

          {/* Selling a Property? */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-6 group relative overflow-hidden rounded-2xl bg-[#071124] text-white p-8 md:p-11 flex flex-col justify-between border border-white/[0.08] shadow-[0_18px_48px_rgba(7,17,36,0.2)] transition-all duration-300 hover:border-[#c9a96e]/50 hover:shadow-[0_26px_64px_rgba(7,17,36,0.3)]"
          >
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-50 transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,169,110,0.18) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <p
                className="font-sans text-[#c9a96e] text-[10px] font-semibold uppercase"
                style={{ letterSpacing: "0.24em" }}
              >
                Partner With Us
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-[36px] text-white leading-tight">
                Selling a Property?
              </h2>
              <p className="mt-4 font-sans text-[14.5px] text-white/75 leading-[1.8]">
                We connect sellers with serious, pre-qualified buyers across
                Bangalore — income assets move fast on our books.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.12] flex flex-wrap gap-3">
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.vjrestate.com/list-property"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-sans text-[12.5px] font-semibold text-[#071124] transition-colors hover:bg-[#f5f0e8]"
              >
                <span>List Your Property</span>
                <span>↗</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.vjrestate.com/submit-requirement"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 font-sans text-[12.5px] font-semibold text-white transition-colors hover:border-[#c9a96e] hover:bg-[#c9a96e]/15 hover:text-[#f3e0b5]"
              >
                <span>Submit Requirement</span>
                <span>↗</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Ready to begin? Closing strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-screen-xl mx-auto mt-10 rounded-2xl border border-[#e5e0d4] bg-white p-8 md:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:border-[#c9a96e]/60 transition-colors duration-300"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141413]">
              Ready to begin?
            </h2>
            <p className="mt-2 font-sans text-[14.5px] text-[#5e5b54] leading-relaxed">
              Talk to a VJR Estate specialist today — free guidance on rental
              yields, property selection and the best income opportunities in
              Bangalore.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:+918088905957"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#071124] px-6 py-3 font-sans text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#a8854f]"
            >
              <span>Call +91 8088905957</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/918088905957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-sans text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1ebe5d]"
            >
              <span>WhatsApp</span>
              <span>↗</span>
            </motion.a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
