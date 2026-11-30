"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  className?: string;
}

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

/** Reusable gold-accent editorial header used across About subsections. */
export function SectionHeader({ eyebrow, title, className = "" }: SectionHeaderProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: EXPO_EASE }}
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="w-6 h-px bg-gold" />
        <p
          className="font-sans text-gold text-[10px] uppercase"
          style={{ letterSpacing: "0.28em" }}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className="font-serif text-white"
        style={{ fontSize: "clamp(2rem, 4vw, 3.75rem)", lineHeight: 1.08 }}
      >
        {title}
      </h2>
    </motion.div>
  );
}

