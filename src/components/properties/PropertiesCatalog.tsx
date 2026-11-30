"use client";

import { useMemo, useState } from "react";
import {
  PROPERTIES_LIST,
  PROPERTY_CATEGORIES,
  SORT_OPTIONS,
  type PropertyCategory,
  type PropertySort,
} from "./propertiesData";
import { PropertiesSidebar } from "./PropertiesSidebar";
import { PropertyCard } from "./PropertyCard";

interface PropertiesCatalogProps {
  initialCategory?: PropertyCategory;
}

/** Interactive VJR Estate Bangalore Rental Income Properties catalog. */
export function PropertiesCatalog({ initialCategory }: PropertiesCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<PropertyCategory[]>(
    initialCategory ? [initialCategory] : []
  );
  const [maxBudgetCr, setMaxBudgetCr] = useState(30);
  const [sortBy, setSortBy] = useState<PropertySort>("newest");

  const handleToggleCategory = (category: PropertyCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setMaxBudgetCr(30);
    setSortBy("newest");
  };

  const cycleSort = () => {
    const idx = SORT_OPTIONS.findIndex((option) => option.id === sortBy);
    const next = SORT_OPTIONS[(idx + 1) % SORT_OPTIONS.length];
    setSortBy(next.id);
  };

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = PROPERTIES_LIST.filter((item) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(item.category);
      const budgetMatch =
        maxBudgetCr >= 30 || item.askingPriceCr <= maxBudgetCr;
      const searchMatch =
        q === "" ||
        item.area.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.khata.toLowerCase().includes(q);

      return categoryMatch && budgetMatch && searchMatch;
    });

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.askingPriceCr - b.askingPriceCr;
        case "price-desc":
          return b.askingPriceCr - a.askingPriceCr;
        case "income-desc":
          return b.monthlyIncomeLakhs - a.monthlyIncomeLakhs;
        case "yield-desc":
          return b.rentalYieldPercent - a.rentalYieldPercent;
        default:
          return a.order - b.order;
      }
    });
  }, [searchQuery, selectedCategories, maxBudgetCr, sortBy]);

  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.id === sortBy)?.label ?? "Newest First";

  const groupedByCategory = useMemo(() => {
    return PROPERTY_CATEGORIES.map((category) => ({
      category,
      items: filteredProperties.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0);
  }, [filteredProperties]);

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#141413] pt-24 pb-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        {/* Top search & sort pill bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 flex items-center gap-3 rounded-full border border-[#e3dfd4] bg-white px-2.5 py-2 shadow-[0_3px_14px_rgba(0,0,0,0.04)] focus-within:border-[#c9a96e]">
            <span className="w-9 h-9 rounded-full bg-[#0f172a] text-white flex items-center justify-center flex-shrink-0">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any Bangalore area..."
              aria-label="Search Bangalore properties"
              className="w-full bg-transparent text-[14px] text-[#141413] placeholder:text-[#8c887f] outline-none pr-3"
            />
          </div>

          <button
            type="button"
            onClick={cycleSort}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e3dfd4] bg-white px-5 py-3 text-[12px] font-semibold uppercase text-[#1f1e1b] shadow-[0_3px_14px_rgba(0,0,0,0.04)] hover:border-[#c9a96e] transition-colors cursor-pointer"
            style={{ letterSpacing: "0.1em" }}
          >
            <span>⇅</span>
            <span>Sort</span>
          </button>
        </div>

        {/* Sidebar + Grid */}
        <div className="mt-8 flex flex-col lg:flex-row gap-8 items-start">
          <PropertiesSidebar
            selectedCategories={selectedCategories}
            onToggleCategory={handleToggleCategory}
            maxBudgetCr={maxBudgetCr}
            onBudgetChange={setMaxBudgetCr}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
          />

          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-wrap items-end justify-between gap-2 pb-5 border-b border-[#e8e4da]">
              <div>
                <h1 className="font-sans text-2xl md:text-[28px] font-bold text-[#141413] tracking-tight">
                  Rental Income Properties
                </h1>
                <p className="mt-1 font-sans text-[13px] text-[#757168]">
                  {filteredProperties.length}{" "}
                  {filteredProperties.length === 1 ? "property" : "properties"}{" "}
                  available in Bangalore
                </p>
              </div>
              <span className="font-sans text-[12px] font-medium text-[#757168]">
                {activeSortLabel}
              </span>
            </div>

            {groupedByCategory.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-[#e7e2d6] bg-white p-12 text-center">
                <p className="font-serif text-2xl text-[#141413]">
                  No properties match your filters
                </p>
                <p className="mt-2 font-sans text-[14px] text-[#757168]">
                  Try adjusting your area search, property type, or budget range.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center rounded-full bg-[#0f172a] px-6 py-2.5 text-[12px] font-semibold uppercase text-white hover:bg-[#1e293b] transition-colors cursor-pointer"
                  style={{ letterSpacing: "0.1em" }}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-10">
                {groupedByCategory.map((group) => (
                  <section key={group.category}>
                    <h2 className="font-sans text-[19px] font-semibold text-[#141413] mb-4">
                      {group.category}{" "}
                      <span className="font-normal text-[15px] text-[#7c786f]">
                        ({group.items.length})
                      </span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {group.items.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

