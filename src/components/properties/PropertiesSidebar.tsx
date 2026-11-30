"use client";

import {
  PROPERTY_CATEGORIES,
  SORT_OPTIONS,
  type PropertyCategory,
  type PropertySort,
} from "./propertiesData";

interface PropertiesSidebarProps {
  selectedCategories: PropertyCategory[];
  onToggleCategory: (category: PropertyCategory) => void;
  maxBudgetCr: number;
  onBudgetChange: (value: number) => void;
  sortBy: PropertySort;
  onSortChange: (sort: PropertySort) => void;
  onResetFilters: () => void;
}

const BUDGET_SLIDER_MAX = 30;

/** Left filter & sort sidebar matching the VJR Estate rental catalog UI. */
export function PropertiesSidebar({
  selectedCategories,
  onToggleCategory,
  maxBudgetCr,
  onBudgetChange,
  sortBy,
  onSortChange,
  onResetFilters,
}: PropertiesSidebarProps) {
  const budgetLabel =
    maxBudgetCr >= BUDGET_SLIDER_MAX ? "₹0 – 30 Cr+" : `₹0 – ${maxBudgetCr} Cr`;

  const hasActiveFilters =
    selectedCategories.length > 0 || maxBudgetCr < BUDGET_SLIDER_MAX;

  return (
    <aside className="w-full lg:w-[272px] flex-shrink-0 space-y-5">
      {/* Property Type */}
      <div className="rounded-2xl border border-[#e7e2d6] bg-[#faf8f4] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="font-sans text-[10px] font-semibold uppercase text-[#8a6d3b]"
            style={{ letterSpacing: "0.22em" }}
          >
            Property Type
          </span>
          <span className="h-px flex-1 bg-[#e5dfd2]" />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PROPERTY_CATEGORIES.map((category) => {
            const checked = selectedCategories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onToggleCategory(category)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                  checked
                    ? "border-[#0f172a] bg-[#0f172a] text-white shadow-sm"
                    : "border-[#e3ded3] bg-white text-[#33322e] hover:border-[#c9a96e]"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border flex-shrink-0 text-[10px] ${
                    checked
                      ? "border-white/40 bg-white/15 text-white"
                      : "border-[#d4cfc3] bg-white"
                  }`}
                >
                  {checked ? "✓" : ""}
                </span>
                <span className="leading-tight">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget */}
      <div className="rounded-2xl border border-[#e7e2d6] bg-[#faf8f4] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="font-sans text-[10px] font-semibold uppercase text-[#8a6d3b]"
            style={{ letterSpacing: "0.22em" }}
          >
            Budget
          </span>
          <span className="h-px flex-1 bg-[#e5dfd2]" />
        </div>

        <div className="inline-flex items-center rounded-full bg-[#0f172a] px-4 py-1.5 text-[12px] font-semibold text-white mb-4">
          {budgetLabel}
        </div>

        <input
          type="range"
          min={5}
          max={BUDGET_SLIDER_MAX}
          step={1}
          value={maxBudgetCr}
          onChange={(e) => onBudgetChange(Number(e.target.value))}
          aria-label="Maximum budget in Crores"
          className="w-full accent-[#c9a96e] cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] font-medium text-[#757168] mt-1.5">
          <span>₹0</span>
          <span>30 Cr+</span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 w-full rounded-xl border border-[#dfd9cc] bg-white py-2 text-[11px] font-semibold uppercase text-[#5c584e] hover:border-[#c9a96e] hover:text-[#141413] transition-colors cursor-pointer"
            style={{ letterSpacing: "0.12em" }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Sort By */}
      <div className="rounded-2xl border border-[#e7e2d6] bg-[#faf8f4] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="font-sans text-[10px] font-semibold uppercase text-[#8a6d3b]"
            style={{ letterSpacing: "0.22em" }}
          >
            Sort By
          </span>
          <span className="h-px flex-1 bg-[#e5dfd2]" />
        </div>

        <div className="space-y-1.5">
          {SORT_OPTIONS.map((option) => {
            const active = sortBy === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSortChange(option.id)}
                className={`w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-[13px] transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#0f172a] font-semibold text-white shadow-sm"
                    : "text-[#3f3d38] hover:bg-white hover:text-[#111110]"
                }`}
              >
                <span>{option.label}</span>
                {active && <span className="text-xs">✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

