export type BlogCategory =
  | "Development"
  | "Off-Plan"
  | "Investment"
  | "Engineering"
  | "Commercial";

export const BLOG_CATEGORIES = [
  "All",
  "Development",
  "Off-Plan",
  "Investment",
  "Engineering",
  "Commercial",
] as const;

export interface BlogSectionContent {
  heading: string;
  body: string;
}

export interface BentoCardData {
  id: string;
  number?: string;
  tag: string;
  title: string;
  subtitle?: string;
  image: string;
  slug: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  col: 1 | 2 | 3 | 4;
  heightClass: string;
}

export interface BlogPost {
  slug: string;
  number?: string;
  title: string;
  excerpt: string;
  tag?: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  image: string;
  sections: BlogSectionContent[];
  featured?: boolean;
}

export const BENTO_BLOG_CARDS: BentoCardData[] = [
  // Column 1
  {
    id: "card-02",
    number: "02",
    tag: "NELA 1",
    title: "Block B1000 Rising",
    subtitle: "Structural steel and precast panels come together",
    image: "/images/blog/tower-rising.jpg",
    slug: "block-b1000-rising",
    category: "Development",
    date: "18 Nov 2026",
    readTime: "4 min read",
    col: 1,
    heightClass: "h-[420px]",
  },
  {
    id: "card-03",
    number: "03",
    tag: "NELA 2",
    title: "NELA 2 Structural Works",
    subtitle: "Deep excavation, foundation rebar and casting milestone",
    image: "/images/blog/structural-works.jpg",
    slug: "nela-2-structural-works",
    category: "Engineering",
    date: "14 Nov 2026",
    readTime: "5 min read",
    col: 1,
    heightClass: "h-[260px]",
  },

  // Column 2
  {
    id: "card-08",
    tag: "BIKANER HOUSE",
    title: "Safety Awareness Rally",
    subtitle: "Executive summit & QHSE compliance on site delivery",
    image: "/images/blog/boardroom-summit.jpg",
    slug: "safety-awareness-rally",
    category: "Commercial",
    date: "10 Nov 2026",
    readTime: "3 min read",
    col: 2,
    heightClass: "h-[260px]",
  },
  {
    id: "card-12",
    number: "12",
    tag: "NELA 1",
    title: "Block B900 Handover",
    subtitle: "Palm Jumeirah beachfront luxury residence handover milestone",
    image: "/images/blog/palm-villa.jpg",
    slug: "block-b900-handover",
    category: "Off-Plan",
    date: "06 Nov 2026",
    readTime: "6 min read",
    col: 2,
    heightClass: "h-[420px]",
  },

  // Column 3
  {
    id: "card-16",
    tag: "WATERFRONT",
    title: "Pallet Storage Bay",
    subtitle: "Sobha Hartland waterfront lagoon master development",
    image: "/images/blog/waterfront-lagoon.jpg",
    slug: "pallet-storage-bay",
    category: "Development",
    date: "02 Nov 2026",
    readTime: "4 min read",
    col: 3,
    heightClass: "h-[160px]",
  },
  {
    id: "card-19",
    number: "19",
    tag: "NELA 1",
    title: "Reach Truck Aisle",
    subtitle: "High-bay logistics distribution centre operations live",
    image: "/images/blog/logistics-aisle.jpg",
    slug: "reach-truck-aisle",
    category: "Commercial",
    date: "28 Oct 2026",
    readTime: "5 min read",
    col: 3,
    heightClass: "h-[175px]",
  },
  {
    id: "card-20",
    number: "20",
    tag: "NELA 1",
    title: "Distribution Centre Aerial",
    subtitle: "Strategic multi-modal industrial park expansion in Dubai South",
    image: "/images/blog/aerial-masterplan.jpg",
    slug: "distribution-centre-aerial",
    category: "Investment",
    date: "22 Oct 2026",
    readTime: "4 min read",
    col: 3,
    heightClass: "h-[195px]",
  },
  {
    id: "card-21",
    number: "21",
    tag: "ENGINEERING",
    title: "Structural Roof Truss",
    subtitle: "Long-span steel canopy structural installation",
    image: "/images/blog/canopy-roof.jpg",
    slug: "structural-roof-truss",
    category: "Engineering",
    date: "16 Oct 2026",
    readTime: "3 min read",
    col: 3,
    heightClass: "h-[122px]",
  },

  // Column 4
  {
    id: "card-26",
    number: "26",
    tag: "NELA 2",
    title: "Deep Racking Structure",
    subtitle: "Dubai Marina super-tower high-yield branded residences",
    image: "/images/blog/marina-tower.jpg",
    slug: "deep-racking-structure",
    category: "Off-Plan",
    date: "12 Oct 2026",
    readTime: "5 min read",
    col: 4,
    heightClass: "h-[464px]",
  },
  {
    id: "card-27",
    number: "27",
    tag: "INTERIOR",
    title: "Private Client Atrium",
    subtitle: "Fluted travertine and architectural lighting handover",
    image: "/images/blog/gallery-atrium.jpg",
    slug: "private-client-atrium",
    category: "Investment",
    date: "05 Oct 2026",
    readTime: "4 min read",
    col: 4,
    heightClass: "h-[216px]",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "block-b1000-rising",
    number: "02",
    tag: "NELA 1",
    featured: true,
    title: "Block B1000 Rising: Structural Steel & Precast Facade Assembly",
    excerpt:
      "A deep dive into the engineering execution of Block B1000, detailing precision precast installation, high-performance thermal glazing, and accelerated floor cycles.",
    category: "Development",
    date: "18 Nov 2026",
    readTime: "4 min read",
    image: "/images/blog/tower-rising.jpg",
    sections: [
      {
        heading: "Engineering Velocity & Precision",
        body: "Block B1000 showcases the advantages of modern precast architectural panels combined with composite steel framing. By moving fabrication into factory-controlled environments, vertical assembly times have been compressed by 35% compared to traditional in-situ methods.",
      },
      {
        heading: "Acoustic and Thermal Performance",
        body: "The tower integrates double-laminated low-E curtain glazing designed to withstand peak desert irradiance while delivering exceptional acoustic dampening for high-density urban settings.",
      },
      {
        heading: "Quality Benchmarks & Inspection",
        body: "Every precast module undergoes digital 3D laser verification prior to crane hoisting, ensuring millimeter tolerances across expansion joints and MEP penetrations.",
      },
    ],
  },
  {
    slug: "nela-2-structural-works",
    number: "03",
    tag: "NELA 2",
    title: "NELA 2 Structural Works: Substructure & Raft Foundation",
    excerpt:
      "Monitoring the pour of continuous raft foundations, rebar density controls, and deep perimeter shoring across the NELA 2 development sector.",
    category: "Engineering",
    date: "14 Nov 2026",
    readTime: "5 min read",
    image: "/images/blog/structural-works.jpg",
    sections: [
      {
        heading: "Mass Concrete Pour Strategy",
        body: "A monolithic 4,800 m³ raft foundation pour was executed over 36 consecutive hours, deploying dual on-site batching plants and continuous temperature monitoring via embedded thermistors.",
      },
      {
        heading: "High-Tensile Rebar Networks",
        body: "Reinforcement cages were prefabricated off-axis to maintain strict bar spacing, ensuring concrete flowability without honeycombing around high-stress shear walls.",
      },
      {
        heading: "Groundwater and Diaphragm Shoring",
        body: "Deep secant pile cut-off walls prevent lateral hydrostatic pressures, safeguarding adjacent infrastructure throughout excavation and basements construction.",
      },
    ],
  },
  {
    slug: "safety-awareness-rally",
    tag: "BIKANER HOUSE",
    title: "Safety Awareness Rally & QHSE Site Benchmarks",
    excerpt:
      "Institutional review of zero-harm safety protocols, contractor training rallies, and modern digital site surveillance across our project portfolio.",
    category: "Commercial",
    date: "10 Nov 2026",
    readTime: "3 min read",
    image: "/images/blog/boardroom-summit.jpg",
    sections: [
      {
        heading: "Zero-Incident Culture",
        body: "Safety at Kirpa Properties is non-negotiable. Regular awareness rallies bring together site engineers, trade subcontractors, and executive leadership to align on hazard identification and emergency response procedures.",
      },
      {
        heading: "Real-Time Sensor Monitoring",
        body: "Wearable heat-stress monitors and AI-assisted perimeter cameras actively check PPE compliance and crane swing perimeters, maintaining accident-free track records over multi-million work hours.",
      },
      {
        heading: "Contractor Accountability",
        body: "Subcontractor pre-qualification incorporates stringent safety track records, safety officer ratios, and weekly third-party safety audits.",
      },
    ],
  },
  {
    slug: "block-b900-handover",
    number: "12",
    tag: "NELA 1",
    title: "Block B900 Handover: Palm Jumeirah Ultra-Luxury Residence",
    excerpt:
      "Final handover inspection and snagging completion for our signature beachfront villa development on Palm Jumeirah, Dubai.",
    category: "Off-Plan",
    date: "06 Nov 2026",
    readTime: "6 min read",
    image: "/images/blog/palm-villa.jpg",
    sections: [
      {
        heading: "Turnkey Luxury Delivery",
        body: "Block B900 represents the pinnacle of private residential architecture. Handover involves rigorous 400-point MEP, acoustic, and joinery commissioning to deliver an effortless owner transition.",
      },
      {
        heading: "Beachfront Engineering Resiliency",
        body: "Marine-grade stainless steel fixtures, salt-resistant exterior render systems, and private beach revetments ensure the estate thrives in the coastal microclimate.",
      },
      {
        heading: "Smart Home Integration",
        body: "Fully centralized KNX home automation coordinates climate, motorized sun louvers, infinity pool water chemistry, and biometric access controls seamlessly.",
      },
    ],
  },
  {
    slug: "pallet-storage-bay",
    tag: "WATERFRONT",
    title: "Pallet Storage Bay: Sobha Hartland Lagoon Launch",
    excerpt:
      "Unveiling the master waterfront enclave featuring crystal lagoons, landscaped boardwalks, and world-class residential amenities.",
    category: "Development",
    date: "02 Nov 2026",
    readTime: "4 min read",
    image: "/images/blog/waterfront-lagoon.jpg",
    sections: [
      {
        heading: "Resort-Style Waterfront Living",
        body: "The master community blends tranquil crystal-clear swimmable lagoons with luxury mid-rise and high-rise apartments, surrounded by lush parklands just 10 minutes from Downtown Dubai.",
      },
      {
        heading: "Investor Yield Projections",
        body: "Waterfront developments continue to lead Dubai capital appreciation tables, yielding 8.5% to 10.2% net short-term and long-term rental returns for global buyers.",
      },
      {
        heading: "Comprehensive Lifestyle Infrastructure",
        body: "International schools, yacht marinas, retail boulevards, and dedicated cycle tracks are woven directly into the waterfront master plan.",
      },
    ],
  },
  {
    slug: "reach-truck-aisle",
    number: "19",
    tag: "NELA 1",
    title: "Reach Truck Aisle: Next-Gen Logistics Operations",
    excerpt:
      "Optimizing narrow-aisle logistics flow, high-bay structural storage, and automated fleet integration for commercial asset efficiency.",
    category: "Commercial",
    date: "28 Oct 2026",
    readTime: "5 min read",
    image: "/images/blog/logistics-aisle.jpg",
    sections: [
      {
        heading: "High-Density Storage Geometry",
        body: "Modern Grade-A industrial logistics parks demand 14-meter clear ceiling heights and super-flat FM2-standard concrete flooring to support articulated reach trucks operating at peak efficiency.",
      },
      {
        heading: "Energy-Efficient LED & Thermal Envelopes",
        body: "Insulated sandwich panel walls and motion-activated linear LED lighting reduce facility power consumption by up to 42%, dramatically lowering operational overhead for commercial tenants.",
      },
      {
        heading: "Strategic Tenant Retention",
        body: "Institutional logistics tenants value proximity to major air cargo hubs and sea ports, underpinning long-term 10-year triple net leases.",
      },
    ],
  },
  {
    slug: "distribution-centre-aerial",
    number: "20",
    tag: "NELA 1",
    title: "Distribution Centre Aerial: Dubai South Logistics Corridor",
    excerpt:
      "Aerial overview of master-planned industrial connectivity linking Al Maktoum International Airport with Jebel Ali Port.",
    category: "Investment",
    date: "22 Oct 2026",
    readTime: "4 min read",
    image: "/images/blog/aerial-masterplan.jpg",
    sections: [
      {
        heading: "The World's Largest Airport Ecosystem",
        body: "Dubai South is emerging as the epicenter of Middle Eastern commerce, anchored by the expansion of Al Maktoum International Airport with an ultimate capacity of 260 million passengers and 12 million tons of cargo.",
      },
      {
        heading: "Commercial Land Transactions",
        body: "Kirpa Properties guides Indian and overseas HNIs in acquiring prime industrial plots, logistics warehouses, and mixed-use commercial free-zone titles.",
      },
      {
        heading: "Capital Appreciation Horizon",
        body: "Land values within the Dubai South logistics corridor have surged by 28% year-on-year, driven by multinational supply chain relocations.",
      },
    ],
  },
  {
    slug: "structural-roof-truss",
    number: "21",
    tag: "ENGINEERING",
    title: "Structural Roof Truss: Long-Span Engineering Showcase",
    excerpt:
      "Examining parametric steel truss geometry, wind load dissipation, and architectural skylight integration across large-format structures.",
    category: "Engineering",
    date: "16 Oct 2026",
    readTime: "3 min read",
    image: "/images/blog/canopy-roof.jpg",
    sections: [
      {
        heading: "Parametric Geometry & Load Optimization",
        body: "Lightweight tubular steel trusses span 48 meters without intermediate columns, providing uninterrupted column-free interior floor plates for premium event and commercial spaces.",
      },
      {
        heading: "Solar Shading & Daylight Harvesting",
        body: "Integrated ceramic-fritted glass baffles eliminate interior solar glare while reducing HVAC chiller loads during peak summer months.",
      },
      {
        heading: "Seismic and Thermal Expansion Joints",
        body: "Custom spherical elastomeric bearings accommodate substantial thermal elongation and minor seismic displacements without stressing the primary concrete superstructure.",
      },
    ],
  },
  {
    slug: "deep-racking-structure",
    number: "26",
    tag: "NELA 2",
    title: "Deep Racking Structure: Dubai Marina High-Rise Super-Tower",
    excerpt:
      "Architectural milestone update on the branded residential tower overlooking Dubai Marina and Arabian Gulf waters.",
    category: "Off-Plan",
    date: "12 Oct 2026",
    readTime: "5 min read",
    image: "/images/blog/marina-tower.jpg",
    sections: [
      {
        heading: "Iconic Vertical Architecture",
        body: "Rising over 70 stories above the Dubai Marina skyline, this super-tower combines aerodynamic curved balconies with ultra-clear acoustic glazing to frame unobstructed marina views.",
      },
      {
        heading: "Branded Hospitality Services",
        body: "Residents enjoy dedicated concierge services, valet parking, private infinity pools on high sky-decks, and private resident dining lounges.",
      },
      {
        heading: "Off-Plan Payment Structure",
        body: "Structured with favorable 60/40 payment plans linked directly to certified RERA construction milestones, ensuring full investor capital security under Dubai Land Department escrow.",
      },
    ],
  },
  {
    slug: "private-client-atrium",
    number: "27",
    tag: "INTERIOR",
    title: "Private Client Atrium: Travertine Elegance & Advisory Suite",
    excerpt:
      "Inside Kirpa Properties' flagship client gallery, designed with natural fluted stone, ambient cove lighting, and private investment suites.",
    category: "Investment",
    date: "05 Oct 2026",
    readTime: "4 min read",
    image: "/images/blog/gallery-atrium.jpg",
    sections: [
      {
        heading: "Tactile Architectural Materiality",
        body: "Crafted from Italian Navona travertine and brushed champagne brass, the interior environment balances institutional confidence with intimate private advisory hospitality.",
      },
      {
        heading: "Bespoke NRI Investor Consultation",
        body: "Our private advisory suites host personalized portfolio consultations, property deed verification, Golden Visa processing, and off-plan allocation meetings.",
      },
      {
        heading: "Holistic Family Office Advisory",
        body: "Beyond simple real estate brokerage, Kirpa Properties assists client families with cross-border tax considerations, rental yields management, and estate continuity.",
      },
    ],
  },
];
