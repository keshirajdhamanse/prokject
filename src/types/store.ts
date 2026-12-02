export type CategorySlug =
  | "all"
  | "tees"
  | "hoodies"
  | "outerwear"
  | "bottoms"
  | "accessories";

export type SizeCode = "XS" | "S" | "M" | "L" | "XL" | "OS";

export interface SizeMeasurement {
  size: SizeCode;
  chestOrWaist: string;
  lengthOrInseam: string;
  shoulderOrHem: string;
}

export interface ProductVariant {
  size: SizeCode;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Exclude<CategorySlug, "all">;
  collectionTag: string;
  priceCents: number;
  colorway: string;
  colorHex: string;
  fit: string;
  fabricWeight: string;
  fabricComposition: string;
  craftDetail: string;
  careInstructions: string[];
  modelNote: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  measurements: SizeMeasurement[];
  measurementLabels: {
    col1: string;
    col2: string;
    col3: string;
  };
  featured?: boolean;
  badge?: string;
}

export interface CartItem {
  productId: string;
  size: SizeCode;
  quantity: number;
}

export interface LookbookEntry {
  id: string;
  code: string;
  title: string;
  caption: string;
  image: string;
  modelInfo: string;
  productSlugs: string[];
}
