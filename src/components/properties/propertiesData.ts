export type PropertyCategory =
  | "PG Buildings"
  | "Residential Rentals"
  | "Commercial Properties";

export type PropertySort =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "income-desc"
  | "yield-desc";

export interface PropertyItem {
  id: string;
  title: string;
  category: PropertyCategory;
  area: string;
  listedBy: string;
  askingPriceCr: number;
  askingPriceLabel: string;
  rentalYieldPercent: number;
  monthlyIncomeLakhs: number;
  monthlyIncomeLabel: string;
  builtUpArea: string;
  units: string;
  khata: string;
  image: string;
  photoCount: number;
  order: number;
  freshlyListed?: boolean;
}

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  "PG Buildings",
  "Residential Rentals",
  "Commercial Properties",
];

export const SORT_OPTIONS: { id: PropertySort; label: string }[] = [
  { id: "newest", label: "Newest First" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "income-desc", label: "Rental Income: High to Low" },
  { id: "yield-desc", label: "Rental Yield: High to Low" },
];

export const PROPERTIES_LIST: PropertyItem[] = [
  {
    id: "pg-whitefield",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Whitefield, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 13,
    askingPriceLabel: "₹13 Cr",
    rentalYieldPercent: 9.2,
    monthlyIncomeLakhs: 10,
    monthlyIncomeLabel: "₹10L",
    builtUpArea: "—",
    units: "—",
    khata: "A Khata",
    image: "/images/properties/pg-whitefield.jpg",
    photoCount: 1,
    order: 1,
    freshlyListed: true,
  },
  {
    id: "pg-marathahalli",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Marathahalli, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 5.5,
    askingPriceLabel: "₹5.5 Cr",
    rentalYieldPercent: 8.5,
    monthlyIncomeLakhs: 3.9,
    monthlyIncomeLabel: "₹3.9L",
    builtUpArea: "1,200 sq.ft",
    units: "—",
    khata: "A Khata",
    image: "/images/properties/pg-marathahalli.jpg",
    photoCount: 1,
    order: 2,
    freshlyListed: true,
  },
  {
    id: "pg-munnekollal",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Munnekollal, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 11.5,
    askingPriceLabel: "₹11.5 Cr",
    rentalYieldPercent: 8.9,
    monthlyIncomeLakhs: 8.5,
    monthlyIncomeLabel: "₹8.5L",
    builtUpArea: "—",
    units: "—",
    khata: "A Khata",
    image: "/images/properties/pg-munnekollal.jpg",
    photoCount: 1,
    order: 3,
    freshlyListed: true,
  },
  {
    id: "pg-electronic-city",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Electronic City, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 3.8,
    askingPriceLabel: "₹3.8 Cr",
    rentalYieldPercent: 8.8,
    monthlyIncomeLakhs: 2.8,
    monthlyIncomeLabel: "₹2.8L",
    builtUpArea: "—",
    units: "—",
    khata: "E-Khata (A Khata)",
    image: "/images/properties/pg-electronic-city.jpg",
    photoCount: 1,
    order: 4,
    freshlyListed: true,
  },
  {
    id: "pg-kundalahalli",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Kundalahalli, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 12,
    askingPriceLabel: "₹12 Cr",
    rentalYieldPercent: 8.5,
    monthlyIncomeLakhs: 8.5,
    monthlyIncomeLabel: "₹8.5L",
    builtUpArea: "2,280 sq.ft",
    units: "70",
    khata: "A Khata",
    image: "/images/properties/pg-kundalahalli.jpg",
    photoCount: 1,
    order: 5,
  },
  {
    id: "pg-koramangala",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Koramangala, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 28,
    askingPriceLabel: "₹28 Cr",
    rentalYieldPercent: 6.4,
    monthlyIncomeLakhs: 15,
    monthlyIncomeLabel: "₹15L",
    builtUpArea: "5,535 sq.ft",
    units: "—",
    khata: "E-Khata (A Khata)",
    image: "/images/properties/pg-koramangala.jpg",
    photoCount: 1,
    order: 6,
  },
  {
    id: "pg-bellandur",
    title: "PG Building For Sale",
    category: "PG Buildings",
    area: "Bellandur, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 7.7,
    askingPriceLabel: "₹7.7 Cr",
    rentalYieldPercent: 9.0,
    monthlyIncomeLakhs: 5.8,
    monthlyIncomeLabel: "₹5.8L",
    builtUpArea: "—",
    units: "—",
    khata: "E-Khata (B Khata)",
    image: "/images/properties/pg-bellandur.jpg",
    photoCount: 1,
    order: 7,
  },
  {
    id: "res-indiranagar",
    title: "Residential Rental Block",
    category: "Residential Rentals",
    area: "Indiranagar, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 14.5,
    askingPriceLabel: "₹14.5 Cr",
    rentalYieldPercent: 6.8,
    monthlyIncomeLakhs: 8.2,
    monthlyIncomeLabel: "₹8.2L",
    builtUpArea: "6,400 sq.ft",
    units: "16",
    khata: "A Khata",
    image: "/images/properties/res-indiranagar.jpg",
    photoCount: 1,
    order: 8,
  },
  {
    id: "res-hsr",
    title: "Residential Rental Block",
    category: "Residential Rentals",
    area: "HSR Layout, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 9.8,
    askingPriceLabel: "₹9.8 Cr",
    rentalYieldPercent: 7.4,
    monthlyIncomeLakhs: 6.0,
    monthlyIncomeLabel: "₹6L",
    builtUpArea: "4,850 sq.ft",
    units: "18",
    khata: "E-Khata (A Khata)",
    image: "/images/properties/res-hsr.jpg",
    photoCount: 1,
    order: 9,
  },
  {
    id: "comm-whitefield",
    title: "Commercial Income Building",
    category: "Commercial Properties",
    area: "Whitefield, Bangalore",
    listedBy: "LISTED BY VJR ESTATE",
    askingPriceCr: 22,
    askingPriceLabel: "₹22 Cr",
    rentalYieldPercent: 8.2,
    monthlyIncomeLakhs: 15.0,
    monthlyIncomeLabel: "₹15L",
    builtUpArea: "11,200 sq.ft",
    units: "8",
    khata: "A Khata",
    image: "/images/properties/comm-whitefield.jpg",
    photoCount: 1,
    order: 10,
  },
];

export const FRESHLY_LISTED_PROPERTIES = PROPERTIES_LIST.filter(
  (item) => item.freshlyListed
);
