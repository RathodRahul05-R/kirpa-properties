"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Team3DCarousel } from "@/components/team/Team3DCarousel";

/**
 * About Us section on the main page combining:
 * 1. About Kirpa Properties intro narrative & founder video card
 * 2. Premium 3D Curved Horizontal Team Carousel with continuous infinite right-to-left motion
 * 3. Bottom moving information bar (dark navy ticker with repeating items & dots)
 */
export function AboutSection() {
  const scrollToLeadership = () => {
    const el = document.getElementById("leadership");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="about"
      className="relative bg-white text-[#18181b] overflow-hidden border-t border-[#eae8e3]"
    >
      {/* ── PART 1: About Kirpa Properties (Video & Core Mission) ── */}
      <div className="py-16 md:py-24 px-6 md:px-14 lg:px-20 border-b border-slate-100">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
            {/* Left Column: Video Card with Namaste Greeting */}
            <motion.div
              className="lg:col-span-5 flex justify-center lg:justify-start"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={scrollToLeadership}
                aria-label="Meet Our Team - Kirpa Properties Video"
                className="group relative block w-full max-w-[360px] aspect-[9/14] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02] border border-black/[0.06] text-left cursor-pointer"
              >
                {/* Founder Video Thumbnail */}
                <Image
                  src="/images/about-kirpa.jpg"
                  alt="Kirpa Properties Founder"
                  fill
                  priority
                  sizes="(max-width: 768px) 360px, (max-width: 1200px) 400px, 450px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle gradient vignette at bottom */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300 group-hover:opacity-75"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 40%)",
                  }}
                />

                {/* Centered Translucent Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/40 backdrop-blur-md border border-white/60 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-white/55 group-hover:shadow-[0_0_24px_rgba(255,255,255,0.6)]">
                    <svg
                      className="w-6 h-6 md:w-8 md:h-8 text-white ml-1 drop-shadow-md"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            </motion.div>

            {/* Right Column: Narrative */}
            <motion.div
              className="lg:col-span-7 flex flex-col justify-center space-y-5 md:space-y-6"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#18181b] tracking-tight leading-tight">
                About Kirpa Properties
              </h2>

              <p className="font-sans text-[#4b5563] text-[15px] sm:text-[16px] leading-[1.75] font-normal">
                Welcome to Kirpa Properties, your trusted partner in Dubai&apos;s real estate market. Founded in March 2025, we specialize in simplifying real estate investments by offering a transparent, hands-on approach to property acquisition and management. Our expertise includes off-plan investments, land transactions, and strategic portfolio building.
              </p>

              <p className="font-sans text-[#4b5563] text-[15px] sm:text-[16px] leading-[1.75] font-normal">
                At Kirpa Properties, we aim to provide long-term advisory to our clients, offering carefully selected opportunities and end-to-end support. Our team is committed to making your real estate investment journey as seamless and successful as possible.
              </p>

              <p className="font-sans text-[#4b5563] text-[15px] sm:text-[16px] leading-[1.75] font-normal">
                We cater specifically to Indians and Punjabis living abroad with a keen interest in investing in Dubai&apos;s booming real estate market. Whether you&apos;re a first-time investor or looking to expand your portfolio, we&apos;re here to guide you every step of the way.
              </p>

              {/* CTA Button: MEET OUR TEAM (smooth scrolls to leadership carousel below) */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToLeadership}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#ff6535] hover:bg-[#e85324] text-white font-sans text-xs md:text-[13px] font-bold uppercase tracking-wider rounded transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>MEET OUR TEAM</span>
                  <span className="text-sm font-bold">↓</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── PART 2 & 3: Premium 3D Team Carousel with Moving Bottom Ticker ── */}
      <div id="leadership">
        <Team3DCarousel />
      </div>
    </section>
  );
}
