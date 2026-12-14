"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, SlidersHorizontal, X } from "lucide-react";
import { pkr } from "@/lib/data";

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
  const merged: Record<string, string | undefined> = { ...sp, ...patch, page: undefined };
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
  onGo,
}: {
  href: string;
  active: boolean;
  label: string;
  count?: number;
  onGo: () => void;
}) {
  return (
    <Link href={href} onClick={onGo} className="flex items-center gap-2.5 rounded-lg px-2 py-[9px] transition hover:bg-black/[0.04] dark:hover:bg-white/5">
      <span
        className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] ${
          active ? "bg-[#DFE31D]" : "border border-black/25 dark:border-white/25"
        }`}
      >
        {active && <Check size={12} strokeWidth={3.5} className="text-black" />}
      </span>
      <span className={`flex-1 text-[14px] font-medium ${active ? "text-[#080808] dark:text-white" : "text-[#080808]/75 dark:text-white/75"}`}>{label}</span>
      {count !== undefined && <span className="text-[12px] text-[#080808]/35 dark:text-white/35">{count}</span>}
    </Link>
  );
}

export default function MobileFilters({
  sp,
  cats,
  brandItems,
}: {
  sp: SP;
  cats: { name: string; count: number }[];
  brandItems: { name: string; count: number }[];
}) {
  const [open, setOpen] = useState(false);
  const activeCount = [sp.cat, sp.brand, sp.cond, sp.max].filter(Boolean).length;
  const close = () => setOpen(false);
  const head = "text-[11px] font-semibold uppercase tracking-[0.16em] text-[#080808]/40 dark:text-white/40";

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-4 py-2.5 text-[13px] font-medium text-[#080808]/85 dark:text-white/85"
      >
        <SlidersHorizontal size={14} className="text-[#687C00] dark:text-[#DFE31D]" />
        Filters
        {activeCount > 0 && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#DFE31D] px-1 text-[11px] font-bold text-black">
            {activeCount}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-[80]">
          <button aria-label="Close filters" onClick={close} className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-y-0 left-0 flex w-[302px] max-w-[86vw] flex-col bg-[#F4F4F5] dark:bg-[#0B0B0D] text-[#080808] dark:text-white shadow-2xl">
            <div className="flex items-center justify-between px-5 pb-2 pt-5">
              <p className="font-display text-[18px] font-semibold">Filters</p>
              <button onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F4F6] dark:bg-[#18181C]">
                <X size={17} />
              </button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto px-4 py-3">
              <div>
                <p className={`${head} px-2`}>Condition</p>
                <div className="mt-1.5">
                  <CheckRow href={buildHref(sp, { cond: undefined })} active={!sp.cond} label="Any condition" onGo={close} />
                  <CheckRow href={buildHref(sp, { cond: "new" })} active={sp.cond === "new"} label="New" onGo={close} />
                  <CheckRow href={buildHref(sp, { cond: "used" })} active={sp.cond === "used"} label="Used · Tested" onGo={close} />
                  <CheckRow href={buildHref(sp, { cond: "part-or-accessory" })} active={sp.cond === "part-or-accessory"} label="Parts & accessories" onGo={close} />
                </div>
              </div>
              <div>
                <p className={`${head} px-2`}>Shelves</p>
                <div className="mt-1.5">
                  <CheckRow href={buildHref(sp, { cat: undefined })} active={!sp.cat} label="All products" onGo={close} />
                  {cats.map((c) => (
                    <CheckRow key={c.name} href={buildHref(sp, { cat: c.name })} active={sp.cat === c.name} label={c.name} count={c.count} onGo={close} />
                  ))}
                </div>
              </div>
              <div>
                <p className={`${head} px-2`}>Max price</p>
                <div className="mt-1.5">
                  <CheckRow href={buildHref(sp, { max: undefined })} active={!sp.max} label="Any price" onGo={close} />
                  {[30000, 50000, 100000, 200000].map((m) => (
                    <CheckRow key={m} href={buildHref(sp, { max: String(m) })} active={sp.max === String(m)} label={`Under ${pkr(m)}`} onGo={close} />
                  ))}
                </div>
              </div>
              <div>
                <p className={`${head} px-2`}>Brands</p>
                <div className="mt-1.5">
                  {brandItems.map((b) => (
                    <CheckRow
                      key={b.name}
                      href={buildHref(sp, { brand: sp.brand === b.name ? undefined : b.name })}
                      active={sp.brand === b.name}
                      label={b.name}
                      count={b.count}
                      onGo={close}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="p-5 pt-2">
              <Link href="/shop" onClick={close} className="block rounded-full bg-[#DFE31D] py-3 text-center text-[13.5px] font-bold text-black">
                Reset all filters
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
