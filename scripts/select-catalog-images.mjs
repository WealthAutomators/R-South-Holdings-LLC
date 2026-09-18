/**
 * Read-only selection from the shared product library.
 * Copies matched images into public/products/ for this store only.
 */
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { pick, absolutePath } from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const ROOT = join(import.meta.dirname, "..");
const DEST = join(ROOT, "public", "products");

const CONCEPTS = [
  // Home
  { key: "linden-stoneware-vase", query: "vase", style: "minimal" },
  { key: "grove-table-lamp", query: "table lamp", style: "modern" },
  { key: "merino-wool-throw", query: "throw blanket", style: "premium" },
  { key: "linen-lounge-cushion", query: "cushion", style: "neutral" },
  { key: "oak-gallery-frame", query: "picture frame", style: "editorial" },
  { key: "woven-storage-basket", query: "storage basket", style: "minimal" },
  { key: "arched-wall-mirror", query: "wall mirror", style: "modern" },
  { key: "cedarwood-pillar-candle", query: "candle", style: "premium" },
  // Kitchen + Dining
  { key: "stoneware-everyday-mug", query: "mug", style: "studio" },
  { key: "stemmed-wine-glass", query: "wine glass", style: "premium" },
  { key: "linen-dinner-plate", query: "dinner plate", style: "minimal" },
  { key: "walnut-cutting-board", query: "cutting board", style: "modern" },
  { key: "serving-bowl-set", query: "serving bowl", style: "editorial" },
  { key: "porcelain-tea-set", query: "tea set", style: "premium" },
  { key: "espresso-cup-pair", query: "espresso cup", style: "studio" },
  { key: "oak-serving-tray", query: "serving tray", style: "minimal" },
  // Everyday
  { key: "slim-leather-wallet", query: "wallet", style: "premium" },
  { key: "linen-bound-notebook", query: "notebook", style: "editorial" },
  { key: "everyday-sunglasses", query: "sunglasses", style: "modern" },
  { key: "entryway-key-holder", query: "key holder", style: "minimal" },
  { key: "crossbody-everyday-bag", query: "crossbody bag", style: "premium" },
  { key: "compact-card-case", query: "wallet", style: "studio" },
  // Travel
  { key: "canvas-weekender", query: "weekender bag", style: "premium" },
  { key: "carry-on-suitcase", query: "suitcase", style: "modern" },
  { key: "leather-luggage-tag", query: "luggage tag", style: "editorial" },
  { key: "insulated-travel-tumbler", query: "travel tumbler", style: "minimal" },
  { key: "overnight-holdall", query: "holdall", style: "premium" },
  // Outdoor + Weekend
  { key: "wicker-picnic-basket", query: "picnic basket", style: "lifestyle" },
  { key: "weekend-picnic-blanket", query: "picnic blanket", style: "neutral" },
  { key: "garden-hammock", query: "hammock", style: "lifestyle" },
  { key: "enamel-lantern", query: "lantern", style: "modern" },
  { key: "insulated-field-bottle", query: "insulated bottle", style: "minimal" },
  // Apparel + Accessories
  { key: "wool-wrap-scarf", query: "scarf", style: "premium" },
  { key: "leather-everyday-belt", query: "belt", style: "studio" },
  { key: "cashmere-crew-sweater", query: "sweater", style: "editorial" },
  { key: "felted-wool-hat", query: "hat", style: "minimal" },
  { key: "leather-driving-gloves", query: "gloves", style: "premium" },
  // Wellness
  { key: "natural-yoga-mat", query: "yoga mat", style: "neutral" },
  { key: "recovery-foam-roller", query: "foam roller", style: "studio" },
  { key: "botanical-essential-oils", query: "essential oils", style: "lifestyle" },
  { key: "olive-oil-soap-bar", query: "soap bar", style: "minimal" },
  { key: "cedar-incense-set", query: "incense set", style: "editorial" },
  // Tech + Workspace
  { key: "brass-desk-light", query: "desk light", style: "modern" },
  { key: "walnut-laptop-stand", query: "laptop stand", style: "minimal" },
  { key: "compact-power-bank", query: "power bank", style: "studio" },
  { key: "analog-alarm-clock", query: "alarm clock", style: "editorial" },
  { key: "linen-desktop-speaker", query: "speaker", style: "premium" },
  { key: "fountain-desk-pen", query: "pen", style: "premium" },
  // Gifts
  { key: "linen-gift-box", query: "gift box", style: "editorial" },
  { key: "walnut-chess-set", query: "chess set", style: "premium" },
  { key: "ceramic-jewelry-dish", query: "jewelry dish", style: "minimal" },
  { key: "home-fragrance-diffuser", query: "home fragrance diffuser", style: "lifestyle" },
];

const avoid = [];
const selected = [];
const failed = [];

mkdirSync(DEST, { recursive: true });

for (const concept of CONCEPTS) {
  const asset = pick(concept.query, {
    style: concept.style,
    avoid,
    seed: 18092026 + avoid.length * 17,
  }) || pick(concept.query, { avoid, seed: 42 + avoid.length });

  if (!asset) {
    failed.push(concept);
    console.error("NO MATCH", concept.key, concept.query);
    continue;
  }

  avoid.push(asset.id);
  const filename = `${concept.key}.jpg`;
  copyFileSync(absolutePath(asset), join(DEST, filename));
  selected.push({
    key: concept.key,
    query: concept.query,
    id: asset.id,
    name: asset.name,
    productType: asset.productType,
    category: asset.category,
    subcategory: asset.subcategory,
    description: asset.description,
    visualDescription: asset.visualDescription,
    materials: asset.materials,
    tags: asset.tags,
    designTags: asset.designTags,
    libraryPath: asset.path,
    filename: basename(asset.filename),
    dest: `/products/${filename}`,
  });
  console.log("OK", concept.key.padEnd(32), asset.id, asset.name, asset.path);
}

writeFileSync(
  join(ROOT, "scripts", "catalog-selection.json"),
  JSON.stringify({ selected, failed }, null, 2)
);

console.log("\nSelected", selected.length, "Failed", failed.length);
if (failed.length) process.exit(1);
