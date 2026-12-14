"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { MessageCircle, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { getProduct, pkr, WHATSAPP, type Product } from "@/lib/data";

interface CartItem {
  slug: string;
  qty: number;
}

interface CartCtx {
  items: CartItem[];
  count: number;
  total: number;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("cart context missing");
  return c;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nn-cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("nn-cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = useCallback((slug: string) => {
    setItems((prev) => {
      const e = prev.find((i) => i.slug === slug);
      if (e) return prev.map((i) => (i.slug === slug ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { slug, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.slug !== slug)
        : prev.map((i) => (i.slug === slug ? { ...i, qty } : i))
    );
  }, []);

  const { count, total } = useMemo(() => {
    let c = 0,
      t = 0;
    for (const i of items) {
      const p = getProduct(i.slug);
      if (p) {
        c += i.qty;
        t += p.price * i.qty;
      }
    }
    return { count: c, total: t };
  }, [items]);

  const value: CartCtx = { items, count, total, add, remove, setQty, open, setOpen };
  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

function CartDrawer() {
  const { items, total, remove, setQty, open, setOpen } = useCart();
  if (!open) return null;

  const lines = items
    .map((i) => ({ item: i, p: getProduct(i.slug) }))
    .filter((x): x is { item: CartItem; p: Product } => !!x.p);

  const waText = encodeURIComponent(
    "Assalam-o-Alaikum RS Laptops, I want to order:\n" +
      lines.map((l) => `• ${l.p.name} x${l.item.qty} — ${pkr(l.p.price * l.item.qty)}`).join("\n") +
      `\nTotal: ${pkr(total)}`
  );

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white dark:bg-[#0E0E10] text-[#080808] dark:text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 px-5 py-4">
          <p className="flex items-center gap-2 font-display text-[16px] font-semibold tracking-tight">
            <ShoppingCart size={18} /> Your cart
            <span className="text-[12px] font-semibold text-[#687C00] dark:text-[#DFE31D]">
              {lines.length} item{lines.length === 1 ? "" : "s"}
            </span>
          </p>
          <button
            onClick={() => setOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F4F6] dark:bg-[#18181C] text-[#080808]/80 dark:text-white/80 transition hover:text-[#080808] dark:hover:text-white"
            aria-label="Close cart"
          >
            <X size={17} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 && (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-[15px] font-semibold">Cart is empty</p>
                <p className="mt-1 text-[13px] text-[#080808]/50 dark:text-white/50">
                  Add a laptop, a part, anything — it will show up here.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-block rounded-full bg-[#DFE31D] px-5 py-2.5 text-[13px] font-bold text-black"
                >
                  Browse the shop
                </Link>
              </div>
            </div>
          )}
          <ul className="divide-y divide-black/[0.06] dark:divide-white/5">
            {lines.map(({ item, p }) => (
              <li key={item.slug} className="flex gap-3 py-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-16 w-20 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={() => setOpen(false)}
                    className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#080808]/90 dark:text-white/90 hover:underline"
                  >
                    {p.name}
                  </Link>
                  <p className="mt-1 text-[13px] font-semibold text-[#687C00] dark:text-[#DFE31D]">
                    {pkr(p.price)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => setQty(item.slug, item.qty - 1)}
                      className="grid h-7 w-7 place-items-center rounded-full border border-black/15 dark:border-white/15 text-[#080808]/80 dark:text-white/80"
                      aria-label="Decrease"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-5 text-center text-[13px] font-semibold">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => setQty(item.slug, item.qty + 1)}
                      className="grid h-7 w-7 place-items-center rounded-full border border-black/15 dark:border-white/15 text-[#080808]/80 dark:text-white/80"
                      aria-label="Increase"
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      onClick={() => remove(item.slug)}
                      className="ml-auto text-[#080808]/35 dark:text-white/35 transition hover:text-[#FF4D67]"
                      aria-label="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {lines.length > 0 && (
          <div className="border-t border-black/10 dark:border-white/10 px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#080808]/55 dark:text-white/55">Total</span>
              <span className="font-display text-[19px] font-semibold">{pkr(total)}</span>
            </div>
            <p className="mt-1 text-[11px] text-[#080808]/40 dark:text-white/40">
              Cash on delivery available. Final confirmation on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#DFE31D] px-5 py-3.5 text-[14px] font-bold text-black transition hover:bg-[#eef53f]"
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}

export function AddButton({ slug, big = false }: { slug: string; big?: boolean }) {
  const { add } = useCart();
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        add(slug);
      }}
      className={
        big
          ? "flex w-full items-center justify-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-[#F4F4F6] dark:bg-[#18181C] px-7 py-4 text-[15px] font-semibold text-[#080808] dark:text-white transition hover:border-[#DFE31D]/60"
          : "flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#E8E8EB] dark:bg-[#26262C] px-4 text-[13px] font-semibold text-[#080808] dark:text-white transition hover:bg-[#DFE31D] hover:text-black"
      }
    >
      <ShoppingCart size={big ? 17 : 14} /> Add to Cart
    </button>
  );
}

export function AddIconButton({ slug, variant = "dark" }: { slug: string; variant?: "dark" | "yellow" }) {
  const { add } = useCart();
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        add(slug);
      }}
      aria-label="Add to cart"
      className={
        variant === "yellow"
          ? "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#DFE31D] text-black transition hover:bg-[#eef53f]"
          : "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/45 text-[#FFFFFF] backdrop-blur transition hover:bg-[#DFE31D] hover:text-black"
      }
    >
      <Plus size={variant === "yellow" ? 19 : 16} />
    </button>
  );
}

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="relative flex items-center gap-2 rounded-full px-2 py-2 text-[13px] font-medium text-[#080808]/85 dark:text-white/85 transition hover:text-[#687C00] dark:hover:text-[#DFE31D]"
      aria-label="Open cart"
    >
      <span className="relative">
        <ShoppingCart size={19} />
        {count > 0 && (
          <span className="absolute -right-2 -top-1.5 grid h-4.5 min-w-[18px] place-items-center rounded-full bg-[#DFE31D] px-1 text-[10px] font-bold text-black">
            {count}
          </span>
        )}
      </span>
      <span className="hidden sm:inline">Cart</span>
    </button>
  );
}
