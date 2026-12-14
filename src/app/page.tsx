import Link from "next/link";
import {
  Apple,
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Cpu,
  FlaskConical,
  Gamepad2,
  Laptop,
  MapPin,
  Monitor,
  Package,
  PlugZap,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import {
  byCategory,
  categoryStats,
  laptopsOnly,
  parseSpecs,
  pkr,
  PRODUCTS,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { AddIconButton } from "@/components/cart";

function SectionHead({
  kicker,
  title,
  href,
  linkLabel,
}: {
  kicker: string;
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-[12px] font-semibold text-[#687C00] dark:text-[#DFE31D]">{kicker}</p>
        <h2 className="mt-1 font-display text-[24px] font-semibold leading-tight tracking-tight text-[#080808] dark:text-white sm:text-[28px]">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="group flex items-center gap-1.5 pb-1 text-[13.5px] font-medium text-[#687C00] dark:text-[#DFE31D] transition hover:text-[#eef53f]"
      >
        {linkLabel}
        <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export default function Home() {
  const hero = PRODUCTS.find((p) => p.slug === "macbook-pro-16-2023-m3-max") ||
    [...PRODUCTS].sort((a, b) => b.price - a.price)[0];
  const heroSpecs = parseSpecs(hero.name);
  const newRow = byCategory("New Laptops").slice(0, 8);
  const usedRow = [...byCategory("Used Laptops")]
    .sort((a, b) => b.price - a.price)
    .slice(0, 8);
  const partsRow = byCategory("Laptop Parts").slice(0, 4);
  const catIcons: Record<string, typeof Laptop> = {
    "New Laptops": Sparkles,
    "Used Laptops": Laptop,
    "Gaming Laptops": Gamepad2,
    Apple: Apple,
    "Laptop Parts": Cpu,
    Batteries: BatteryCharging,
    "Screens / LCDs": Monitor,
    "Chargers / Adapters": PlugZap,
  };
  const cats = categoryStats().filter((c) => c.name in catIcons);
  const laptopCount = laptopsOnly().length;

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-3.5 py-1.5 text-[11.5px] font-medium text-[#080808]/75 dark:text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
              {PRODUCTS.length.toLocaleString()} products in live stock
            </p>
            <h1 className="mt-5 font-display text-[38px] font-semibold leading-[1.05] tracking-tight text-[#080808] dark:text-white sm:text-[54px] lg:text-[58px]">
              New &amp; used laptops,
              <br />
              <span className="text-[#687C00] dark:text-[#DFE31D]">honestly priced.</span>
            </h1>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#080808]/55 dark:text-white/55">
              Lahore&apos;s Hafeez Center stock, on your screen. {laptopCount} laptops
              and 1,100+ genuine parts — every used machine bench-tested before it
              is listed, every price the real shop price.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop?cond=new"
                className="rounded-full bg-[#DFE31D] px-6 py-3.5 text-[14px] font-bold text-black transition hover:bg-[#eef53f]"
              >
                Shop new laptops
              </Link>
              <Link
                href="/shop?max=50000&cond=used"
                className="rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-6 py-3.5 text-[14px] font-semibold text-[#080808] dark:text-white transition hover:bg-[#E8E8EB] dark:bg-[#26262C]"
              >
                Used under Rs 50,000
              </Link>
            </div>
          </div>

          {/* featured product */}
          <div className="relative rounded-[24px] bg-[#F4F4F6] dark:bg-[#18181C] p-3">
            <div className="relative overflow-hidden rounded-[18px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.img} alt={hero.name} className="aspect-[4/3] w-full object-cover" />
              <span className="absolute left-3.5 top-3.5 rounded-lg bg-[#DFE31D] px-3 py-1.5 text-[11px] font-bold text-black">
                Featured deal
              </span>
            </div>
            <div className="flex items-center gap-3 px-2 pb-1.5 pt-3.5">
              <div className="min-w-0 flex-1">
                <Link href={`/product/${hero.slug}`} className="block truncate text-[14.5px] font-semibold text-[#080808] dark:text-white hover:text-[#687C00] dark:hover:text-[#DFE31D]">
                  {hero.name}
                </Link>
                <p className="mt-0.5 font-display text-[17px] font-semibold text-[#687C00] dark:text-[#DFE31D]">
                  {pkr(hero.price)}
                  <span className="ml-2 align-middle text-[11px] font-medium text-[#080808]/40 dark:text-white/40">
                    {heroSpecs.slice(0, 2).join(" · ")}
                  </span>
                </p>
              </div>
              <AddIconButton slug={hero.slug} variant="yellow" />
            </div>
          </div>
        </div>

        {/* stat cards */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            { icon: Package, v: PRODUCTS.length.toLocaleString(), l: "Products in live stock" },
            { icon: Laptop, v: laptopCount.toLocaleString(), l: "New & used laptops" },
            { icon: BadgeCheck, v: "30-day", l: "Check warranty on used" },
            { icon: Store, v: "2017", l: "Selling since, Hafeez Center" },
          ].map((s) => (
            <div key={s.l} className="rounded-[20px] bg-[#F4F4F6] dark:bg-[#18181C] p-5">
              <s.icon size={22} className="text-[#687C00] dark:text-[#DFE31D]" />
              <p className="mt-3.5 font-display text-[22px] font-semibold leading-none text-[#080808] dark:text-white">{s.v}</p>
              <p className="mt-1.5 text-[12px] font-medium text-[#080808]/45 dark:text-white/45">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CATEGORY STRIP ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionHead kicker="The catalogue" title="Shop by category" href="/shop" linkLabel="Open full shop" />
        <div className="rounded-[20px] bg-[#F4F4F6] dark:bg-[#18181C] px-2 py-3 sm:px-4">
          <div className="grid grid-cols-4 gap-1 lg:grid-cols-8">
            {cats.map((c) => {
              const Icon = catIcons[c.name];
              return (
                <Link
                  key={c.name}
                  href={`/shop?cat=${encodeURIComponent(c.name)}`}
                  className="group flex flex-col items-center gap-1 rounded-2xl px-1 py-3.5 text-center transition hover:bg-black/[0.04] dark:hover:bg-white/5"
                >
                  <Icon size={24} className="text-[#687C00] dark:text-[#DFE31D] transition group-hover:scale-110" />
                  <span className="mt-1 text-[12px] font-semibold leading-tight text-[#080808] dark:text-white">{c.name}</span>
                  <span className="text-[10.5px] font-medium text-[#080808]/35 dark:text-white/35">
                    {c.count} items
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- NEW ROW ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <SectionHead kicker="Sealed & fresh" title="New laptops" href="/shop?cat=New+Laptops" linkLabel="All new laptops" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {newRow.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ---------- USED PROMO PANEL ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid items-center gap-8 rounded-[24px] bg-[#F4F4F6] dark:bg-[#18181C] p-6 sm:p-9 lg:grid-cols-2">
          <div>
            <p className="text-[12px] font-semibold text-[#687C00] dark:text-[#DFE31D]">Tested, then listed</p>
            <h2 className="mt-2 font-display text-[26px] font-semibold leading-tight tracking-tight text-[#080808] dark:text-white sm:text-[32px]">
              Used laptops, checked like we&apos;d buy them <span className="text-[#687C00] dark:text-[#DFE31D]">ourselves.</span>
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-[#080808]/55 dark:text-white/55">
              Battery, thermals, keyboard, ports — every used machine passes the
              workshop bench before it is listed, and carries a 30-day check
              warranty from the counter.
            </p>
            <Link
              href="/shop?cat=Used+Laptops"
              className="mt-6 inline-block rounded-full bg-[#DFE31D] px-6 py-3.5 text-[14px] font-bold text-black transition hover:bg-[#eef53f]"
            >
              Shop used laptops
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-black/[0.04] dark:bg-white/5">
            {[
              ["460", "Used laptops in stock"],
              ["100%", "Bench-tested first"],
              ["30-day", "Check warranty"],
              ["COD", "Cash on delivery, nationwide"],
            ].map(([v, l]) => (
              <div key={l} className="bg-white dark:bg-[#101013] p-5">
                <p className="font-display text-[22px] font-semibold text-[#080808] dark:text-white">{v}</p>
                <p className="mt-1 text-[12px] font-medium text-[#080808]/45 dark:text-white/45">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- USED ROW ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <SectionHead kicker="Top shelf" title="Used laptops, best first" href="/shop?cat=Used+Laptops" linkLabel="All used laptops" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {usedRow.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ---------- PARTS STRIP ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <SectionHead kicker="Fix it, don't replace it" title="Parts & repairs shelf" href="/shop?cat=Laptop+Parts" linkLabel="All parts" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {partsRow.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ---------- WHY NN ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: FlaskConical,
              title: "Bench-tested first",
              text: "Every used laptop is stress-tested at the workshop — battery, thermals, keyboard, ports — before it ever reaches this page.",
            },
            {
              icon: BadgeCheck,
              title: "30-day check warranty",
              text: "Take it home and use it properly. If something is not right in the first 30 days, bring it back to the counter.",
            },
            {
              icon: MapPin,
              title: "A real shop, since 2017",
              text: "RS Trader — Shop 27B, 2nd Floor, Hafeez Center, Gulberg III, Lahore. Walk in, sit down, and check the machine yourself.",
            },
            {
              icon: Truck,
              title: "Delivery across Pakistan",
              text: "Lahore to Karachi, Islamabad to Quetta — packed properly and shipped with cash on delivery available.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-[20px] bg-[#F4F4F6] dark:bg-[#18181C] p-6">
              <f.icon size={24} className="text-[#687C00] dark:text-[#DFE31D]" />
              <h3 className="mt-4 font-display text-[16px] font-semibold tracking-tight text-[#080808] dark:text-white">{f.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#080808]/50 dark:text-white/50">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
