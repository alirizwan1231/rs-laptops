import productsData from "./products.json";
import detailsData from "./details.json";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  cond: "new" | "used" | "part-or-accessory";
  brand: string;
  cat: string;
  stock: string;
  img: string;
}

export interface ProductDetail {
  desc: string;
  sku: string;
  specs: { name: string; value: string }[];
  images: string[];
}

export const PRODUCTS = productsData as Product[];
export const DETAILS = detailsData as Record<string, ProductDetail>;

export const WHATSAPP = "923114094634";
export const PHONE_DISPLAY = "0311 4094634";
export const ADDRESS = "Shop 27B, 2nd Floor, Hafeez Center, Gulberg III, Lahore, Pakistan";

export function pkr(n: number): string {
  return "Rs " + n.toLocaleString("en-PK");
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function categoryStats(): { name: string; count: number; from: number }[] {
  const map = new Map<string, { count: number; from: number }>();
  for (const p of PRODUCTS) {
    const e = map.get(p.cat) || { count: 0, from: Infinity };
    e.count++;
    e.from = Math.min(e.from, p.price);
    map.set(p.cat, e);
  }
  return [...map.entries()]
    .map(([name, v]) => ({ name, count: v.count, from: v.from }))
    .sort((a, b) => b.count - a.count);
}

export function brands(): string[] {
  return [...new Set(PRODUCTS.map((p) => p.brand))].sort();
}

export function byCategory(cat: string, n?: number): Product[] {
  const list = PRODUCTS.filter((p) => p.cat === cat);
  return n ? list.slice(0, n) : list;
}

export function laptopsOnly(): Product[] {
  return PRODUCTS.filter((p) => p.cond === "new" || p.cond === "used");
}

/** Pull the selling specs out of a product name, e.g.
 *  "Dell Latitude 7420 Core i7 11th Gen 16GB 512GB SSD 14″" */
export function parseSpecs(name: string): string[] {
  const chips: string[] = [];
  const cpu = name.match(
    /(Core i[3579]|Ryzen [3579]|Apple M[1234](?: Pro| Max| Ultra)?|M[1234] (?:Pro|Max)|Pentium|Celeron)/i
  );
  const gen = name.match(/(\d{1,2})(?:st|nd|rd|th) Gen/i);
  if (cpu) chips.push(gen ? `${cpu[1]} · ${gen[1]}th Gen` : cpu[1]);

  let ram: string | null = null;
  let storage: string | null = null;
  const tokens = [...name.matchAll(/(\d{1,4})\s?(GB|TB)(\s?(RAM|SSD|HDD|Storage))?/gi)];
  for (const t of tokens) {
    const val = `${t[1]}${t[2].toUpperCase()}`;
    const kind = (t[4] || "").toUpperCase();
    if (kind === "RAM" && !ram) ram = val + " RAM";
    else if ((kind === "SSD" || kind === "HDD" || kind === "STORAGE") && !storage)
      storage = val + " SSD";
    else if (t[2].toUpperCase() === "TB" && !storage) storage = val + " SSD";
    else if (!ram) ram = val + " RAM";
    else if (!storage) storage = val + " SSD";
  }
  if (ram) chips.push(ram);
  if (storage) chips.push(storage);

  const gpu = name.match(/(RTX \d{4}|GTX \d{4}|RX \d{4})/i);
  if (gpu) chips.push(gpu[1].toUpperCase());
  const screen = name.match(/(\d{2}(?:\.\d)?)\s?[″"]/);
  if (screen && chips.length < 4) chips.push(screen[1] + "″");
  return chips.slice(0, 4);
}

/** Labelled spec rows for the detail page's specification sheet. */
export function parseSpecRows(name: string): { name: string; value: string }[] {
  const rows: { name: string; value: string }[] = [];
  const cpu = name.match(
    /(Core i[3579]|Ryzen [3579]|Apple M[1234](?: Pro| Max| Ultra)?|M[1234] (?:Pro|Max)|Pentium|Celeron)/i
  );
  const gen = name.match(/(\d{1,2})(?:st|nd|rd|th) Gen/i);
  if (cpu) rows.push({ name: "Processor", value: gen ? `${cpu[1]} — ${gen[1]}th Gen` : cpu[1] });

  let ram: string | null = null;
  let storage: string | null = null;
  const tokens = [...name.matchAll(/(\d{1,4})\s?(GB|TB)(\s?(RAM|SSD|HDD|Storage))?/gi)];
  for (const t of tokens) {
    const val = `${t[1]}${t[2].toUpperCase()}`;
    const kind = (t[4] || "").toUpperCase();
    if (kind === "RAM" && !ram) ram = val;
    else if ((kind === "SSD" || kind === "HDD" || kind === "STORAGE") && !storage) storage = val + " SSD";
    else if (t[2].toUpperCase() === "TB" && !storage) storage = val + " SSD";
    else if (!ram) ram = val;
    else if (!storage) storage = val + " SSD";
  }
  if (ram) rows.push({ name: "Memory (RAM)", value: ram });
  if (storage) rows.push({ name: "Storage", value: storage });

  const gpu = name.match(/(RTX \d{4}|GTX \d{4}|RX \d{4})/i);
  if (gpu) rows.push({ name: "Graphics", value: gpu[1].toUpperCase() });
  const screen = name.match(/(\d{2}(?:\.\d)?)\s?[″"]/);
  if (screen) rows.push({ name: "Display", value: screen[1] + " inch" });
  return rows;
}

export function related(p: Product, n = 4): Product[] {
  return PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, n);
}

export function searchProducts(q: string, limit = 8): Product[] {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(s) ||
      p.brand.toLowerCase().includes(s) ||
      p.cat.toLowerCase().includes(s)
  ).slice(0, limit);
}
