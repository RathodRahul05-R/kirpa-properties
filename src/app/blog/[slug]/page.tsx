import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { BLOG_POSTS } from "@/components/blog/blogData";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#f8f9fb] text-[#141413] pt-28 pb-24 px-6 md:px-12">
        <article className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase text-[#7a7e87] hover:text-[#141413] transition-colors"
            style={{ letterSpacing: "0.12em" }}
          >
            <span>←</span>
            <span>Back to Milestones &amp; Blog</span>
          </Link>

          <div className="mt-6">
            <div className="flex items-center gap-2.5">
              {post.number && (
                <span className="inline-block rounded-full bg-[#061938] px-3 py-0.5 font-sans text-[11px] font-bold text-[#60a5fa]">
                  #{post.number}
                </span>
              )}
              {post.tag && (
                <span className="inline-block rounded-full bg-slate-200 px-3 py-0.5 font-sans text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                  {post.tag}
                </span>
              )}
              <span
                className="inline-block rounded-full bg-[#f97316] px-3.5 py-0.5 font-sans text-[10px] font-semibold uppercase text-white"
                style={{ letterSpacing: "0.12em" }}
              >
                {post.category}
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl md:text-[40px] font-extrabold text-[#111110] leading-tight tracking-tight">
              {post.title}
            </h1>

            <p className="mt-3 font-sans text-[13px] text-[#6e727c]">
              {post.date} · {post.readTime} · Kirpa Properties Engineering &amp; Advisory
            </p>
          </div>

          <div className="relative mt-8 h-72 md:h-[420px] w-full rounded-2xl overflow-hidden bg-[#eaecef] border border-[#e3e5eb] shadow-md">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>

          <p className="mt-8 font-sans text-[17px] text-[#2f3239] leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-8 border-t border-[#e3e5eb] pt-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-sans text-xl font-bold text-[#141413]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 font-sans text-[15.5px] text-[#4c5059] leading-[1.8]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-sans text-[16px] font-bold text-[#141413]">
                Interested in this development or Dubai investment opportunities?
              </p>
              <p className="mt-1 font-sans text-[13px] text-[#666a73]">
                Connect with the Kirpa Properties team for private advisory, site inspections, and off-plan allocation.
              </p>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center justify-center rounded-full bg-[#061938] px-6 py-2.5 font-sans text-[12px] font-semibold uppercase text-white hover:bg-[#0c2b5e] transition-colors flex-shrink-0"
              style={{ letterSpacing: "0.1em" }}
            >
              Meet Our Team →
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
