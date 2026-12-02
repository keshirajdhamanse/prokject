"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useCart } from "@/context/CartContext";
import { cn, formatPrice } from "@/lib/format";
import type { Product, SizeCode } from "@/types/store";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();

  const firstAvailableSize =
    product.variants.find((v) => v.stock > 0)?.size ?? product.variants[0].size;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeCode>(firstAvailableSize);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [openAccordion, setOpenAccordion] = useState<"specs" | "care" | "shipping">(
    "specs"
  );
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = product.variants.find((v) => v.size === selectedSize);
  const isOutOfStock = !selectedVariant || selectedVariant.stock === 0;

  function handleAddToBag() {
    if (isOutOfStock) return;
    addItem(product.id, selectedSize, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  function convertValue(raw: string): string {
    if (unit === "cm") return raw;
    // Skip values already in inches or ranges with dash
    if (raw.includes("–")) {
      const parts = raw.split("–").map((n) => Number(n.trim()));
      if (parts.every((n) => !Number.isNaN(n))) {
        return parts.map((n) => (n / 2.54).toFixed(1)).join("–");
      }
      return raw;
    }
    const num = Number(raw);
    if (Number.isNaN(num)) return raw;
    return (num / 2.54).toFixed(1);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav
        className="mb-6 flex items-center gap-2 font-mono text-[11px] text-concrete uppercase"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-obsidian">
          HOME
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-obsidian">
          DROP 04
        </Link>
        <span>/</span>
        <span className="text-obsidian">{product.sku}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-obsidian/15 bg-stone">
            <Image
              src={product.images[selectedImage] || product.images[0]}
              alt={`${product.name} view ${selectedImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-obsidian px-2.5 py-1 font-mono text-[11px] tracking-widest text-bone uppercase">
                {product.badge}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "relative aspect-[3/4] overflow-hidden border bg-stone transition-all",
                    selectedImage === idx
                      ? "border-obsidian ring-1 ring-obsidian"
                      : "border-obsidian/15 opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Specifications & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center justify-between font-mono text-xs text-concrete uppercase">
              <span>{product.collectionTag}</span>
              <span>SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight uppercase sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline justify-between border-b border-obsidian/15 pb-4">
              <p className="font-mono text-xl font-semibold text-obsidian">
                {formatPrice(product.priceCents)}
              </p>
              <span className="font-mono text-xs text-concrete uppercase">
                {product.fabricWeight}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-concrete">
              {product.description}
            </p>

            {/* Colorway */}
            <div className="mt-6">
              <p className="font-mono text-xs text-concrete uppercase">
                COLORWAY:{" "}
                <span className="font-semibold text-obsidian">{product.colorway}</span>
              </p>
              <div className="mt-2 inline-flex items-center gap-2 border border-obsidian p-1">
                <span
                  className="h-5 w-5 border border-obsidian/20"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="pr-2 font-mono text-[11px] uppercase">
                  {product.colorway}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-obsidian">
                  SELECT SIZE
                </span>
                <button
                  type="button"
                  onClick={() => setSizeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-obsidian underline underline-offset-4 hover:text-signal"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  SIZE & FIT SPEC
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-5 gap-2">
                {product.variants.map((variant) => {
                  const active = selectedSize === variant.size;
                  const soldOut = variant.stock === 0;
                  return (
                    <button
                      key={variant.size}
                      type="button"
                      disabled={soldOut}
                      onClick={() => setSelectedSize(variant.size)}
                      className={cn(
                        "border py-2.5 font-mono text-xs uppercase transition-colors",
                        soldOut
                          ? "cursor-not-allowed border-obsidian/10 bg-stone/50 text-concrete/40 line-through"
                          : active
                          ? "border-obsidian bg-obsidian text-bone font-semibold"
                          : "border-obsidian/25 bg-bone text-obsidian hover:border-obsidian"
                      )}
                    >
                      {variant.size}
                    </button>
                  );
                })}
              </div>

              {/* Live Stock & Model Context */}
              <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-concrete">
                <span>
                  {selectedVariant && selectedVariant.stock > 0
                    ? selectedVariant.stock <= 5
                      ? `ONLY ${selectedVariant.stock} LEFT IN SIZE ${selectedSize}`
                      : `IN STOCK — READY TO SHIP`
                    : "OUT OF STOCK"}
                </span>
                <span className="uppercase">{product.fit}</span>
              </div>

              <p className="mt-2 border-l-2 border-obsidian/30 pl-3 text-xs text-concrete">
                {product.modelNote}
              </p>
            </div>

            {/* Add to Bag Button */}
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={isOutOfStock}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-obsidian py-4 font-mono text-xs font-semibold tracking-widest text-bone uppercase transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:opacity-40"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" /> ADDED TO BAG
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  {isOutOfStock
                    ? "SOLD OUT"
                    : `ADD TO BAG — ${formatPrice(product.priceCents)}`}
                </>
              )}
            </button>

            {/* Fulfillment Reassurance */}
            <div className="mt-4 grid grid-cols-2 gap-2 border border-obsidian/15 bg-stone/60 p-3 font-mono text-[11px] text-obsidian uppercase">
              <div className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 shrink-0" />
                <span>{BRAND_CONFIG.dispatchEstimate}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{BRAND_CONFIG.returnWindowDays}-DAY RETURNS</span>
              </div>
            </div>

            {/* Spec Accordions */}
            <div className="mt-6 divide-y divide-obsidian/15 border-y border-obsidian/15">
              {/* Fabric & Construction */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "specs" ? "care" : "specs")
                  }
                  className="flex w-full items-center justify-between py-3.5 font-mono text-xs font-semibold uppercase"
                >
                  <span>FABRIC & CONSTRUCTION</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      openAccordion === "specs" && "rotate-180"
                    )}
                  />
                </button>
                {openAccordion === "specs" && (
                  <div className="pb-4 text-xs leading-relaxed text-concrete space-y-1.5">
                    <p>
                      <strong className="text-obsidian">Material:</strong>{" "}
                      {product.fabricComposition}
                    </p>
                    <p>
                      <strong className="text-obsidian">Weight:</strong>{" "}
                      {product.fabricWeight}
                    </p>
                    <p>
                      <strong className="text-obsidian">Finish:</strong>{" "}
                      {product.craftDetail}
                    </p>
                  </div>
                )}
              </div>

              {/* Care */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "care" ? "specs" : "care")
                  }
                  className="flex w-full items-center justify-between py-3.5 font-mono text-xs font-semibold uppercase"
                >
                  <span>GARMENT CARE</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      openAccordion === "care" && "rotate-180"
                    )}
                  />
                </button>
                {openAccordion === "care" && (
                  <ul className="list-disc pl-4 pb-4 text-xs leading-relaxed text-concrete space-y-1">
                    {product.careInstructions.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Shipping & Returns */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === "shipping" ? "specs" : "shipping"
                    )
                  }
                  className="flex w-full items-center justify-between py-3.5 font-mono text-xs font-semibold uppercase"
                >
                  <span>SHIPPING & RETURNS</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      openAccordion === "shipping" && "rotate-180"
                    )}
                  />
                </button>
                {openAccordion === "shipping" && (
                  <div className="pb-4 text-xs leading-relaxed text-concrete space-y-1.5">
                    <p>
                      Complimentary tracked shipping on orders over{" "}
                      {formatPrice(BRAND_CONFIG.freeShippingThresholdCents)}.
                      Standard shipping is{" "}
                      {formatPrice(BRAND_CONFIG.standardShippingCents)}.
                    </p>
                    <p>
                      Unworn items with original hangtags may be returned or
                      exchanged within {BRAND_CONFIG.returnWindowDays} days of
                      delivery.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related / Styled With */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-obsidian/15 pt-10">
          <p className="font-mono text-xs tracking-widest text-concrete uppercase">
            COMPLETE THE UNIFORM
          </p>
          <h2 className="mt-1 text-xl font-bold uppercase">PAIR WITH</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.slug}`}
                className="group border border-obsidian/15 bg-bone p-3 transition-colors hover:border-obsidian"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
                  <Image
                    src={rel.images[0]}
                    alt={rel.name}
                    fill
                    sizes="25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 font-mono text-[10px] text-concrete uppercase">
                  {rel.sku}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase group-hover:underline">
                    {rel.name}
                  </p>
                  <p className="font-mono text-xs font-semibold">
                    {formatPrice(rel.priceCents)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Flat Measurement Size Guide Modal */}
      {sizeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-obsidian/60 backdrop-blur-[2px]"
            onClick={() => setSizeModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg border border-obsidian bg-bone p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-obsidian/15 pb-4">
              <div>
                <p className="font-mono text-[11px] text-concrete uppercase">
                  FLAT GARMENT MEASUREMENTS
                </p>
                <h3 className="mt-1 text-lg font-bold uppercase">
                  {product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                className="border border-obsidian/20 p-1.5 hover:bg-obsidian hover:text-bone"
                aria-label="Close size chart"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="font-mono text-xs text-concrete uppercase">
                FIT: <span className="text-obsidian">{product.fit}</span>
              </p>
              <div className="inline-flex border border-obsidian/20 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setUnit("cm")}
                  className={cn(
                    "px-2.5 py-1 uppercase",
                    unit === "cm" ? "bg-obsidian text-bone" : "text-concrete"
                  )}
                >
                  CM
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("in")}
                  className={cn(
                    "px-2.5 py-1 uppercase",
                    unit === "in" ? "bg-obsidian text-bone" : "text-concrete"
                  )}
                >
                  IN
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto border border-obsidian/15">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-obsidian/15 bg-stone uppercase">
                  <tr>
                    <th className="px-3 py-2.5">SIZE</th>
                    <th className="px-3 py-2.5">
                      {product.measurementLabels.col1.replace("(cm)", `(${unit})`)}
                    </th>
                    <th className="px-3 py-2.5">
                      {product.measurementLabels.col2.replace("(cm)", `(${unit})`)}
                    </th>
                    <th className="px-3 py-2.5">
                      {product.measurementLabels.col3.replace("(cm)", `(${unit})`)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian/10">
                  {product.measurements.map((row) => (
                    <tr key={row.size}>
                      <td className="px-3 py-2.5 font-semibold">{row.size}</td>
                      <td className="px-3 py-2.5">
                        {convertValue(row.chestOrWaist)}
                      </td>
                      <td className="px-3 py-2.5">
                        {convertValue(row.lengthOrInseam)}
                      </td>
                      <td className="px-3 py-2.5">
                        {convertValue(row.shoulderOrHem)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 font-mono text-[11px] text-concrete">
              Measured flat across garment. Tolerance ±1.5 cm due to enzyme/pigment
              washing process.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
