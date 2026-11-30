"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";

const NAV_ITEMS = ["Home", "About", "Services", "Blog", "Contact"] as const;
type NavItem = (typeof NAV_ITEMS)[number];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [selected, setSelected] = useState<NavItem>("Home");

  const active: NavItem = pathname.startsWith("/services")
    ? "Services"
    : pathname.startsWith("/blog")
      ? "Blog"
      : pathname.startsWith("/contact")
        ? "Contact"
        : selected;

  const handleNavClick = (item: NavItem) => {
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

        {/* ── Centre: glass pill nav — truly centred ── */}
        <div
          className="glass-dark pointer-events-auto absolute left-1/2 -translate-x-1/2 flex items-center gap-0.5 p-1.5 rounded-full"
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

        {/* ── Right: CTA ── */}
        <div className="pointer-events-auto flex items-center gap-2.5 z-10">

          {/* Get Started CTA */}
          <motion.a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("Contact");
            }}
            className="glass-white flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full text-[12px] font-sans font-semibold text-charcoal"
            style={{ letterSpacing: "0.03em" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            Get Started
            {/* Arrow badge */}
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0"
              style={{
                background: "#111110",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              ↗
            </span>
          </motion.a>

        </div>
      </div>
    </nav>
  );
}
