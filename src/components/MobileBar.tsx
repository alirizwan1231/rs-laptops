"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, MessageCircle, ShoppingCart, Wrench } from "lucide-react";
import { WHATSAPP } from "@/lib/data";
import { useCart } from "./cart";

export default function MobileBar() {
  const { count, setOpen } = useCart();
  const path = usePathname();

  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10.5px] font-medium";
  const active = "text-[#687C00] dark:text-[#DFE31D]";
  const idle = "text-[#080808]/50 dark:text-white/50";

  return (
    <nav className="fixed inset-x-0 bottom-0 z-[70] border-t border-black/10 dark:border-white/10 bg-[#F4F4F5] dark:bg-[#0B0B0D] pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="flex">
        <Link href="/" className={`${item} ${path === "/" ? active : idle}`}>
          <Home size={21} />
          Home
        </Link>
        <Link href="/shop" className={`${item} ${path.startsWith("/shop") ? active : idle}`}>
          <LayoutGrid size={21} />
          Shop
        </Link>
        <Link href="/repair" className={`${item} ${path.startsWith("/repair") ? active : idle}`}>
          <Wrench size={21} />
          Repair
        </Link>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Assalam-o-Alaikum RS Laptops, mujhe laptop ke baare me maloomat chahiye.")}`}
          target="_blank"
          rel="noreferrer"
          className={`${item} ${idle}`}
        >
          <MessageCircle size={21} />
          WhatsApp
        </a>
        <button onClick={() => setOpen(true)} className={`${item} ${idle} relative`}>
          <span className="relative">
            <ShoppingCart size={21} />
            {count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 grid h-4.5 min-w-[18px] place-items-center rounded-full bg-[#DFE31D] px-1 text-[10px] font-bold text-black">
                {count}
              </span>
            )}
          </span>
          Cart
        </button>
      </div>
    </nav>
  );
}
