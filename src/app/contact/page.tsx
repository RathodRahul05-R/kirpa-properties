import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata: Metadata = {
  title: "Contact VJR Estate | Get In Touch — Bangalore",
  description:
    "Connect with VJR Estate Properties Private Limited for rental income properties, PG buildings, and commercial assets across Bangalore.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <ContactExperience />
    </>
  );
}

