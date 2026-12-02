import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-obsidian/15 pb-6">
        <p className="font-mono text-xs tracking-widest text-concrete uppercase">
          {`${BRAND_CONFIG.seasonCode} // EDITORIAL`}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
          FW26 LOOKBOOK
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-concrete">
          Styled silhouettes photographed in natural overcast light. Select any
          referenced garment to inspect fabric GSM specs, flat measurements, and
          live stock.
        </p>
      </div>

      <div className="mt-10 space-y-16">
        {LOOKBOOK_ENTRIES.map((entry, idx) => {
          const linkedProducts = entry.productSlugs
            .map((slug) => getProductBySlug(slug))
            .filter((p) => p !== undefined);

          return (
            <article
              key={entry.id}
              className="grid grid-cols-1 gap-8 border-b border-obsidian/15 pb-14 last:border-b-0 lg:grid-cols-12 lg:items-start"
            >
              <div
                className={
                  idx % 2 === 1 ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"
                }
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-obsidian/15 bg-stone">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={
                  idx % 2 === 1 ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"
                }
              >
                <p className="font-mono text-xs tracking-widest text-concrete uppercase">
                  {entry.code}
                </p>
                <h2 className="mt-2 text-2xl font-bold uppercase sm:text-3xl">
                  {entry.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-concrete">
                  {entry.caption}
                </p>
                <p className="mt-3 font-mono text-[11px] text-obsidian uppercase">
                  {entry.modelInfo}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-xs font-semibold tracking-widest uppercase border-b border-obsidian/15 pb-2">
                    FEATURED IN THIS LOOK
                  </p>
                  <div className="mt-4 space-y-3">
                    {linkedProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="group flex items-center justify-between gap-4 border border-obsidian/15 bg-bone p-3 transition-colors hover:border-obsidian"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-stone">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-mono text-[10px] text-concrete uppercase">
                              {product.sku} · {product.fabricWeight}
                            </p>
                            <p className="text-sm font-semibold uppercase group-hover:underline">
                              {product.name}
                            </p>
                            <p className="font-mono text-xs text-obsidian">
                              {formatPrice(product.priceCents)}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-concrete transition-transform group-hover:translate-x-1 group-hover:text-obsidian" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
