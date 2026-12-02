import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <div className="border border-obsidian/20 bg-bone p-8">
        <p className="font-mono text-xs tracking-widest text-concrete uppercase">
          CHECKOUT PAUSED
        </p>
        <h1 className="mt-2 text-2xl font-bold uppercase">
          YOUR BAG IS STILL SAVED.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-concrete">
          No payment was processed. You can return to the catalog to adjust sizes
          or complete your Stripe checkout whenever you are ready.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-mono text-xs tracking-widest text-bone uppercase hover:bg-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> RETURN TO SHOP
          </Link>
        </div>
      </div>
    </div>
  );
}
