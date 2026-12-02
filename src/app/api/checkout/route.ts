import { NextRequest, NextResponse } from "next/server";
import { BRAND_CONFIG } from "@/config/brand";
import { getProductById } from "@/data/products";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import type { CartItem } from "@/types/store";

export async function POST(request: NextRequest) {
  try {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local to activate live test payments.",
          code: "STRIPE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const items: CartItem[] = Array.isArray(body?.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      request.headers.get("origin") ||
      "http://localhost:3000";

    const lineItems = [];
    let subtotalCents = 0;

    for (const item of items) {
      const product = getProductById(item.productId);
      if (!product) {
        return NextResponse.json(
          { error: `Invalid product referenced: ${item.productId}` },
          { status: 400 }
        );
      }

      const variant = product.variants.find((v) => v.size === item.size);
      if (!variant) {
        return NextResponse.json(
          { error: `Invalid size ${item.size} for ${product.name}` },
          { status: 400 }
        );
      }

      const quantity = Math.max(1, Math.min(10, Math.floor(Number(item.quantity) || 1)));
      if (variant.stock < quantity) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${product.name} (${item.size}). Available: ${variant.stock}.`,
          },
          { status: 409 }
        );
      }

      subtotalCents += product.priceCents * quantity;

      lineItems.push({
        quantity,
        price_data: {
          currency: BRAND_CONFIG.currency.toLowerCase(),
          unit_amount: product.priceCents,
          product_data: {
            name: `${product.name} — Size ${item.size}`,
            description: `${product.sku} · ${product.colorway} · ${product.fabricWeight}`,
            metadata: {
              productId: product.id,
              sku: product.sku,
              size: item.size,
            },
          },
        },
      });
    }

    const shippingCostCents =
      subtotalCents >= BRAND_CONFIG.freeShippingThresholdCents
        ? 0
        : BRAND_CONFIG.standardShippingCents;

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "DE", "FR", "JP", "AU", "IN"],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: {
              amount: shippingCostCents,
              currency: BRAND_CONFIG.currency.toLowerCase(),
            },
            display_name:
              shippingCostCents === 0
                ? "Complimentary Tracked Courier (2–3 Business Days Dispatch)"
                : "Standard Tracked Courier (2–3 Business Days Dispatch)",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 3 },
              maximum: { unit: "business_day", value: 7 },
            },
          },
        },
      ],
      allow_promotion_codes: true,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
      metadata: {
        collection: BRAND_CONFIG.seasonCode,
      },
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to initialize Stripe Checkout.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
