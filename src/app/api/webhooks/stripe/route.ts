import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");

  if (!webhookSecret || !signature) {
    return NextResponse.json(
      { error: "Missing webhook secret or signature." },
      { status: 400 }
    );
  }

  try {
    const payload = await request.text();
    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        // Hook for database order creation, inventory decrement, or transactional email.
        console.info(
          `[Stripe Webhook] Order paid: ${session.id} (${session.amount_total} ${session.currency})`
        );
        break;
      }
      case "checkout.session.expired": {
        const session = event.data.object;
        console.info(`[Stripe Webhook] Checkout session expired: ${session.id}`);
        break;
      }
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook verification failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
