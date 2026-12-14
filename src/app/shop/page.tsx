import Link from "next/link";
import { Check, ChevronRight, ChevronUp, SearchX, X } from "lucide-react";
import {
  brands,
  categoryStats,
  pkr,
  PRODUCTS,
  type Product,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import MobileFilters from "@/components/MobileFilters";
import SortPill from "@/components/SortPill";
import BrandFilter from "@/components/BrandFilter";

const PAGE_SIZE = 48;

interface SP {
  cat?: string;
  brand?: string;
  cond?: string;
  q?: string;
  max?: string;
  sort?: string;
  page?: string;
}

function buildHref(sp: SP, patch: Partial<SP>): string {
  const merged: Record<string, string | undefined> = { ...sp, ...patch, page: patch.page };
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(merged)) if (v) qs.set(k, v);
  const s = qs.toString();
  return s ? `/shop?${s}` : "/shop";
}

function CheckRow({
  href,
  active,
  label,
  count,
}: {
  href: string;
  active: boolean;
  label: string;
  count?: number;
}) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 rounded-lg px-2 py-[7px] transition hover:bg-black/[0.04] dark:hover:bg-white/5">
      <span
        className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] transition ${
          active ? "bg-[#DFE31D]" : "border border-black/25 dark:border-white/25 group-hover:border-black/50 dark:border-white/50"
        }`}
      >
        {active && <Check size={12} strokeWidth={3.5} className="text-black" />}
      </span>
      <span className={`flex-1 text-[13.5px] font-medium ${active ? "text-[#080808] dark:text-white" : "text-[#080808]/75 dark:text-white/75"}`}>{label}</span>
      {count !== undefined && <span className="text-[12px] text-[#080808]/35 dark:text-white/35">{count}</span>}
    </Link>
  );
}

function SideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center justify-between font-display text-[15px] font-semibold text-[#080808] dark:text-white">
        {title}
        <ChevronUp size={15} className="text-[#080808]/40 dark:text-white/40" />
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

const TABS: { label: string; cat?: string }[] = [
  { label: "All Items" },
  { label: "New Laptops", cat: "New Laptops" },
  { label: "Used Laptops", cat: "Used Laptops" },
  { label: "Gaming", cat: "Gaming Laptops" },
  { label: "Apple", cat: "Apple" },
  { label: "Parts", cat: "Laptop Parts" },
  { label: "Accessories", cat: "Accessories" },
];

export default function ShopPage({ searchParams }: { searchParams: SP }) {
  const sp = searchParams;
  let list: Product[] = [...PRODUCTS];
  if (sp.cat) list = list.filter((p) => p.cat === sp.cat);
  if (sp.brand) list = list.filter((p) => p.brand === sp.brand);
  if (sp.cond) list = list.filter((p) => p.cond === sp.cond);
  if (sp.max) list = list.filter((p) => p.price <= Number(sp.max));
  if (sp.q) {
    const q = sp.q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q)
    );
  }
  const sort = sp.sort || "featured";
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => b.price - a.price);

  const total = list.length;
  const page = Math.max(1, Number(sp.page || 1));
  const pages = Math.ceil(total / PAGE_SIZE);
  const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const cats = categoryStats();
  const brandItems = brands().map((b) => ({
    name: b,
    count: PRODUCTS.filter((p) => p.brand === b).length,
    href: buildHref(sp, { brand: sp.brand === b ? undefined : b, page: undefined }),
    active: sp.brand === b,
  }));

  const sortOptions = [
    { value: "featured", label: "Top rated", href: buildHref(sp, { sort: "featured", page: undefined }) },
    { value: "price-asc", label: "Price: low to high", href: buildHref(sp, { sort: "price-asc", page: undefined }) },
    { value: "price-desc", label: "Price: high to low", href: buildHref(sp, { sort: "price-desc", page: undefined }) },
    { value: "name", label: "Name: A–Z", href: buildHref(sp, { sort: "name", page: undefined }) },
  ];

  const activeFilters: { label: string; clear: Partial<SP> }[] = [];
  if (sp.cat) activeFilters.push({ label: sp.cat, clear: { cat: undefined } });
  if (sp.brand) activeFilters.push({ label: sp.brand, clear: { brand: undefined } });
  if (sp.cond)
    activeFilters.push({
      label: sp.cond === "new" ? "New" : sp.cond === "used" ? "Used" : "Parts & accessories",
      clear: { cond: undefined },
    });
  if (sp.max) activeFilters.push({ label: `Under ${pkr(Number(sp.max))}`, clear: { max: undefined } });
  if (sp.q) activeFilters.push({ label: `“${sp.q}”`, clear: { q: undefined } });

  const pageBtn =
    "rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-5 py-2.5 text-[13px] font-medium text-[#080808]/85 dark:text-white/85 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]";

  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:py-9">
      {/* breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#080808]/40 dark:text-white/40">
        <Link href="/" className="transition hover:text-[#080808] dark:hover:text-white">Home</Link>
        <ChevronRight size={12} />
        <span className="text-[#080808]/70 dark:text-white/70">Shop</span>
        {sp.cat && (
          <>
            <ChevronRight size={12} />
            <span className="text-[#080808]/70 dark:text-white/70">{sp.cat}</span>
          </>
        )}
      </nav>

      {/* title + tabs + sort */}
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-8">
        <h1 className="font-display text-[30px] font-semibold leading-none tracking-tight text-[#080808] dark:text-white sm:text-[34px]">
          {sp.cat || (sp.q ? `“${sp.q}”` : "Bestsellers")}
        </h1>
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:flex-1">
          {TABS.map((t) => {
            const active = t.cat ? sp.cat === t.cat : !sp.cat;
            return (
              <Link
                key={t.label}
                href={buildHref(sp, { cat: t.cat, page: undefined })}
                className={`whitespace-nowrap text-[13.5px] font-medium transition ${
                  active ? "text-[#687C00] dark:text-[#DFE31D]" : "text-[#080808]/50 dark:text-white/50 hover:text-[#080808] dark:hover:text-white"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </div>
        <div className="hidden lg:block">
          <SortPill options={sortOptions} current={sort} />
        </div>
      </div>

      {/* mobile toolbar */}
      <div className="mt-4 flex items-center gap-2.5 lg:hidden">
        <MobileFilters sp={sp} cats={cats} brandItems={brandItems} />
        <SortPill options={sortOptions} current={sort} />
        <span className="ml-auto text-[12.5px] font-medium text-[#080808]/40 dark:text-white/40">{total.toLocaleString()} products</span>
      </div>

      <div className="mt-7 grid gap-10 lg:grid-cols-[232px_1fr]">
        {/* sidebar — desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-36 space-y-8">
            {activeFilters.length > 0 && (
              <div>
                <Link href="/shop" className="flex items-center gap-1.5 text-[13px] font-medium text-[#080808]/70 dark:text-white/70 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]">
                  <X size={14} /> Reset filters
                </Link>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeFilters.map((f) => (
                    <Link
                      key={f.label}
                      href={buildHref(sp, { ...f.clear, page: undefined })}
                      className="flex items-center gap-1.5 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] py-1.5 pl-3.5 pr-2.5 text-[12px] font-medium text-[#080808]/85 dark:text-white/85 transition hover:text-[#080808] dark:hover:text-white"
                    >
                      {f.label}
                      <X size={13} className="text-[#080808]/50 dark:text-white/50" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <SideSection title="Shelves">
              <div className="space-y-0.5">
                <CheckRow href={buildHref(sp, { cat: undefined, page: undefined })} active={!sp.cat} label="All products" count={PRODUCTS.length} />
                {cats.map((c) => (
                  <CheckRow key={c.name} href={buildHref(sp, { cat: c.name, page: undefined })} active={sp.cat === c.name} label={c.name} count={c.count} />
                ))}
              </div>
            </SideSection>

            <SideSection title="Price">
              <div className="space-y-0.5">
                <CheckRow href={buildHref(sp, { max: undefined, page: undefined })} active={!sp.max} label="Any price" />
                {[30000, 50000, 100000, 200000].map((m) => (
                  <CheckRow key={m} href={buildHref(sp, { max: String(m), page: undefined })} active={sp.max === String(m)} label={`Under ${pkr(m)}`} />
                ))}
              </div>
            </SideSection>

            <SideSection title="Brand">
              <BrandFilter items={brandItems} />
            </SideSection>

            <SideSection title="Condition">
              <div className="space-y-0.5">
                <CheckRow href={buildHref(sp, { cond: undefined, page: undefined })} active={!sp.cond} label="Any condition" />
                <CheckRow href={buildHref(sp, { cond: "new", page: undefined })} active={sp.cond === "new"} label="New" />
                <CheckRow href={buildHref(sp, { cond: "used", page: undefined })} active={sp.cond === "used"} label="Used · Tested" />
                <CheckRow href={buildHref(sp, { cond: "part-or-accessory", page: undefined })} active={sp.cond === "part-or-accessory"} label="Parts & accessories" />
              </div>
            </SideSection>
          </div>
        </aside>

        {/* grid */}
        <div>
          <p className="mb-4 hidden text-[13px] font-medium text-[#080808]/40 dark:text-white/40 lg:block">
            {total.toLocaleString()} products
          </p>
          {shown.length === 0 ? (
            <div className="grid place-items-center rounded-[20px] bg-[#F4F4F6] dark:bg-[#18181C] py-24 text-center">
              <div className="px-6">
                <SearchX size={34} className="mx-auto text-[#080808]/30 dark:text-white/30" />
                <p className="mt-3 font-display text-[17px] font-semibold text-[#080808] dark:text-white">Nothing on this shelf</p>
                <p className="mt-1 text-[13px] text-[#080808]/50 dark:text-white/50">
                  Try a different search, or clear the filters.
                </p>
                <Link href="/shop" className="mt-4 inline-block rounded-full bg-[#DFE31D] px-5 py-2.5 text-[13px] font-bold text-black">
                  Clear all filters
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                {shown.map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
              </div>
              {pages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  {page > 1 && (
                    <Link href={buildHref(sp, { page: String(page - 1) })} className={pageBtn}>
                      ← Prev
                    </Link>
                  )}
                  <span className="px-2 text-[13px] font-medium text-[#080808]/50 dark:text-white/50">
                    Page {page} of {pages}
                  </span>
                  {page < pages && (
                    <Link href={buildHref(sp, { page: String(page + 1) })} className={pageBtn}>
                      Next →
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
