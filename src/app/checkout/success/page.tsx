"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

interface VerifiedSession {
  id: string;
  paymentStatus: string;
  amountTotal: number | null;
  currency: string | null;
  customerEmail: string | null;
  customerName: string | null;
  lineItems: Array<{
    id: string;
    description: string | null;
    quantity: number | null;
    amountTotal: number | null;
  }>;
}

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useCart();

  const [session, setSession] = useState<VerifiedSession | null>(null);
  const [loading, setLoading] = useState(Boolean(sessionId));

  useEffect(() => {
    if (!sessionId) return;

    clearCart();

    fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && !data.error) {
          setSession(data);
        }
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="border border-obsidian bg-bone p-8">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-signal" />
          <p className="font-mono text-xs tracking-widest text-concrete uppercase">
            ORDER CONFIRMED
          </p>
        </div>

        <h1 className="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          THANK YOU FOR YOUR ORDER.
        </h1>

        {loading ? (
          <div className="mt-6 flex items-center gap-2 font-mono text-xs text-concrete">
            <Loader2 className="h-4 w-4 animate-spin" />
            VERIFYING STRIPE PAYMENT RECEIPT...
          </div>
        ) : session ? (
          <div className="mt-6 space-y-5 border-t border-obsidian/15 pt-5">
            <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-2">
              <div>
                <p className="text-concrete uppercase">PAYMENT STATUS</p>
                <p className="mt-0.5 font-semibold uppercase">
                  {session.paymentStatus}
                </p>
              </div>
              {session.customerEmail && (
                <div>
                  <p className="text-concrete uppercase">RECEIPT SENT TO</p>
                  <p className="mt-0.5 font-semibold">{session.customerEmail}</p>
                </div>
              )}
            </div>

            {session.lineItems.length > 0 && (
              <div className="border border-obsidian/15 bg-stone/50 p-4">
                <p className="font-mono text-[11px] text-concrete uppercase mb-2">
                  ITEMS
                </p>
                <ul className="space-y-2 font-mono text-xs">
                  {session.lineItems.map((item) => (
                    <li key={item.id} className="flex justify-between gap-4">
                      <span>
                        {item.quantity}× {item.description}
                      </span>
                      {item.amountTotal !== null && (
                        <span className="font-semibold">
                          {formatPrice(item.amountTotal)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                {session.amountTotal !== null && (
                  <div className="mt-3 flex justify-between border-t border-obsidian/15 pt-2 font-mono text-xs font-semibold">
                    <span>TOTAL PAID</span>
                    <span>{formatPrice(session.amountTotal)}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <p className="mt-4 text-sm text-concrete">
            Your payment has been received. A confirmation email with tracking
            details will be sent once your parcel dispatches within 2–3 business
            days.
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-mono text-xs tracking-widest text-bone uppercase hover:bg-signal"
          >
            CONTINUE SHOPPING <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/info"
            className="inline-flex items-center gap-2 border border-obsidian px-5 py-3 font-mono text-xs tracking-widest uppercase hover:bg-stone"
          >
            SHIPPING & RETURNS
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 font-mono text-xs uppercase text-concrete">
          LOADING RECEIPT...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
