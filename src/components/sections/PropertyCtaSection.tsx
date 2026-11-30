"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/** Closing dark CTA banner rendered beneath LatestBlogSection on the home page. */
export function PropertyCtaSection() {
  return (
    <section className="relative bg-white py-10 md:py-14 px-6 md:px-14">
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="group relative overflow-hidden rounded-2xl bg-[#071124] border border-white/[0.08] px-8 py-14 md:px-14 md:py-16 text-center shadow-[0_24px_60px_rgba(7,17,36,0.22)] transition-all duration-500 hover:border-[#c9a96e]/40 hover:shadow-[0_28px_72px_rgba(7,17,36,0.34)]"
        >
          {/* Ambient gold glow on hover */}
          <div
            className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full opacity-40 transition-opacity duration-500 group-hover:opacity-75"
            style={{
              background:
                "radial-gradient(circle, rgba(201,169,110,0.16) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="font-sans text-2xl md:text-[32px] font-bold text-white tracking-tight leading-snug">
              Explore Our Comprehensive Engineering &amp; CPS Services
            </h2>

            <p className="mt-3 font-sans text-[14px] md:text-[15px] text-white/70 leading-relaxed">
              Explore detailed syllabus modules, interactive hand-drawn architecture stacks, and verified industrial CPS workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[13px] font-semibold text-[#071124] shadow-sm transition-all duration-300 hover:bg-[#f5f0e8] hover:shadow-[0_10px_28px_rgba(255,255,255,0.18)]"
                >
                  <span>Explore Services &amp; Infographic</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 font-sans text-[13px] font-semibold text-white transition-all duration-300 hover:border-[#c9a96e] hover:bg-[#c9a96e]/15 hover:text-[#f3e0b5]"
                >
                  Talk to Us
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

