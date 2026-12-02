import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/store";

export function ProductCard({ product }: { product: Product }) {
  const secondaryImage = product.images[1];
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col border border-obsidian/15 bg-bone transition-colors hover:border-obsidian"
    >
      {/* 3:4 Portrait Studio Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
        <Image
          src={product.images[0]}
          alt={`${product.name} in ${product.colorway}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-95"
        />
        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={`${product.name} styled lookbook view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="bg-obsidian px-2 py-0.5 font-mono text-[10px] tracking-wider text-bone uppercase">
              {product.badge}
            </span>
          )}
          {totalStock <= 5 && totalStock > 0 && (
            <span className="bg-signal px-2 py-0.5 font-mono text-[10px] tracking-wider text-bone uppercase">
              LOW STOCK
            </span>
          )}
        </div>

        {/* Quick Size Availability Strip on Hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full border-t border-obsidian/15 bg-bone/95 px-3 py-2 backdrop-blur-xs transition-transform duration-200 group-hover:translate-y-0">
          <div className="flex items-center justify-between font-mono text-[10px] text-concrete uppercase">
            <span>AVAILABLE SIZES</span>
            <div className="flex gap-1.5 text-obsidian">
              {product.variants.map((v) => (
                <span
                  key={v.size}
                  className={v.stock === 0 ? "line-through opacity-35" : "font-medium"}
                >
                  {v.size}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-concrete uppercase">
            <span>{product.sku}</span>
            <span>{product.fabricWeight}</span>
          </div>
          <h3 className="mt-1.5 text-sm font-semibold leading-snug text-obsidian group-hover:underline">
            {product.name}
          </h3>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-obsidian/10 pt-2.5">
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 border border-obsidian/30"
              style={{ backgroundColor: product.colorHex }}
            />
            <span className="font-mono text-[11px] text-concrete">
              {product.colorway}
            </span>
          </div>
          <span className="font-mono text-xs font-semibold text-obsidian">
            {formatPrice(product.priceCents)}
          </span>
        </div>
      </div>
    </Link>
  );
}
