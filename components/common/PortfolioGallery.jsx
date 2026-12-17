"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Search, X, CheckCircle2, FolderOpen } from "lucide-react";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "@/data/portfolio";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";
import { PortfolioCard } from "@/components/common/PortfolioCard";
import { Button } from "@/components/common/Button";

export function PortfolioGallery({
  showSearch = false,
  initialCategory = "All",
  limit = null,
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (!activeItem) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveItem(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory ||
        item.secondaryCategories?.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.scope.some((s) => s.toLowerCase().includes(q))
      );
    });

    return limit ? list.slice(0, limit) : list;
  }, [selectedCategory, searchQuery, limit]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter work by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] rounded-sm border transition-all duration-200 cursor-pointer",
                  active
                    ? "bg-navy text-champagne border-navy"
                    : "bg-white text-navy/75 border-navy/15 hover:border-gold hover:text-navy"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search capabilities or cases..."
              aria-label="Search portfolio projects"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-navy/15 rounded-sm text-navy placeholder:text-muted focus:outline-none focus:border-gold"
            />
          </div>
        )}
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onSelect={setActiveItem}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-navy/10 rounded-sm p-12 text-center">
          <p className="text-base font-medium text-navy">
            No portfolio entries match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:text-navy underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Configurable External Portfolio Archive Bar */}
      {COMPANY.portfolioArchiveUrl && (
        <div className="mt-10 bg-white border border-gold/40 rounded-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FolderOpen className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-navy">
                Complete Campaign Portfolio Archive
              </p>
              <p className="text-xs text-muted">
                Browse additional creative reels, print layouts, and outdoor campaign decks.
              </p>
            </div>
          </div>
          <Button
            href={COMPANY.portfolioArchiveUrl}
            external
            variant="navy"
            size="sm"
            showArrow
          >
            Open Portfolio Archive
          </Button>
        </div>
      )}

      {/* Accessible Project Detail Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-gold/40 rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 p-2 bg-navy/90 text-white hover:text-gold rounded-sm transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-navy">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center gap-2">
                <span className="bg-gold text-navy text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm">
                  {activeItem.category}
                </span>
                <span className="bg-white/95 text-navy text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded-sm">
                  {activeItem.itemType}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {activeItem.client}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1 text-2xl sm:text-3xl font-semibold text-navy"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ink/85 leading-relaxed">
                  {activeItem.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-navy/10">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy mb-3">
                    Scope & Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {activeItem.scope.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-sm text-ink/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy mb-3">
                    Focus & Outcomes
                  </h4>
                  <ul className="space-y-2">
                    {activeItem.outcomes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-sm text-ink/85"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-offwhite border border-navy/10 rounded-sm p-4 text-xs text-muted leading-relaxed">
                {activeItem.profileContext}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <Button href="/contact" variant="gold" size="md" showArrow>
                  Discuss a Similar Campaign
                </Button>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-navy cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
