"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES } from "@/data/products";
import { cn } from "@/lib/format";
import type { CategorySlug, Product, SizeCode } from "@/types/store";

type SortOption = "featured" | "price-asc" | "price-desc";

const SIZE_FILTERS: Array<SizeCode | "ALL"> = ["ALL", "XS", "S", "M", "L", "XL", "OS"];

export function ShopCatalogClient({
  products,
  initialCategory = "all",
}: {
  products: Product[];
  initialCategory?: CategorySlug;
}) {
  const [category, setCategory] = useState<CategorySlug>(initialCategory);
  const [sizeFilter, setSizeFilter] = useState<SizeCode | "ALL">("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      if (category !== "all" && product.category !== category) {
        return false;
      }
      if (sizeFilter !== "ALL") {
        const hasStockInSize = product.variants.some(
          (v) => v.size === sizeFilter && v.stock > 0
        );
        if (!hasStockInSize) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceCents - b.priceCents);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceCents - a.priceCents);
    }
    return list;
  }, [products, category, sizeFilter, sortBy]);

  return (
    <div>
      {/* Filter & Sort Toolbar */}
      <div className="flex flex-col gap-4 border-y border-obsidian/15 py-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={cn(
                "border px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors",
                category === cat.slug
                  ? "border-obsidian bg-obsidian text-bone"
                  : "border-obsidian/20 bg-bone text-obsidian hover:border-obsidian"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Size & Sort Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] text-concrete uppercase mr-1">
              SIZE:
            </span>
            {SIZE_FILTERS.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSizeFilter(sz)}
                className={cn(
                  "min-w-7 border px-2 py-1 font-mono text-[11px] uppercase transition-colors",
                  sizeFilter === sz
                    ? "border-obsidian bg-obsidian text-bone"
                    : "border-obsidian/20 text-concrete hover:border-obsidian hover:text-obsidian"
                )}
              >
                {sz}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 font-mono text-[11px] text-concrete uppercase">
            <span>SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-obsidian/20 bg-bone px-2.5 py-1.5 font-mono text-xs text-obsidian uppercase focus:border-obsidian focus:outline-none"
            >
              <option value="featured">FEATURED</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between font-mono text-xs text-concrete uppercase">
        <span>
          SHOWING {filteredProducts.length} OF {products.length} GARMENTS
        </span>
        {(category !== "all" || sizeFilter !== "ALL") && (
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSizeFilter("ALL");
            }}
            className="text-obsidian underline underline-offset-4 hover:text-signal"
          >
            RESET FILTERS
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 border border-obsidian/15 bg-stone/40 p-12 text-center">
          <p className="font-mono text-xs tracking-widest text-concrete uppercase">
            NO GARMENTS MATCH THIS FILTER COMBINATION.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
