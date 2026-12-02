import { BRAND_CONFIG } from "@/config/brand";
import { formatPrice } from "@/lib/format";

export default function InfoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-obsidian/15 pb-6">
        <p className="font-mono text-xs tracking-widest text-concrete uppercase">
          CLIENT SERVICE & TRANSPARENCY
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
          STUDIO STANDARDS, SHIPPING & RETURNS
        </h1>
      </div>

      <div className="mt-10 space-y-12">
        {/* Production & Sourcing */}
        <section>
          <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-obsidian">
            01 // MATERIAL & SMALL-BATCH ETHOS
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-6 border border-obsidian/15 bg-stone/50 p-6 md:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold uppercase">
                Custom-Milled Jersey & Fleece
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-concrete">
                Every {BRAND_CONFIG.name} release is cut from custom-knitted 280
                GSM jersey and 480 GSM unbrushed French terry. We publish exact
                fabric weights and dye methods on every garment page rather than
                vague marketing claims.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold uppercase">
                No Artificial Scarcity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-concrete">
                Stock counts reflect real studio inventory. In-stock capsule
                pieces dispatch within 2–3 business days; any future made-to-order
                pre-order is labeled clearly before checkout.
              </p>
            </div>
          </div>
        </section>

        {/* Shipping */}
        <section>
          <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-obsidian">
            02 // SHIPPING & DISPATCH TIMELINES
          </h2>
          <div className="mt-3 divide-y divide-obsidian/15 border border-obsidian/15 bg-bone font-mono text-xs">
            <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row">
              <span className="text-concrete uppercase">DISPATCH WINDOW</span>
              <span className="font-semibold uppercase">
                {BRAND_CONFIG.dispatchEstimate}
              </span>
            </div>
            <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row">
              <span className="text-concrete uppercase">COMPLIMENTARY SHIPPING</span>
              <span className="font-semibold uppercase">
                ORDERS OVER {formatPrice(BRAND_CONFIG.freeShippingThresholdCents)}
              </span>
            </div>
            <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row">
              <span className="text-concrete uppercase">STANDARD TRACKED COURIER</span>
              <span className="font-semibold uppercase">
                {formatPrice(BRAND_CONFIG.standardShippingCents)} (3–7 BUSINESS DAYS)
              </span>
            </div>
            <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row">
              <span className="text-concrete uppercase">PAYMENT SECURITY</span>
              <span className="font-semibold uppercase">
                STRIPE CHECKOUT (CARDS, APPLE PAY, GOOGLE PAY)
              </span>
            </div>
          </div>
        </section>

        {/* Returns */}
        <section>
          <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-obsidian">
            03 // {BRAND_CONFIG.returnWindowDays}-DAY RETURNS & EXCHANGES
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-concrete">
            We accept returns and size exchanges within{" "}
            {BRAND_CONFIG.returnWindowDays} days of delivery for all unworn,
            unwashed garments with original studio hangtags attached. To initiate
            a return label, email{" "}
            <span className="font-mono text-obsidian underline">
              {BRAND_CONFIG.supportEmail}
            </span>{" "}
            with your Stripe order reference.
          </p>
        </section>

        {/* Sizing Guide */}
        <section id="sizing">
          <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-obsidian">
            04 // GENERAL SILHOUETTE & FIT GUIDE
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-obsidian/15 bg-bone p-4">
              <p className="font-mono text-xs font-semibold uppercase">
                BOXY TEES (280 GSM)
              </p>
              <p className="mt-2 text-xs leading-relaxed text-concrete">
                Wide chest with slightly cropped body length and dropped
                shoulders. Take your true size for a relaxed boxy fit, or size
                down for a closer cut.
              </p>
            </div>
            <div className="border border-obsidian/15 bg-bone p-4">
              <p className="font-mono text-xs font-semibold uppercase">
                480 GSM FLEECE
              </p>
              <p className="mt-2 text-xs leading-relaxed text-concrete">
                Structured sculptural drape designed to layer cleanly over heavy
                tees. True to streetwear sizing.
              </p>
            </div>
            <div className="border border-obsidian/15 bg-bone p-4">
              <p className="font-mono text-xs font-semibold uppercase">
                WIDE-LEG BOTTOMS
              </p>
              <p className="mt-2 text-xs leading-relaxed text-concrete">
                Relaxed hip and thigh with adjustable hem drawcords. Refer to the
                flat waist & inseam table on each product page.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
