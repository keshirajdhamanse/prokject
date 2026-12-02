"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Minus, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotalCents,
    shippingCents,
    freeShippingRemainingCents,
    freeShippingProgress,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleCheckout() {
    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            size: item.size,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setCheckoutError(data.error || "Unable to start checkout.");
        setIsCheckingOut(false);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setCheckoutError("Stripe checkout URL was not returned.");
        setIsCheckingOut(false);
      }
    } catch {
      setCheckoutError("Network error starting checkout. Please try again.");
      setIsCheckingOut(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-obsidian/20 bg-bone shadow-2xl"
        aria-label="Shopping Bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-obsidian/15 px-5 py-4">
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-obsidian">
              YOUR BAG ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
            <p className="mt-0.5 font-mono text-[11px] text-concrete uppercase">
              {BRAND_CONFIG.dispatchEstimate}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="border border-obsidian/20 p-1.5 text-obsidian transition-colors hover:bg-obsidian hover:text-bone"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-obsidian/15 bg-stone/70 px-5 py-3">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase">
            {freeShippingRemainingCents === 0 && subtotalCents > 0 ? (
              <span className="text-obsidian font-medium">
                COMPLIMENTARY TRACKED SHIPPING UNLOCKED
              </span>
            ) : (
              <span className="text-concrete">
                ADD{" "}
                <strong className="text-obsidian">
                  {formatPrice(freeShippingRemainingCents)}
                </strong>{" "}
                FOR FREE SHIPPING
              </span>
            )}
            <span className="text-concrete">{freeShippingProgress}%</span>
          </div>
          <div className="mt-2 h-1 w-full bg-hairline">
            <div
              className="h-full bg-obsidian transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-mono text-xs tracking-widest uppercase text-concrete">
                YOUR BAG IS CURRENTLY EMPTY
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-mono text-xs tracking-widest text-bone uppercase transition-colors hover:bg-signal"
              >
                EXPLORE DROP 04 <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-obsidian/10">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="relative h-24 w-20 shrink-0 overflow-hidden border border-obsidian/10 bg-stone"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={closeCart}
                          className="text-sm font-medium leading-tight text-obsidian hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 font-mono text-[11px] text-concrete uppercase">
                          SIZE: {item.size} · {item.product.colorway}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        className="text-concrete transition-colors hover:text-obsidian"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-obsidian/20">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          className="p-1.5 text-obsidian hover:bg-stone"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-7 text-center font-mono text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          className="p-1.5 text-obsidian hover:bg-stone"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="font-mono text-xs font-medium text-obsidian">
                        {formatPrice(item.lineTotalCents)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-obsidian/15 bg-stone/50 px-5 py-5">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-concrete">
                <span>SUBTOTAL</span>
                <span className="text-obsidian">{formatPrice(subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-concrete">
                <span>ESTIMATED SHIPPING</span>
                <span className="text-obsidian">
                  {shippingCents === 0 ? "FREE" : formatPrice(shippingCents)}
                </span>
              </div>
              <div className="flex justify-between border-t border-obsidian/10 pt-2 text-sm font-semibold text-obsidian">
                <span>TOTAL</span>
                <span>{formatPrice(subtotalCents + shippingCents)}</span>
              </div>
            </div>

            {checkoutError && (
              <div className="mt-3 border border-signal/40 bg-signal/10 p-3 font-mono text-[11px] leading-relaxed text-obsidian">
                {checkoutError}
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="mt-4 flex w-full items-center justify-center gap-2 bg-obsidian py-3.5 font-mono text-xs font-semibold tracking-widest text-bone uppercase transition-colors hover:bg-signal disabled:opacity-60"
            >
              <Lock className="h-3.5 w-3.5" />
              {isCheckingOut ? "REDIRECTING TO STRIPE..." : "CHECKOUT WITH STRIPE"}
            </button>

            <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[10px] text-concrete uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-obsidian" />
              <span>ENCRYPTED PAYMENT · {BRAND_CONFIG.returnWindowDays}-DAY RETURNS</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
