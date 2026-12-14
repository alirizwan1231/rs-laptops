"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Search } from "lucide-react";

export interface BrandItem {
  name: string;
  count: number;
  href: string;
  active: boolean;
}

export default function BrandFilter({ items }: { items: BrandItem[] }) {
  const [q, setQ] = useState("");
  const shown = items.filter((b) => b.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="flex items-center gap-2 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-4 py-2.5">
        <Search size={14} className="shrink-0 text-[#080808]/35 dark:text-white/35" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search brands"
          className="w-full bg-transparent text-[13px] font-medium text-[#080808] dark:text-white outline-none placeholder:text-black/35 dark:placeholder:text-[#080808]/35 dark:text-white/35"
        />
      </div>
      <ul className="mt-3 max-h-60 space-y-0.5 overflow-y-auto pr-1">
        {shown.map((b) => (
          <li key={b.name}>
            <Link
              href={b.href}
              className="group flex items-center gap-2.5 rounded-lg px-2 py-[7px] transition hover:bg-black/[0.04] dark:hover:bg-white/5"
            >
              <span
                className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] transition ${
                  b.active ? "bg-[#DFE31D]" : "border border-black/25 dark:border-white/25 group-hover:border-black/50 dark:border-white/50"
                }`}
              >
                {b.active && <Check size={12} strokeWidth={3.5} className="text-black" />}
              </span>
              <span className={`flex-1 text-[13.5px] font-medium ${b.active ? "text-[#080808] dark:text-white" : "text-[#080808]/75 dark:text-white/75"}`}>
                {b.name}
              </span>
              <span className="text-[12px] text-[#080808]/35 dark:text-white/35">{b.count}</span>
            </Link>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="px-2 py-2 text-[13px] text-[#080808]/40 dark:text-white/40">No brand matches</li>
        )}
      </ul>
    </div>
  );
}
