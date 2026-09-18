import fs from "fs";
import path from "path";

const PUBLIC = path.join(import.meta.dirname, "..", "public");

const TARGETS = [
  { file: "hero/hero-1.jpg", id: "photo-1600210492486-724fe5c67fb0", w: 2400 },
  { file: "banners/about.jpg", id: "photo-1618220179428-22790b341809", w: 1600 },
  { file: "banners/featured.jpg", id: "photo-1615874959474-d391264e6d36", w: 1600 },
  { file: "banners/campaign.jpg", id: "photo-1600566753086-00f18fb6b3ea", w: 2000 },
  { file: "banners/editorial-home.jpg", id: "photo-1616486338812-3dadae4b4ace", w: 1800 },
  { file: "banners/editorial-weekend.jpg", id: "photo-1506126613408-eca07ce68773", w: 1800 },
  { file: "banners/editorial-work.jpg", id: "photo-1486312338219-ce68d2c6f44d", w: 1800 },
  { file: "banners/promo.jpg", id: "photo-1556911220-bff31c812dba", w: 1800 },
  { file: "categories/home.jpg", id: "photo-1600585154340-be6161a56a0c", w: 1200 },
  { file: "categories/kitchen-dining.jpg", id: "photo-1556912173-46c336c7fd55", w: 1200 },
  { file: "categories/everyday.jpg", id: "photo-1484480974693-6ca0a78fb36b", w: 1200 },
  { file: "categories/travel.jpg", id: "photo-1436491865332-7a61a109cc05", w: 1200 },
  { file: "categories/outdoor-weekend.jpg", id: "photo-1478131143081-80f7f84ca84d", w: 1200 },
  { file: "categories/apparel.jpg", id: "photo-1489987707025-afc232f7ea0f", w: 1200 },
  { file: "categories/wellness.jpg", id: "photo-1544367567-0f2fcb009e0b", w: 1200 },
  { file: "categories/tech-workspace.jpg", id: "photo-1497366216548-37526070297c", w: 1200 },
  { file: "categories/gifts.jpg", id: "photo-1513885535751-8b9238bd345a", w: 1200 },
];

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "RSouthHoldings/1.0 (lifestyle-images)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("File too small");
  return buf;
}

async function main() {
  for (const t of TARGETS) {
    const dest = path.join(PUBLIC, t.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const url = `https://images.unsplash.com/${t.id}?fm=jpg&q=84&w=${t.w}&auto=format&fit=crop`;
    try {
      const buf = await download(url);
      fs.writeFileSync(dest, buf);
      console.log("OK", t.file, Math.round(buf.length / 1024) + "kb");
    } catch (err) {
      console.error("FAIL", t.file, err.message);
    }
  }
}

main();
