"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { getProductById } from "@/data/products";
import type { CartItem, Product, SizeCode } from "@/types/store";

export interface HydratedCartItem extends CartItem {
  product: Product;
  lineTotalCents: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, size: SizeCode, quantity?: number) => void;
  removeItem: (productId: string, size: SizeCode) => void;
  updateQuantity: (productId: string, size: SizeCode, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotalCents: number;
  shippingCents: number;
  freeShippingRemainingCents: number;
  freeShippingProgress: number;
}

const STORAGE_KEY = "kinetic-archive-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [rawItems, setRawItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRawItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [rawItems, hydrated]);

  const items = useMemo<HydratedCartItem[]>(() => {
    return rawItems
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotalCents: product.priceCents * item.quantity,
        };
      })
      .filter((entry): entry is HydratedCartItem => entry !== null);
  }, [rawItems]);

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotalCents = useMemo(
    () => items.reduce((acc, item) => acc + item.lineTotalCents, 0),
    [items]
  );

  const shippingCents =
    subtotalCents === 0 || subtotalCents >= BRAND_CONFIG.freeShippingThresholdCents
      ? 0
      : BRAND_CONFIG.standardShippingCents;

  const freeShippingRemainingCents = Math.max(
    0,
    BRAND_CONFIG.freeShippingThresholdCents - subtotalCents
  );

  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotalCents / BRAND_CONFIG.freeShippingThresholdCents) * 100)
  );

  const addItem = (productId: string, size: SizeCode, quantity = 1) => {
    setRawItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === productId && i.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, size, quantity }];
    });
    setIsOpen(true);
  };

  const removeItem = (productId: string, size: SizeCode) => {
    setRawItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.size === size))
    );
  };

  const updateQuantity = (productId: string, size: SizeCode, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    setRawItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.size === size ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => setRawItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotalCents,
        shippingCents,
        freeShippingRemainingCents,
        freeShippingProgress,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
