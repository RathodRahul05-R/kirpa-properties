import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Team3DCarousel } from "@/components/team/Team3DCarousel";

export const metadata: Metadata = {
  title: "Meet Our Team — Kirpa Properties",
  description:
    "Meet the founders, leaders, and real estate consultants driving Kirpa Properties. Specializing in off-plan, land transactions, and strategic investments across Dubai.",
  keywords: [
    "Kirpa Properties Team",
    "Manpreet Kaur",
    "Dr Jai Chatha",
    "Dubai Real Estate Team",
    "Off-plan Consultants Dubai",
  ],
};

export default function TeamPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white pt-12">
        <Team3DCarousel />
      </main>
    </>
  );
}
