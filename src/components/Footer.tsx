import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

export function Footer() {
  return (
    <footer className="border-t border-obsidian/15 bg-obsidian text-bone">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-sans text-lg font-bold tracking-[0.22em] uppercase">
              {BRAND_CONFIG.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/70">
              Independent streetwear studio focused on heavyweight custom-knitted
              fabrics, architectural silhouettes, and transparent small-batch
              manufacturing.
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-widest text-bone/50 uppercase">
              {BRAND_CONFIG.seasonCode} · {BRAND_CONFIG.city}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-bone/50 uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase">
              <li>
                <Link href="/shop" className="hover:text-signal transition-colors">
                  Shop All Drop 04
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-signal transition-colors">
                  FW26 Lookbook
                </Link>
              </li>
              <li>
                <Link href="/info" className="hover:text-signal transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="/info#sizing" className="hover:text-signal transition-colors">
                  Garment Sizing Spec
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-bone/50 uppercase">
              CLIENT SERVICE
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-bone/80">
              <li>{BRAND_CONFIG.dispatchEstimate}</li>
              <li>{BRAND_CONFIG.returnWindowDays}-Day Unworn Returns</li>
              <li>Secured by Stripe Checkout</li>
              <li className="pt-1 text-bone">{BRAND_CONFIG.supportEmail}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-bone/15 pt-6 font-mono text-[11px] text-bone/50 uppercase sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. ALL RIGHTS RESERVED.</p>
          <p>SPECS VERIFIED · SMALL-BATCH PRODUCTION</p>
        </div>
      </div>
    </footer>
  );
}
