import Link from "next/link";
import { MapPin, MessageCircle, Phone, User } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY, WHATSAPP } from "@/lib/data";
import Logo from "./Logo";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Laptops",
    links: [
      { label: "New Laptops", href: "/shop?cat=New+Laptops" },
      { label: "Used Laptops", href: "/shop?cat=Used+Laptops" },
      { label: "Gaming Laptops", href: "/shop?cat=Gaming+Laptops" },
      { label: "Apple / MacBook", href: "/shop?cat=Apple" },
      { label: "Under Rs 50,000", href: "/shop?max=50000&cond=used" },
    ],
  },
  {
    title: "Parts & Accessories",
    links: [
      { label: "All Parts", href: "/shop?cat=Laptop+Parts" },
      { label: "Batteries", href: "/shop?cat=Batteries" },
      { label: "Screens / LCDs", href: "/shop?cat=Screens+%2F+LCDs" },
      { label: "Chargers / Adapters", href: "/shop?cat=Chargers+%2F+Adapters" },
      { label: "Keyboards", href: "/shop?cat=Keyboards" },
      { label: "Accessories", href: "/shop?cat=Accessories" },
    ],
  },
  {
    title: "Repair Services",
    links: [
      { label: "All Repairs", href: "/repair" },
      { label: "Screen Replacement", href: "/repair" },
      { label: "Battery Replacement", href: "/repair" },
      { label: "Motherboard / Chip-Level", href: "/repair" },
      { label: "SSD & RAM Upgrades", href: "/repair" },
      { label: "Data Recovery", href: "/repair" },
    ],
  },
  {
    title: "Brands",
    links: [
      { label: "Dell", href: "/shop?brand=Dell" },
      { label: "HP", href: "/shop?brand=HP" },
      { label: "Lenovo", href: "/shop?brand=Lenovo" },
      { label: "Apple", href: "/shop?brand=Apple" },
      { label: "Asus", href: "/shop?brand=Asus" },
      { label: "All brands", href: "/shop" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#F4F4F5] dark:bg-[#0B0B0D] text-[#080808] dark:text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <Logo size={40} />
            <span className="font-display text-[20px] font-semibold tracking-tight">
              RS&nbsp;Laptops<span className="text-[#687C00] dark:text-[#DFE31D]">.</span>
            </span>
          </p>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#080808]/50 dark:text-white/50">
            New & used laptops, genuine parts and accessories — bench-tested at
            our Hafeez Center workshop and delivered across Pakistan since 2017.
          </p>
          <div className="mt-5 space-y-2 text-[13px] font-medium text-[#080808]/80 dark:text-white/80">
            <p className="flex items-center gap-2">
              <MapPin size={14} className="text-[#687C00] dark:text-[#DFE31D]" /> {ADDRESS}
            </p>
            <p className="flex items-center gap-2">
              <User size={14} className="text-[#687C00] dark:text-[#DFE31D]" /> Owner — Zeeshan
            </p>
            <p className="flex items-center gap-2">
              <Phone size={14} className="text-[#687C00] dark:text-[#DFE31D]" /> {PHONE_DISPLAY}
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]"
            >
              <MessageCircle size={14} className="text-[#687C00] dark:text-[#DFE31D]" /> WhatsApp the shop
            </a>
          </div>
        </div>
        {COLS.map((col) => (
          <div key={col.title}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#080808]/40 dark:text-white/40">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[13.5px] font-medium text-[#080808]/70 dark:text-white/70 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-black/5 dark:border-white/5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[11.5px] text-[#080808]/40 dark:text-white/40 sm:px-6">
          <p>RS Trader — Shop 27B, 2nd Floor, Hafeez Center, Gulberg III, Lahore, Pakistan.</p>
          <p>
            Concept redesign built by{" "}
            <a href="https://alisfolio.vercel.app" target="_blank" rel="noreferrer" className="font-medium text-[#080808]/60 dark:text-white/60 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]">
              Ali Rizwan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
