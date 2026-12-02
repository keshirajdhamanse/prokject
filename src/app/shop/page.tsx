import { ShopCatalogClient } from "@/components/ShopCatalogClient";
import { BRAND_CONFIG } from "@/config/brand";
import { PRODUCTS } from "@/data/products";

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="pb-6">
        <p className="font-mono text-xs tracking-widest text-concrete uppercase">
          {`${BRAND_CONFIG.seasonCode} // FULL ARCHIVE CATALOG`}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
          SHOP ALL GARMENTS
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-concrete">
          Small-batch heavyweight essentials, outerwear, and utility carry. Filter
          by category or live in-stock size.
        </p>
      </div>

      <ShopCatalogClient products={PRODUCTS} />
    </div>
  );
}
