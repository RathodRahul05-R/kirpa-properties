export const ABOUT_KIRPA = {
  eyebrow: "About Kirpa Properties",
  headlineLead: "Your trusted partner in",
  headlineAccent: "Dubai's real estate market.",
  foundedBadge: "Founded March 2025 · Dubai, UAE",
  summary:
    "We specialize in simplifying real estate investments by offering a transparent, hands-on approach to property acquisition and management.",
  paragraphs: [
    "Welcome to Kirpa Properties, your trusted partner in Dubai's real estate market. Founded in March 2025, we specialize in simplifying real estate investments by offering a transparent, hands-on approach to property acquisition and management. Our expertise includes off-plan investments, land transactions, and strategic portfolio building.",
    "At Kirpa Properties, we aim to provide long-term advisory to our clients, offering carefully selected opportunities and end-to-end support. Our team is committed to making your real estate investment journey as seamless and successful as possible.",
    "We cater specifically to Indians and Punjabis living abroad with a keen interest in investing in Dubai's booming real estate market. Whether you're a first-time investor or looking to expand your portfolio, we're here to guide you every step of the way.",
  ],
  specializations: [
    "Off-Plan Investments",
    "Land Transactions",
    "Strategic Portfolio Building",
    "Property Acquisition",
    "Hands-On Management",
    "Indians & Punjabis Abroad",
  ],
  cta: {
    label: "Meet Our Team",
    href: "https://www.kirpaproperties.com/",
  },
  highlights: [
    {
      metric: "March 2025",
      title: "Founded in Dubai",
      description: "Modern, transparent advisory built for today's dynamic property landscape.",
    },
    {
      metric: "Off-Plan & Land",
      title: "Strategic Asset Sourcing",
      description: "Carefully vetted developer releases, land transactions, and capital growth plays.",
    },
    {
      metric: "End-to-End",
      title: "Lifecycle Support",
      description: "Hands-on guidance from initial evaluation and paperwork through to asset management.",
    },
    {
      metric: "Global NRIs",
      title: "Indians & Punjabis Abroad",
      description: "Tailored investment advisory built specifically for global diaspora wealth.",
    },
  ],
} as const;

export const ABOUT_INTRO = {
  eyebrow: ABOUT_KIRPA.eyebrow,
  headlineLead: ABOUT_KIRPA.headlineLead,
  headlineAccent: ABOUT_KIRPA.headlineAccent,
  summary: ABOUT_KIRPA.summary,
};

export const WHO_WE_ARE = {
  assetClasses: [
    "Off-Plan Investments",
    "Land Transactions",
    "Strategic Portfolio Building",
    "Luxury Beachfront Handovers",
  ],
  eyebrow: "WHO WE ARE",
  heading: "Specialist Real Estate Advisory in Dubai",
  paragraphs: ABOUT_KIRPA.paragraphs,
  headquartersNote: "Headquartered in Dubai · Serving Global Investors & NRIs",
};

export interface FounderInfo {
  name: string;
  role: string;
  attribution: string;
  eyebrow: string;
  image: string;
  paragraphs: string[];
}

export interface FounderStat {
  label: string;
  value: number;
  suffix: string;
  decimals: number;
}

export const FOUNDER: FounderInfo = {
  name: "Vijay Ram Illa",
  role: "Founder & CEO",
  attribution: "Founder & Managing Director · Kirpa Properties",
  eyebrow: "EXECUTIVE LEADERSHIP",
  image: "/images/about-kirpa.jpg",
  paragraphs: [
    "With over two decades of international real estate and engineering expertise, Vijay Ram Illa leads Kirpa Properties with a commitment to transparent, institutional-grade property acquisition across Dubai.",
    "Our advisory bridges global capital with prime off-plan developments, luxury beachfront handovers, and high-yielding commercial assets.",
  ],
};

export const FOUNDER_STATS: FounderStat[] = [
  { label: "Years Experience", value: 20, suffix: "+", decimals: 0 },
  { label: "Sq. Ft. Delivered", value: 3.1, suffix: "M", decimals: 1 },
  { label: "Client Satisfaction", value: 99, suffix: "%", decimals: 0 },
  { label: "Portfolio Value", value: 850, suffix: "M+", decimals: 0 },
];

