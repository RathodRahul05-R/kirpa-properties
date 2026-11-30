"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/components/blog/blogData";

/** "Latest From Our Blog" 3-card preview section below Freshly Listed Opportunities. */
export function LatestBlogSection() {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="relative bg-white text-[#141413] border-t border-[#ece8df] py-16 md:py-22 px-6 md:px-14">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-sans text-2xl md:text-[34px] font-bold text-[#141413] tracking-tight">
              Latest From Our Blog
            </h2>
          </div>

          <Link
            href="/blog"
            className="self-start md:self-auto font-sans text-[11px] font-semibold uppercase text-[#141413] border-b border-[#141413] pb-1 transition-colors hover:text-[#a8854f] hover:border-[#a8854f]"
            style={{ letterSpacing: "0.14em" }}
          >
            View All Articles
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {previewPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              className="group relative rounded-2xl border border-[#ece8df] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#c9a96e]/70 hover:shadow-[0_22px_50px_rgba(0,0,0,0.1)] flex flex-col"
            >
              {/* Gold top highlight bar on hover */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"
                style={{
                  background:
                    "linear-gradient(90deg, #a8854f 0%, #d4b882 50%, #a8854f 100%)",
                }}
              />

              <Link href={`/blog/${post.slug}`} className="flex flex-col flex-1">
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden bg-[#ebe7de]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span
                    className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 font-sans text-[10px] font-semibold uppercase text-[#1f1e1b] shadow-sm transition-colors duration-300 group-hover:bg-[#0f172a] group-hover:text-white"
                    style={{ letterSpacing: "0.08em" }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-sans text-[18px] font-bold text-[#141413] leading-snug transition-colors duration-300 group-hover:text-[#9a7234]">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 font-sans text-[13.5px] text-[#6a665d] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between text-[12px] font-sans">
                    <span className="inline-flex items-center gap-1.5 text-[#7a766d]">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>{post.readTime}</span>
                    </span>

                    <span
                      className="inline-flex items-center gap-1.5 font-semibold uppercase text-[#a8854f] transition-colors duration-300 group-hover:text-[#141413]"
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
          ))}
        </div>
      </div>
    </section>
  );
}

