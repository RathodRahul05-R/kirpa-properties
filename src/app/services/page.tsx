import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { KirpaServicesShowcase } from "@/components/services/KirpaServicesShowcase";

export const metadata: Metadata = {
  title: "Real Estate & Investment Advisory Services | Kirpa Properties Dubai",
  description:
    "Explore Kirpa Properties full suite of real estate services in Dubai: off-plan investments, luxury villa acquisitions, commercial land, and NRI wealth portfolio management.",
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#f8f9fb]">
        <KirpaServicesShowcase />
      </main>
      <Footer />
    </>
  );
}
