import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, Wrench } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY } from "@/lib/data";
import { REPAIRS, REPAIR_WA, RepairCard } from "@/components/repairs";

export const metadata: Metadata = {
  title: "Laptop Repair Services in Lahore — RS Laptops",
  description:
    "Chip-level laptop repair in Hafeez Center, Lahore: screens, batteries, keyboards, motherboard repair, SSD/RAM upgrades, hinges, data recovery and more by RS Trader.",
};

const STEPS = [
  {
    n: "01",
    t: "Tell us the problem",
    d: "WhatsApp the fault and your laptop model, or bring the machine straight to the shop.",
  },
  {
    n: "02",
    t: "Diagnosis & quote",
    d: "We check the laptop, find the faulty part and give you a clear price before any work starts.",
  },
  {
    n: "03",
    t: "Repair with quality parts",
    d: "Most parts — screens, batteries, keyboards, SSDs — come straight from our own stock of 1,100+ parts.",
  },
  {
    n: "04",
    t: "Tested handover",
    d: "The repair is tested in front of you before you take the laptop home.",
  },
];

export default function RepairPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      {/* ---------- HEAD ---------- */}
      <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#687C00] dark:text-[#DFE31D]">
        <Wrench size={14} /> RS Trader — Repair Shop
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-[34px] font-semibold leading-[1.05] tracking-tight text-[#080808] dark:text-white sm:text-[46px]">
        Laptop repair in Hafeez Center, Lahore
      </h1>
      <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#080808]/60 dark:text-white/60">
        Dead laptop, cracked screen, weak battery or a machine that just crawls — our
        technicians handle everything from a simple keyboard swap to chip-level
        motherboard repair. No repair starts without your approval on the price.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${REPAIR_WA}?text=${encodeURIComponent(
            "Hello RS Laptops, I need a laptop repair. The problem is: "
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#DFE31D] px-5 py-3 text-[14px] font-semibold text-black transition hover:bg-[#eef53f]"
        >
          <MessageCircle size={15} /> WhatsApp the problem
        </a>
        <a
          href={`tel:+92${PHONE_DISPLAY.replace(/\s/g, "").slice(1)}`}
          className="flex items-center gap-2 rounded-full bg-[#F4F4F6] px-5 py-3 text-[14px] font-semibold text-[#080808] transition hover:bg-black/[0.07] dark:bg-[#18181C] dark:text-white dark:hover:bg-white/10"
        >
          <Phone size={15} /> {PHONE_DISPLAY}
        </a>
      </div>

      {/* ---------- SERVICES ---------- */}
      <h2 className="mt-14 font-display text-[24px] font-semibold tracking-tight text-[#080808] dark:text-white sm:text-[28px]">
        What we repair & upgrade
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REPAIRS.map((r) => (
          <RepairCard key={r.title} r={r} />
        ))}
      </div>

      {/* ---------- HOW IT WORKS ---------- */}
      <h2 className="mt-14 font-display text-[24px] font-semibold tracking-tight text-[#080808] dark:text-white sm:text-[28px]">
        How a repair works
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-[20px] border border-black/[0.07] p-5 dark:border-white/[0.08]">
            <p className="text-[13px] font-bold tracking-widest text-[#687C00] dark:text-[#DFE31D]">{s.n}</p>
            <h3 className="mt-2 text-[15.5px] font-semibold text-[#080808] dark:text-white">{s.t}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#080808]/55 dark:text-white/55">{s.d}</p>
          </div>
        ))}
      </div>

      {/* ---------- VISIT ---------- */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#080808] px-6 py-9 text-white sm:px-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-[24px] font-semibold tracking-tight sm:text-[28px]">
            Bring it to the shop
          </h2>
          <p className="mt-2 flex max-w-lg items-start gap-2 text-[14.5px] leading-relaxed text-white/65">
            <MapPin size={16} className="mt-0.5 shrink-0 text-[#DFE31D]" />
            {ADDRESS} — RS Trader, owner Zeeshan. Walk in with the laptop, or WhatsApp a
            photo of the problem first and we'll tell you what it likely needs.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${REPAIR_WA}?text=${encodeURIComponent(
              "Hello RS Laptops, I want to visit for a repair. My laptop and problem: "
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#DFE31D] px-5 py-3 text-[14px] font-semibold text-black transition hover:bg-[#eef53f]"
          >
            <MessageCircle size={15} /> Book on WhatsApp
          </a>
          <Link
            href="/shop?cat=Laptop+Parts"
            className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-white/20"
          >
            Browse spare parts
          </Link>
        </div>
      </div>
    </main>
  );
}
