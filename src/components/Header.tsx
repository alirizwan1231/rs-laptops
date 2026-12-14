"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Menu, Phone, Search, Wrench, X } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY, pkr, searchProducts } from "@/lib/data";
import { CartButton } from "./cart";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const NAV = [
  { label: "New Laptops", href: "/shop?cat=New+Laptops" },
  { label: "Used Laptops", href: "/shop?cat=Used+Laptops" },
  { label: "Gaming", href: "/shop?cat=Gaming+Laptops" },
  { label: "Apple", href: "/shop?cat=Apple" },
  { label: "Parts", href: "/shop?cat=Laptop+Parts" },
  { label: "Batteries", href: "/shop?cat=Batteries" },
  { label: "Screens", href: "/shop?cat=Screens+%2F+LCDs" },
  { label: "Accessories", href: "/shop?cat=Accessories" },
];

export default function Header() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const results = searchProducts(q);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      setFocused(false);
      router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return (
    <>
      <div className="border-b border-black/5 dark:border-white/5 bg-[#F4F4F5] dark:bg-[#0B0B0D] text-[#080808]/60 dark:text-white/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] font-medium sm:px-6">
          <p className="flex items-center gap-1.5">
            <MapPin size={12} className="text-[#687C00] dark:text-[#DFE31D]" />
            <span className="hidden sm:inline">{ADDRESS} —</span> Since 2017
          </p>
          <p className="hidden md:block">
            Every used laptop bench-tested · 30-day check warranty · Delivery across Pakistan
          </p>
          <a href={`tel:+92${PHONE_DISPLAY.replace(/\s/g, "").slice(1)}`} className="flex items-center gap-1.5 text-[#080808]/85 dark:text-white/85 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]">
            <Phone size={12} className="text-[#687C00] dark:text-[#DFE31D]" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-black/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6">
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F4F6] dark:bg-[#18181C] text-[#080808] dark:text-white lg:hidden"
            onClick={() => setMenu((m) => !m)}
            aria-label="Menu"
          >
            {menu ? <X size={19} /> : <Menu size={19} />}
          </button>

          <Link href="/" className="flex items-center gap-2.5" aria-label="RS Laptops — home">
            <Logo size={40} />
            <span className="font-display text-[20px] font-semibold tracking-tight text-[#080808] dark:text-white">
              RS&nbsp;Laptops<span className="text-[#687C00] dark:text-[#DFE31D]">.</span>
            </span>
          </Link>

          <div ref={boxRef} className="relative order-last w-full flex-1 basis-full lg:order-none lg:mx-auto lg:max-w-xl lg:basis-auto">
            <form
              onSubmit={go}
              className="flex items-center gap-2 rounded-full bg-[#F4F4F6] dark:bg-[#18181C] px-5 transition focus-within:ring-2 focus-within:ring-[#DFE31D]/70"
            >
              <Search size={16} className="shrink-0 text-[#080808]/40 dark:text-white/40" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => setFocused(true)}
                placeholder="Search 2,146 products — try “Latitude 7420” or “RTX 4060”"
                className="w-full bg-transparent py-3 text-[14px] font-medium text-[#080808] dark:text-white outline-none placeholder:text-black/35 dark:placeholder:text-[#080808]/35 dark:text-white/35"
              />
            </form>
            {focused && results.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-[#F4F4F6] dark:bg-[#18181C] shadow-2xl">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={() => setFocused(false)}
                    className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-black/[0.04] dark:hover:bg-white/5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt="" className="h-10 w-12 rounded-md object-cover" />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#080808]/90 dark:text-white/90">
                      {p.name}
                    </span>
                    <span className="text-[13px] font-semibold text-[#687C00] dark:text-[#DFE31D]">
                      {pkr(p.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Link
              href="/shop"
              className="hidden items-center gap-2 rounded-full bg-[#DFE31D] px-4 py-2.5 text-[13px] font-semibold text-black transition hover:bg-[#eef53f] md:flex"
            >
              <Menu size={15} /> Catalog
            </Link>
            <ThemeToggle />
            <CartButton />
          </div>
        </div>

        <nav className="hidden lg:block">
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 pb-3 sm:px-6">
            {NAV.map((n, i) => (
              <Link
                key={n.label}
                href={n.href}
                className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition hover:text-[#687C00] dark:hover:text-[#DFE31D] ${
                  i === 0 ? "text-[#687C00] dark:text-[#DFE31D]" : "text-[#080808]/70 dark:text-white/70"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/shop" className="rounded-full px-3.5 py-2 text-[13px] font-medium text-[#080808]/70 dark:text-white/70 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]">
              All Shop
            </Link>
            <Link
              href="/repair"
              className="ml-1 flex items-center gap-1.5 rounded-full bg-[#080808] px-3.5 py-2 text-[13px] font-semibold text-[#DFE31D] transition hover:bg-black/85 dark:bg-[#DFE31D] dark:text-black dark:hover:bg-[#eef53f]"
            >
              <Wrench size={13} /> Laptop Repair
            </Link>
          </div>
        </nav>

        {menu && (
          <nav className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#080808] lg:hidden">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                onClick={() => setMenu(false)}
                className="block border-b border-black/5 dark:border-white/5 px-5 py-3 text-[14px] font-medium text-[#080808]/85 dark:text-white/85"
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/shop"
              onClick={() => setMenu(false)}
              className="block border-b border-black/5 dark:border-white/5 px-5 py-3 text-[14px] font-medium text-[#687C00] dark:text-[#DFE31D]"
            >
              All Shop
            </Link>
            <Link
              href="/repair"
              onClick={() => setMenu(false)}
              className="flex items-center gap-2 px-5 py-3 text-[14px] font-semibold text-[#080808] dark:text-[#DFE31D]"
            >
              <Wrench size={15} /> Laptop Repair Services
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
