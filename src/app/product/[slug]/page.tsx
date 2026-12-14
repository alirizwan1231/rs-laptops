import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MessageCircle } from "lucide-react";
import {
  DETAILS,
  getProduct,
  parseSpecRows,
  parseSpecs,
  pkr,
  related,
  WHATSAPP,
} from "@/lib/data";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import { AddButton } from "@/components/cart";

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) return { title: "Not found — RS Laptops" };
  return {
    title: `${p.name} — ${pkr(p.price)} | RS Laptops Lahore`,
    description: `${p.name} price in Pakistan: ${pkr(p.price)}. ${p.cond === "used" ? "Bench-tested used, 30-day check warranty." : ""} RS Laptops, Hafeez Center, Lahore.`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const d = DETAILS[p.slug];
  const images = d?.images?.length ? d.images : [p.img];
  const chips = parseSpecs(p.name);
  const rel = related(p);

  const fallbackSpecs = [
    { name: "Brand", value: p.brand },
    { name: "Category", value: p.cat },
    {
      name: "Condition",
      value: p.cond === "new" ? "New" : p.cond === "used" ? "Used — bench-tested" : "Part / Accessory",
    },
    ...parseSpecRows(p.name),
    { name: "Availability", value: p.stock === "instock" ? "In stock at Hafeez Center" : "Sold out" },
  ];
  const specs = d?.specs?.length ? d.specs : fallbackSpecs;
  const features = specs.slice(0, 6);

  const waText = encodeURIComponent(
    `Assalam-o-Alaikum RS Laptops, I am interested in:\n${p.name}\nPrice: ${pkr(p.price)}\nIs it available?`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:py-9">
      <nav className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#080808]/40 dark:text-white/40">
        <Link href="/" className="transition hover:text-[#080808] dark:hover:text-white">Home</Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="transition hover:text-[#080808] dark:hover:text-white">Catalog</Link>
        <ChevronRight size={12} />
        <Link href={`/shop?brand=${encodeURIComponent(p.brand)}`} className="transition hover:text-[#080808] dark:hover:text-white">
          {p.brand}
        </Link>
        <ChevronRight size={12} />
        <span className="max-w-[220px] truncate text-[#080808]/70 dark:text-white/70 sm:max-w-md">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          <Gallery images={images} name={p.name} />
          <span className="absolute left-4 top-4">
            {p.cond === "new" ? (
              <span className="rounded-lg bg-[#DFE31D] px-3 py-1.5 text-[11px] font-bold text-black">New</span>
            ) : p.cond === "used" ? (
              <span className="rounded-lg bg-[#DFE31D] px-3 py-1.5 text-[11px] font-bold text-black">Used · Tested</span>
            ) : (
              <span className="rounded-lg bg-[#DFE31D] px-3 py-1.5 text-[11px] font-bold text-black">Part</span>
            )}
          </span>
        </div>

        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#080808]/40 dark:text-white/40">{p.brand}</p>
          <h1 className="mt-2 font-display text-[25px] font-medium uppercase leading-[1.15] tracking-tight text-[#080808] dark:text-white sm:text-[32px]">
            {p.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-medium">
            <span className={`flex items-center gap-1.5 ${p.stock === "instock" ? "text-[#080808]/60 dark:text-white/60" : "text-[#FF4D67]"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${p.stock === "instock" ? "bg-[#4ADE80]" : "bg-[#FF4D67]"}`} />
              {p.stock === "instock" ? "In stock at Hafeez Center" : "Sold out"}
            </span>
            {d?.sku && <span className="text-[#080808]/40 dark:text-white/40">SKU {d.sku}</span>}
            <Link href={`/shop?cat=${encodeURIComponent(p.cat)}`} className="text-[#687C00] dark:text-[#DFE31D] hover:underline">
              {p.cat}
            </Link>
          </div>

          <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-[#080808]/55 dark:text-white/55">
            {d?.desc
              ? d.desc.slice(0, 240) + (d.desc.length > 240 ? "…" : "")
              : p.cond === "used"
                ? "Bench-tested at our Hafeez Center workshop — battery, thermals, keyboard and ports all checked — with a 30-day check warranty from the counter."
                : "Genuine stock from our Hafeez Center shelf, at the real shop price. Cash on delivery available across Pakistan."}
          </p>

          <p className="mt-6 font-display text-[26px] font-semibold tracking-tight text-[#080808] dark:text-white sm:text-[30px]">
            {pkr(p.price)}
          </p>

          {features.length > 0 && (
            <div className="mt-6">
              <p className="font-display text-[15px] font-semibold text-[#080808] dark:text-white">Key features</p>
              <ul className="mt-3 space-y-2">
                {features.map((s, i) => (
                  <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-[#080808]/60 dark:text-white/60">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFE31D]" />
                    <span>
                      <span className="font-medium text-[#080808]/85 dark:text-white/85">{s.name}:</span> {s.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {chips.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {chips.map((s) => (
                <span key={s} className="rounded-md bg-black/[0.04] dark:bg-white/5 px-2.5 py-1.5 text-[11.5px] font-medium text-[#080808]/55 dark:text-white/55">
                  {s}
                </span>
              ))}
            </div>
          )}

          <div className="mt-7 space-y-3">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#DFE31D] px-7 py-4 text-[15px] font-bold text-black transition hover:bg-[#eef53f]"
            >
              <MessageCircle size={18} /> Buy on WhatsApp
            </a>
            <AddButton slug={p.slug} big />
          </div>

          <div className="mt-8 overflow-hidden rounded-[20px] bg-[#F4F4F6] dark:bg-[#18181C]">
            <p className="border-b border-black/5 dark:border-white/5 px-5 py-4 font-display text-[14px] font-semibold text-[#080808] dark:text-white">
              Specification sheet
            </p>
            <dl>
              {specs.map((s, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[130px_1fr] gap-3 px-5 py-2.5 text-[13px] sm:grid-cols-[180px_1fr] ${
                    i !== 0 ? "border-t border-black/5 dark:border-white/5" : ""
                  }`}
                >
                  <dt className="font-medium text-[#080808]/45 dark:text-white/45">{s.name}</dt>
                  <dd className="font-medium text-[#080808]/90 dark:text-white/90">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {d?.desc && (
        <section className="mt-12 max-w-3xl">
          <p className="text-[12px] font-semibold text-[#687C00] dark:text-[#DFE31D]">Workshop notes</p>
          <h2 className="mt-1.5 font-display text-[22px] font-semibold tracking-tight text-[#080808] dark:text-white">
            About this machine
          </h2>
          <p className="mt-4 text-[15px] leading-[1.85] text-[#080808]/60 dark:text-white/60">{d.desc}</p>
        </section>
      )}

      {rel.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 font-display text-[22px] font-semibold tracking-tight text-[#080808] dark:text-white">
            Also on this shelf
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {rel.map((r) => (
              <ProductCard key={r.id} p={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
