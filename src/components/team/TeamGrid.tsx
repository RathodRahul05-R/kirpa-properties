"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM_MEMBERS, type TeamMember } from "@/data/teamData";

export function TeamGrid() {
  return (
    <section className="relative bg-white text-slate-900 py-16 md:py-24 px-6 md:px-14 border-t border-slate-200/80">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-purple-700">
              Full Leadership Directory
            </p>
            <h2 className="mt-2 font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Dedicated Advisory Across Every Corridor
            </h2>
          </div>
          <p className="font-sans text-sm text-slate-500 max-w-md">
            Our specialized team delivers transparent, data-driven real estate acquisitions, off-plan allocations, and land investments in Dubai.
          </p>
        </div>

        {/* 10 Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-purple-300 hover:-translate-y-1"
            >
              {/* Member Portrait */}
              <div className="relative w-full aspect-[9/11] rounded-xl overflow-hidden bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div className="mt-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-semibold text-purple-600 uppercase tracking-wider leading-snug">
                    {member.role}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/918088905957?text=${encodeURIComponent(
                      `Hello ${member.name}, I would like to inquire about Dubai property opportunities with Kirpa Properties.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-purple-600 transition-colors"
                  >
                    <span>Contact</span>
                    <span className="text-[11px]">↗</span>
                  </a>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Dubai
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
