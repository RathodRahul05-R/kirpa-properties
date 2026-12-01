"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = ["Home", "About", "Services", "Blog", "Contact"] as const;
type NavItem = (typeof NAV_ITEMS)[number];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [selected, setSelected] = useState<NavItem>("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const active: NavItem = pathname.startsWith("/services")
    ? "Services"
    : pathname.startsWith("/blog")
      ? "Blog"
      : pathname.startsWith("/contact")
        ? "Contact"
        : selected;

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    setSelected(item);

    if (item === "Services") {
      router.push("/services");
      return;
    }

    if (item === "Blog") {
      router.push("/blog");
      return;
    }

    if (item === "Contact") {
      router.push("/contact");
      return;
    }

    if (item === "Home") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }

    if (item === "About") {
      if (pathname === "/") {
        const el = document.getElementById("about");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        router.push("/#about");
      }
      return;
    }

    if (pathname !== "/") {
      router.push("/");
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      aria-label="Site header"
    >
      <div className="relative flex items-center justify-between px-5 md:px-8 pt-5 md:pt-6">

        {/* ── Left: Official Kirpa Logo ── */}
        <Link
          href="/"
          aria-label="Kirpa Properties Home"
          className="pointer-events-auto flex-shrink-0 z-10 group"
        >
          <div className="relative h-10 sm:h-11 px-3 sm:px-3.5 rounded-xl bg-[#fd6c35] flex items-center justify-center shadow-[0_6px_20px_rgba(253,108,53,0.38)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_8px_26px_rgba(253,108,53,0.55)] border border-white/25">
            <Image
              src="/images/kirpa-logo-white.png"
              alt="Kirpa Logo"
              width={105}
              height={35}
              priority
              className="h-5 sm:h-6 w-auto object-contain"
            />
          </div>
        </Link>

        {/* ── Centre: glass pill nav — truly centred (Desktop md+) ── */}
        <div
          className="glass-dark pointer-events-auto absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-0.5 p-1.5 rounded-full"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleNavClick(item)}
              className="relative px-4 py-[7px] rounded-full text-[12px] font-sans font-medium cursor-pointer transition-colors duration-200 whitespace-nowrap"
              style={{
                color: active === item ? "#111110" : "rgba(255,255,255,0.82)",
                letterSpacing: "0.025em",
              }}
            >
              {/* Sliding white active indicator */}
              {active === item && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.96)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,1)",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          ))}
        </div>

        {/* ── Right: CTA & Mobile Hamburger ── */}
        <div className="pointer-events-auto flex items-center gap-2.5 z-10">

          {/* Get Started CTA */}
          <motion.a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("Contact");
            }}
            className="glass-white flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 py-1.5 rounded-full text-[11px] sm:text-[12px] font-sans font-semibold text-charcoal shadow-sm"
            style={{ letterSpacing: "0.03em" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <span className="hidden xs:inline">Get Started</span>
            <span className="xs:hidden">Contact</span>
            {/* Arrow badge */}
            <span
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-white text-[12px] sm:text-[13px] font-bold flex-shrink-0"
              style={{
                background: "#111110",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              ↗
            </span>
          </motion.a>

          {/* Mobile hamburger menu toggle button (< md) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
            className="md:hidden glass-dark w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white border border-white/20 transition-all hover:bg-white/20 cursor-pointer shadow-lg"
          >
            {mobileMenuOpen ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

        </div>
      </div>

      {/* Mobile dropdown menu (< md) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden pointer-events-auto mt-3 mx-4 p-3 rounded-2xl glass-dark border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex flex-col gap-1 backdrop-blur-2xl"
          >
            {NAV_ITEMS.map((item) => {
              const isItemActive = active === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-[13px] font-sans font-medium transition-all cursor-pointer ${
                    isItemActive
                      ? "bg-white/20 text-white font-semibold"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item}</span>
                  {isItemActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
                  )}
                </button>
              );
            })}
            <div className="pt-2 mt-1 border-t border-white/10">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("Contact");
                }}
                className="glass-white flex items-center justify-between px-4 py-2.5 rounded-xl text-[12px] font-sans font-semibold text-charcoal shadow-md"
              >
                <span>Get Started</span>
                <span className="w-6 h-6 rounded-full bg-charcoal text-white flex items-center justify-center text-xs">
                  ↗
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
