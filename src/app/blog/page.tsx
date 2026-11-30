import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { BlogBentoShowcase } from "@/components/blog/BlogBentoShowcase";

export const metadata: Metadata = {
  title: "Developments & Milestones Blog | Kirpa Properties Dubai",
  description:
    "Explore Kirpa Properties engineering developments, structural milestones, off-plan tower updates, and luxury real estate handovers in Dubai.",
};

export default function BlogPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#f4f5f8]">
        <BlogBentoShowcase />
      </main>
      <Footer />
    </>
  );
}
