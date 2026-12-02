"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/format";

const NAV_LINKS = [
  { href: "/shop", label: "SHOP DROP 04" },
  { href: "/lookbook", label: "LOOKBOOK" },
  { href: "/info", label: "STUDIO & SHIPPING" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-obsidian/15 bg-bone/95 backdrop-blur-sm">
      {/* Top Announcement Strip */}
      <div className="border-b border-obsidian/10 bg-obsidian px-4 py-1.5 text-center font-mono text-[11px] tracking-widest text-bone uppercase">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
          {BRAND_CONFIG.seasonCode} LIVE NOW — COMPLIMENTARY SHIPPING OVER{" "}
          {formatPrice(BRAND_CONFIG.freeShippingThresholdCents)}
        </span>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-mono text-xs tracking-wider uppercase transition-colors",
                  active
                    ? "text-obsidian underline decoration-signal decoration-2 underline-offset-4"
                    : "text-concrete hover:text-obsidian"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-obsidian md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>MENU</span>
        </button>

        {/* Center Brand Wordmark */}
        <Link
          href="/"
          className="font-sans text-base font-bold tracking-[0.22em] text-obsidian uppercase sm:text-lg"
        >
          {BRAND_CONFIG.name}
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <span className="hidden font-mono text-[11px] tracking-widest text-concrete uppercase lg:inline">
            {BRAND_CONFIG.city}
          </span>
          <button
            type="button"
            onClick={openCart}
            className="group inline-flex items-center gap-2 border border-obsidian px-3 py-1.5 font-mono text-xs tracking-wider text-obsidian uppercase transition-colors hover:bg-obsidian hover:text-bone"
            aria-label={`Open shopping bag (${totalItems} items)`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>BAG ({totalItems})</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-obsidian/15 bg-bone px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs tracking-wider uppercase text-obsidian py-1"
            >
              HOME / INDEX
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs tracking-wider uppercase text-obsidian py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
