"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";

export interface SortOption {
  value: string;
  label: string;
  href: string;
}

export default function SortPill({ options, current }: { options: SortOption[]; current: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = options.find((o) => o.value === current) || options[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-4 py-2.5 text-[13px] font-medium text-[#080808]/85 dark:text-white/85 transition hover:text-[#080808] dark:hover:text-white"
      >
        <ArrowUpDown size={14} className="text-[#687C00] dark:text-[#DFE31D]" />
        {active.label}
        <ChevronDown size={14} className={`text-[#080808]/40 dark:text-white/40 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-[#F4F4F6] dark:bg-[#18181C] p-1.5 shadow-2xl">
          {options.map((o) => (
            <Link
              key={o.value}
              href={o.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition hover:bg-black/[0.04] dark:hover:bg-white/5 ${
                o.value === current ? "text-[#687C00] dark:text-[#DFE31D]" : "text-[#080808]/80 dark:text-white/80"
              }`}
            >
              {o.label}
              {o.value === current && <Check size={15} />}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
