"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "./blogData";

/** Dedicated VJR Estate Property Investment Blog page with filters & hover polish. */
export function BlogCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );

  const featuredPost = useMemo(
    () => BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0],
    []
  );

  const visibleGridPosts = useMemo(() => {
    if (selectedCategory === "All") {
      return BLOG_POSTS.filter((post) => post.slug !== featuredPost.slug);
    }
    return BLOG_POSTS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory, featuredPost.slug]);

  const showEditorsPick =
    selectedCategory === "All" || selectedCategory === featuredPost.category;

  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#141413] pt-28 pb-24">
      {/* Header band */}
      <div className="border-b border-[#e6e8ee] bg-white pb-10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <p
            className="font-sans text-[10px] font-semibold uppercase text-[#8a6d3b]"
            style={{ letterSpacing: "0.24em" }}
          >
            Namma Bengaluru
          </p>

          <h1 className="mt-2 font-sans text-3xl md:text-[42px] font-bold text-[#111110] tracking-tight">
            Property Investment Blog
          </h1>

          <p className="mt-2.5 font-sans text-[14.5px] text-[#666a73] max-w-xl leading-relaxed">
            Guides and market intel on buying and letting rental income
            properties in Bangalore — written by the VJR Estate team.
          </p>

          {/* Category filter pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 font-sans text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#0f172a] text-white shadow-sm"
                      : "bg-[#eef0f4] text-[#454952] hover:bg-[#e3dfd6] hover:text-[#111110]"
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Articles container */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 mt-10 space-y-12">
        {/* Editor's Pick */}
        {showEditorsPick && (
          <section>
            <h2 className="font-sans text-[15px] font-bold text-[#141413] mb-4">
              Editor&apos;s Pick
            </h2>

            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-2xl border border-[#e3e5eb] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#c9a96e]/70 hover:shadow-[0_24px_56px_rgba(0,0,0,0.1)]"
            >
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="grid md:grid-cols-12 items-stretch"
              >
                <div className="md:col-span-7 relative min-h-[260px] md:min-h-[340px] overflow-hidden bg-[#eaecef]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="md:col-span-5 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <span
                      className="inline-block font-sans text-[10px] font-semibold uppercase text-[#8a6d3b]"
                      style={{ letterSpacing: "0.18em" }}
                    >
                      {featuredPost.category}
                    </span>

                    <h3 className="mt-3 font-sans text-2xl md:text-[26px] font-bold text-[#141413] leading-snug transition-colors duration-300 group-hover:text-[#9a7234]">
                      {featuredPost.title}
                    </h3>

                    <p className="mt-3 font-sans text-[14px] text-[#666a73] leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#eef0f4] flex items-center justify-between text-[12px] font-sans text-[#7a7e87]">
                    <span className="inline-flex items-center gap-2">
                      <span>{featuredPost.date}</span>
                      <span>·</span>
                      <span>{featuredPost.readTime}</span>
                    </span>

                    <span
                      className="inline-flex items-center gap-1.5 font-semibold uppercase text-[#0f172a] transition-colors group-hover:text-[#a8854f]"
                      style={{ letterSpacing: "0.1em" }}
                    >
                      <span>Read</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          </section>
        )}

        {/* Article grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {visibleGridPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                className="group relative rounded-2xl border border-[#e3e5eb] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#c9a96e]/70 hover:shadow-[0_22px_50px_rgba(0,0,0,0.1)] flex flex-col"
              >
                {/* Gold hover accent bar */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"
                  style={{
                    background:
                      "linear-gradient(90deg, #a8854f 0%, #d4b882 50%, #a8854f 100%)",
                  }}
                />

                <Link href={`/blog/${post.slug}`} className="flex flex-col flex-1">
                  <div className="relative h-52 w-full overflow-hidden bg-[#eaecef]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span
                      className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 font-sans text-[10px] font-semibold uppercase text-[#1f1e1b] shadow-sm transition-colors duration-300 group-hover:bg-[#0f172a] group-hover:text-white"
                      style={{ letterSpacing: "0.08em" }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-sans text-[17px] font-bold text-[#141413] leading-snug transition-colors duration-300 group-hover:text-[#9a7234]">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 font-sans text-[13.5px] text-[#666a73] leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-5 border-t border-[#f0f1f5] flex items-center justify-between text-[12px] font-sans text-[#7a7e87]">
                      <span className="inline-flex items-center gap-2">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </span>

                      <span className="font-semibold text-[#a8854f] transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
