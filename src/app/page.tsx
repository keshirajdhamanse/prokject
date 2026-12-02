import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Ruler, ShieldCheck } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { BRAND_CONFIG } from "@/config/brand";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";
import { ARCHIVE_DROPS, PRODUCTS } from "@/data/products";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* Campaign Hero */}
      <section className="relative border-b border-obsidian/15 bg-obsidian text-bone">
        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src="/images/hero-campaign.png"
            alt="Kinetic Archive Drop 04 FW26 campaign"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" />

          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 border border-bone/30 bg-obsidian/70 px-3 py-1 font-mono text-[11px] tracking-widest uppercase backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                {BRAND_CONFIG.seasonCode} — AVAILABLE NOW
              </p>
              <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight uppercase sm:text-5xl lg:text-6xl">
                BUILT FROM HEAVYWEIGHT CONCRETE & COTTON.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-bone/80 sm:text-base">
                480 GSM loopback fleece, 280 GSM ring-spun jersey, and 12.5 oz
                cotton duck canvas engineered with flat-measured transparency.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-bone px-6 py-3.5 font-mono text-xs font-semibold tracking-widest text-obsidian uppercase transition-colors hover:bg-signal hover:text-bone"
                >
                  SHOP DROP 04 <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/lookbook"
                  className="inline-flex items-center gap-2 border border-bone/50 bg-obsidian/40 px-6 py-3.5 font-mono text-xs tracking-widest text-bone uppercase backdrop-blur-xs transition-colors hover:border-bone hover:bg-bone/10"
                >
                  VIEW LOOKBOOK
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility Spec Bar */}
      <section className="border-b border-obsidian/15 bg-stone">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-obsidian/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="flex items-start gap-3 px-4 py-5 sm:px-6">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase">
                CUSTOM GSM FABRICS
              </p>
              <p className="mt-1 text-xs text-concrete">
                Every garment lists exact GSM density, dye batch, and print spec.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-4 py-5 sm:px-6">
            <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase">
                FLAT-MEASURED SIZING
              </p>
              <p className="mt-1 text-xs text-concrete">
                Exact cm/inch garment tables and model fit notes on every page.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-4 py-5 sm:px-6">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase">
                2–3 DAY DISPATCH
              </p>
              <p className="mt-1 text-xs text-concrete">
                In-stock capsule pieces ship tracked from our fulfillment studio.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-4 py-5 sm:px-6">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase">
                STRIPE SECURED + 30-DAY RETURNS
              </p>
              <p className="mt-1 text-xs text-concrete">
                Encrypted checkout with straightforward 30-day unworn exchanges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Capsule Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-obsidian/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-concrete uppercase">
              FEATURED CAPSULE
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight uppercase sm:text-3xl">
              {BRAND_CONFIG.seasonCode} ESSENTIALS
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-obsidian uppercase underline decoration-1 underline-offset-4 hover:text-signal"
          >
            VIEW ALL {PRODUCTS.length} PIECES <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Lookbook Split Feature */}
      <section className="border-y border-obsidian/15 bg-stone/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-concrete uppercase">
                EDITORIAL STUDY
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight uppercase sm:text-3xl">
                FW26 LOOKBOOK
              </h2>
            </div>
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 border border-obsidian px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:bg-obsidian hover:text-bone"
            >
              SHOP THE LOOKS <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOOKBOOK_ENTRIES.map((entry) => (
              <Link
                key={entry.id}
                href="/lookbook"
                className="group border border-obsidian/15 bg-bone overflow-hidden transition-colors hover:border-obsidian"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] tracking-widest text-concrete uppercase">
                    {entry.code}
                  </p>
                  <h3 className="mt-1 text-base font-semibold uppercase">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-concrete">
                    {entry.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Drop Archive / Brand Provenance */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-concrete uppercase">
              ARCHIVE PROVENANCE
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight uppercase sm:text-3xl">
              SMALL-BATCH RELEASES. ZERO OVERPRODUCTION.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-concrete">
              We produce numbered seasonal capsules instead of continuous fast-fashion
              restocks. Every archived release stays documented so you can inspect our
              material lineage and construction standards.
            </p>
            <Link
              href="/info"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase underline underline-offset-4 hover:text-signal"
            >
              READ OUR PRODUCTION STANDARDS <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-obsidian/15 border border-obsidian/15 bg-bone">
              <div className="flex items-center justify-between bg-stone px-4 py-3 font-mono text-[11px] tracking-widest uppercase">
                <span>{BRAND_CONFIG.seasonCode} — CURRENT RELEASE</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  IN STOCK ({PRODUCTS.length} SKUS)
                </span>
              </div>
              {ARCHIVE_DROPS.map((drop) => (
                <div
                  key={drop.code}
                  className="flex flex-col justify-between gap-2 px-4 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-mono text-[11px] text-concrete uppercase">
                      {drop.code}
                    </p>
                    <p className="font-sans text-sm font-semibold uppercase">
                      {drop.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px] text-concrete uppercase">
                    <span>{drop.pieces}</span>
                    <span className="border border-obsidian/20 px-2 py-0.5">
                      {drop.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
