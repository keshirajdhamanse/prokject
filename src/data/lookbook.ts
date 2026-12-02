import type { LookbookEntry } from "@/types/store";

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: "lb-01",
    code: "LOOK 01 // TRANSIT",
    title: "Foundry Shell & Wide Ripstop",
    caption:
      "Layered for transitional weather: 12.5 oz cropped slate canvas outerwear paired with articulated wide-leg cargo trousers.",
    image: "/images/lookbook-01.png",
    modelInfo: "Model is 6'1\" wearing Size L Jacket & Size M Cargo",
    productSlugs: [
      "foundry-canvas-work-jacket-slate",
      "transit-ripstop-cargo-black",
    ],
  },
  {
    id: "lb-02",
    code: "LOOK 02 // MONOLITH",
    title: "480 GSM Fleece & Washed Twill",
    caption:
      "Sculptural boxy fleece silhouette engineered without drawcords, anchored by our unstructured 6-panel studio cap.",
    image: "/images/lookbook-02.png",
    modelInfo: "Model is 6'1\" wearing Size L Hoodie & OS Cap",
    productSlugs: [
      "void-loopback-hoodie-charcoal",
      "studio-washed-twill-cap",
    ],
  },
  {
    id: "lb-03",
    code: "LOOK 03 // STUDIO",
    title: "Heavyweight Jersey Studies",
    caption:
      "280 GSM ring-spun organic cotton cut with dropped shoulders and dense ribbed collars for an intentional boxy drape.",
    image: "/images/lookbook-03.png",
    modelInfo: "Model is 5'11\" wearing Size M Tee",
    productSlugs: [
      "brutalist-graphic-tee-bone",
      "monolith-boxy-tee-washed-black",
    ],
  },
];
