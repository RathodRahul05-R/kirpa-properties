import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfair = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kirpa Development Group — Premium Residences & Estates",
  description:
    "Since 1998, Kirpa Development Group has crafted landmark residences where architecture meets the horizon. Discover our portfolio of premium homes built to endure.",
  keywords: ["Kirpa", "luxury real estate", "beachfront homes", "residential developer", "premium construction"],
  openGraph: {
    title: "Kirpa Development Group",
    description: "Where life is built to be lived in.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-black text-ivory overflow-x-clip antialiased">
        {children}
        <Footer />
      </body>
    </html>
  );
}
