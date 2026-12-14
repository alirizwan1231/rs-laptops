"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY, PRODUCTS, WHATSAPP, pkr, type Product } from "@/lib/data";
import Logo from "./Logo";

/* ---------------- types ---------------- */

type Action = { label: string; href: string; external?: boolean };
type Msg = {
  role: "bot" | "user";
  text: string;
  products?: Product[];
  actions?: Action[];
};

const MAIN_MENU = [
  "Laptop prices",
  "Repair services",
  "Shop address",
  "Delivery info",
  "Warranty",
  "Order on WhatsApp",
];

const BUDGET_CHIPS = ["Under Rs 30,000", "Under Rs 50,000", "Under Rs 100,000", "Gaming laptops", "MacBook"];

const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* ---------------- product search ---------------- */

const BRANDS = ["dell", "hp", "lenovo", "apple", "asus", "acer", "msi", "toshiba", "samsung", "microsoft", "razer", "huawei", "lg", "fujitsu", "panasonic", "gigabyte", "alienware", "chromebook"];
const STOP = new Set(["the", "a", "an", "hai", "ha", "ka", "ki", "ke", "me", "mein", "chahiye", "chahta", "price", "qeemat", "kitne", "kitna", "under", "below", "tak", "andar", "rs", "rupees", "laptop", "laptops", "show", "dikhao", "batao", "please", "for", "and", "with", "wala", "wali", "best", "acha", "achi", "good", "mujhe", "muje", "need", "want", "buy", "lena", "suggest", "recommend", "koi", "any", "in", "of", "to"]);

function parseBudget(q: string): number | null {
  const m = q.replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*(k|lakh|lac|hazaar|hazar|thousand)?/);
  if (!m) return null;
  let n = parseFloat(m[1]);
  const unit = m[2];
  if (unit === "k" || unit === "hazaar" || unit === "hazar" || unit === "thousand") n *= 1000;
  else if (unit === "lakh" || unit === "lac") n *= 100000;
  if (n >= 5000) return Math.round(n);
  return null;
}

function findProducts(qRaw: string): Product[] {
  const q = qRaw.toLowerCase();
  const budget = parseBudget(q);
  const brand = BRANDS.find((b) => new RegExp(`\\b${b}\\b`).test(q));
  const gaming = /gaming|rtx|gtx/.test(q);
  const mac = /macbook|mac\b/.test(q);
  const wantUsed = /\bused\b|second hand|purana/.test(q);
  const wantNew = /\bnew\b|brand new|sealed|naya/.test(q);
  const partWords = /battery|screen|lcd|keyboard|charger|adapter|ssd|ram|hinge|fan|touchpad|motherboard/.test(q);

  const tokens = q
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t) && !/^\d+$/.test(t) || /^[a-z]\d+$|^\d{3,}$/.test(t));

  let pool = PRODUCTS.filter((p) => p.stock !== "Out of stock");
  if (gaming) pool = pool.filter((p) => p.cat === "Gaming Laptops");
  else if (mac || brand === "apple") pool = pool.filter((p) => p.cat === "Apple" || /macbook/i.test(p.name));
  else if (partWords && !/laptop/.test(q)) pool = pool.filter((p) => p.cond === "part-or-accessory");
  else pool = pool.filter((p) => p.cond === "new" || p.cond === "used");

  if (brand && !mac) pool = pool.filter((p) => p.brand.toLowerCase().includes(brand) || p.name.toLowerCase().includes(brand));
  if (wantUsed) pool = pool.filter((p) => p.cond === "used");
  if (wantNew) pool = pool.filter((p) => p.cond === "new");
  if (budget) pool = pool.filter((p) => p.price <= budget);

  const scored = pool
    .map((p) => {
      const hay = `${p.name} ${p.brand} ${p.cat}`.toLowerCase();
      let score = 0;
      for (const t of tokens) if (hay.includes(t)) score += t.length >= 4 ? 2 : 1;
      return { p, score };
    })
    .filter((s) => s.score > 0 || budget || gaming || mac || brand);

  scored.sort((a, b) => b.score - a.score || (budget ? b.p.price - a.p.price : a.p.price - b.p.price));
  return scored.slice(0, 3).map((s) => s.p);
}

/* ---------------- answer engine ---------------- */

function priceRange(cond: "new" | "used"): string {
  const list = PRODUCTS.filter((p) => p.cond === cond).map((p) => p.price);
  return `${pkr(Math.min(...list))} – ${pkr(Math.max(...list))}`;
}

function answer(qRaw: string): { msg: Msg; chips: string[] } {
  const q = qRaw.toLowerCase().trim();
  const has = (...words: string[]) => words.some((w) => q.includes(w));

  if (/^(hi|hello|hey|salaam|assalam|aoa|hii+)\b/.test(q)) {
    return {
      msg: { role: "bot", text: "Wa-alaikum assalam! Main RS Laptops ka assistant hoon. Laptop ki price, koi model, ya repair — jo poochna hai pooch lein." },
      chips: MAIN_MENU,
    };
  }
  if (has("shukriya", "thanks", "thank you", "meherbani")) {
    return {
      msg: { role: "bot", text: "Khush aamdeed! Aur kuch chahiye ho to pooch lein, ya seedha shop par WhatsApp kar dein." },
      chips: MAIN_MENU,
    };
  }
  if (has("repair", "theek kar", "kharab", "toot", "broken", "fix", "masla", "issue", "problem", "chip level", "motherboard")) {
    return {
      msg: {
        role: "bot",
        text: "Ji bilkul, hum repairing bhi karte hain — har kisam ka hardware aur software issue:\n\n• Screen / LCD replacement\n• Battery aur keyboard change\n• Motherboard chip-level repair\n• SSD / RAM upgrade\n• Hinges, charging, overheating\n• Windows, software aur data recovery\n\nPehle diagnosis aur price confirm hoti hai, phir kaam shuru hota hai. Apna laptop model aur masla WhatsApp par bhej dein, quote mil jayega.",
        actions: [
          { label: "Repair page dekhein", href: "/repair" },
          { label: "WhatsApp par quote lein", href: waLink("Hello RS Laptops, I need a laptop repair. My laptop model and problem: "), external: true },
        ],
      },
      chips: ["Screen replacement", "Battery change", "SSD upgrade", "Shop address", "Main menu"],
    };
  }
  if (has("address", "kahan", "location", "shop kahan", "dukan", "hafeez", "visit", "aana hai", "directions")) {
    return {
      msg: {
        role: "bot",
        text: `Hamari shop yahan hai:\n\n${ADDRESS}\n\nRS Trader — owner Zeeshan. Aane se pehle WhatsApp kar dein to aap ka model ready rakh dein ge.`,
        actions: [{ label: "WhatsApp karein", href: waLink("Assalam-o-Alaikum RS Laptops, main shop par aana chahta hoon."), external: true }],
      },
      chips: ["Laptop prices", "Repair services", "Delivery info", "Main menu"],
    };
  }
  if (has("delivery", "deliver", "ship", "courier", "ghar bhej", "home delivery")) {
    return {
      msg: {
        role: "bot",
        text: "Ji, Pakistan bhar mein delivery ho jati hai. Order WhatsApp par confirm hota hai — apna sheher aur pasandeeda model bhej dein, delivery charges aur time wahin confirm kar dein ge.",
        actions: [{ label: "WhatsApp par order karein", href: waLink("Assalam-o-Alaikum RS Laptops, mujhe laptop order karna hai. Mera sheher: "), external: true }],
      },
      chips: BUDGET_CHIPS,
    };
  }
  if (has("warranty", "guarantee", "check warranty", "return", "exchange")) {
    return {
      msg: {
        role: "bot",
        text: "Har used laptop bench-tested hota hai aur us par 30-day check warranty milti hai — koi masla nikle to shop par le aayein, check karke theek kar dein ge. New laptops par company warranty hoti hai, model ke hisaab se WhatsApp par confirm kar lein.",
      },
      chips: ["Used laptops", "New laptops", "Repair services", "Main menu"],
    };
  }
  if (has("order", "buy", "kharid", "lena hai", "book kar", "purchase")) {
    return {
      msg: {
        role: "bot",
        text: "Order karna asaan hai: pasandeeda laptop choose karein aur WhatsApp par message kar dein — ya site par cart mein daal kar checkout karein, order WhatsApp par hi aa jata hai. Payment aur delivery ki details wahin confirm ho jati hain.",
        actions: [
          { label: "WhatsApp par order", href: waLink("Assalam-o-Alaikum RS Laptops, mujhe ye laptop order karna hai: "), external: true },
          { label: "Shop dekhein", href: "/shop" },
        ],
      },
      chips: BUDGET_CHIPS,
    };
  }
  if (has("timing", "timings", "open", "close", "band", "khulti", "hours", "sunday", "juma", "friday")) {
    return {
      msg: {
        role: "bot",
        text: `Shop timings din ke hisaab se badal sakti hain, is liye aane se pehle ek message kar dein: ${PHONE_DISPLAY} (WhatsApp). Hum confirm kar dein ge ke shop khuli hai aur aap ka model available hai.`,
        actions: [{ label: "WhatsApp karein", href: waLink("Assalam-o-Alaikum RS Laptops, shop ki timing bata dein."), external: true }],
      },
      chips: ["Shop address", "Laptop prices", "Main menu"],
    };
  }
  if (has("payment", "pay", "cash", "cod", "bank", "jazzcash", "easypaisa", "installment", "qist")) {
    return {
      msg: {
        role: "bot",
        text: "Payment ka tareeqa order confirm karte waqt WhatsApp par tay ho jata hai — cash, bank transfer waghera jo aap ke liye asaan ho, wahin pooch lein.",
        actions: [{ label: "WhatsApp par poochein", href: waLink("Assalam-o-Alaikum RS Laptops, payment ka tareeqa bata dein."), external: true }],
      },
      chips: ["Laptop prices", "Delivery info", "Main menu"],
    };
  }
  if (has("number", "contact", "whatsapp number", "call", "phone", "rabta")) {
    return {
      msg: {
        role: "bot",
        text: `Hamara number: ${PHONE_DISPLAY}\nIsi number par call bhi ho jati hai aur WhatsApp bhi. Owner: Zeeshan (RS Trader).`,
        actions: [{ label: "WhatsApp kholein", href: waLink("Assalam-o-Alaikum RS Laptops,"), external: true }],
      },
      chips: MAIN_MENU,
    };
  }
  if (has("kya kya", "products", "categories", "sab kuch", "range", "collection", "items")) {
    return {
      msg: {
        role: "bot",
        text: `Hamare pas ${PRODUCTS.length.toLocaleString()} products hain:\n\n• New laptops\n• Used laptops (bench-tested)\n• Gaming laptops\n• Apple / MacBook\n• Parts — screens, batteries, keyboards, chargers\n• Accessories\n\nAur sath mein full repairing service bhi. Budget bata dein, best options dikha deta hoon.`,
        actions: [{ label: "Poora shop dekhein", href: "/shop" }],
      },
      chips: BUDGET_CHIPS,
    };
  }
  if (has("price", "qeemat", "rates", "rate list", "kitne ka hai", "sasta", "cheap") && !parseBudget(q)) {
    return {
      msg: {
        role: "bot",
        text: `Price range kuch is tarah hai:\n\n• Used laptops: ${priceRange("used")}\n• New laptops: ${priceRange("new")}\n\nApna budget bata dein — misal "50 hazar tak laptop" — main us range ke best models dikha deta hoon.`,
      },
      chips: BUDGET_CHIPS,
    };
  }

  /* product search */
  const found = findProducts(qRaw);
  const looksLikeSearch =
    found.length > 0 &&
    (parseBudget(q) !== null ||
      BRANDS.some((b) => q.includes(b)) ||
      /laptop|macbook|gaming|latitude|thinkpad|elitebook|probook|inspiron|pavilion|ideapad|vivobook|zenbook|battery|screen|keyboard|charger|ssd|i[3579]\b|ryzen|rtx|used|new/.test(q));

  if (looksLikeSearch) {
    return {
      msg: {
        role: "bot",
        text: "Ye options mile hain — kisi par click karke poori detail aur order ka button mil jayega:",
        products: found,
        actions: [{ label: "Aur options shop mein dekhein", href: "/shop" }],
      },
      chips: [...BUDGET_CHIPS.slice(0, 3), "Repair services", "Main menu"],
    };
  }

  /* fallback */
  return {
    msg: {
      role: "bot",
      text: "Ye sawal shop se confirm karna parega — main aap ka sawal WhatsApp par bhej deta hoon, Zeeshan bhai khud jawab de dein ge. Ya neeche menu se choose kar lein.",
      actions: [
        { label: "WhatsApp par sawal bhejein", href: waLink(`Assalam-o-Alaikum RS Laptops, mera sawal hai: ${qRaw}`), external: true },
      ],
    },
    chips: MAIN_MENU,
  };
}

/* ---------------- component ---------------- */

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(MAIN_MENU);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "Assalam-o-Alaikum! Main RS Laptops ka assistant hoon.\n\nLaptop ki price, koi model, ya repair ka masla — likh kar pooch lein, ya neeche menu se choose karein.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setInput("");
    if (text === "Main menu") {
      setMsgs((m) => [...m, { role: "user", text }, { role: "bot", text: "Ji, kya poochna hai?" }]);
      setChips(MAIN_MENU);
      return;
    }
    setMsgs((m) => [...m, { role: "user", text }]);
    setTyping(true);
    const { msg, chips: next } = answer(text);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, msg]);
      setChips(next);
    }, 650);
  };

  return (
    <>
      {/* floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Chat kholein"
          className="fixed bottom-[92px] right-4 z-[80] flex items-center gap-2 rounded-full bg-[#080808] py-3 pl-3.5 pr-4 text-[13.5px] font-semibold text-white shadow-2xl shadow-black/30 ring-1 ring-white/15 transition hover:scale-[1.03] dark:bg-[#DFE31D] dark:text-black lg:bottom-6 lg:right-6"
        >
          <span className="relative">
            <Bot size={20} />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#080808] dark:ring-[#DFE31D]" />
          </span>
          Chat
        </button>
      )}

      {/* panel */}
      {open && (
        <div className="fixed bottom-[92px] right-4 z-[80] flex h-[min(72dvh,580px)] w-[min(92vw,384px)] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl shadow-black/35 ring-1 ring-black/10 dark:bg-[#101013] dark:ring-white/10 lg:bottom-6 lg:right-6">
          {/* header */}
          <div className="flex items-center gap-3 bg-[#080808] px-4 py-3.5 text-white">
            <Logo size={36} />
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-semibold leading-tight">RS Assistant</p>
              <p className="flex items-center gap-1.5 text-[11.5px] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Online — kuch bhi poochein
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Chat band karein"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <X size={17} />
            </button>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F4F4F6] px-3.5 py-4 dark:bg-[#080808]">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-[#DFE31D] px-3.5 py-2.5 text-[13.5px] font-medium leading-relaxed text-black"
                      : "max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#080808] shadow-sm ring-1 ring-black/[0.04] dark:bg-[#1B1B1F] dark:text-white dark:ring-white/[0.06]"
                  }
                >
                  <p className="whitespace-pre-line">{m.text}</p>

                  {m.products && (
                    <div className="mt-2.5 space-y-2">
                      {m.products.map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 rounded-xl bg-[#F4F4F6] p-2 transition hover:bg-black/[0.05] dark:bg-white/[0.06] dark:hover:bg-white/10"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.img} alt="" className="h-11 w-14 shrink-0 rounded-lg bg-white object-cover" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[12.5px] font-medium leading-snug">{p.name}</span>
                            <span className="text-[12.5px] font-bold text-[#687C00] dark:text-[#DFE31D]">
                              {pkr(p.price)}
                              <span className="ml-1.5 font-medium capitalize text-[#080808]/40 dark:text-white/40">
                                {p.cond === "part-or-accessory" ? p.cat : p.cond}
                              </span>
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {m.actions && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.actions.map((a) =>
                        a.external ? (
                          <a
                            key={a.label}
                            href={a.href}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 rounded-full bg-[#080808] px-3 py-1.5 text-[12px] font-semibold text-white transition hover:bg-black/80 dark:bg-[#DFE31D] dark:text-black"
                          >
                            <MessageCircle size={13} /> {a.label}
                          </a>
                        ) : (
                          <Link
                            key={a.label}
                            href={a.href}
                            onClick={() => setOpen(false)}
                            className="rounded-full bg-[#F4F4F6] px-3 py-1.5 text-[12px] font-semibold text-[#080808] ring-1 ring-black/10 transition hover:bg-black/[0.06] dark:bg-white/10 dark:text-white dark:ring-white/15"
                          >
                            {a.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-sm ring-1 ring-black/[0.04] dark:bg-[#1B1B1F]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/40 dark:bg-white/50 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/40 dark:bg-white/50 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/40 dark:bg-white/50 [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* quick menu chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-black/[0.06] bg-white px-3 py-2.5 [scrollbar-width:none] dark:border-white/[0.07] dark:bg-[#101013] [&::-webkit-scrollbar]:hidden">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => send(c)}
                className="shrink-0 rounded-full bg-[#F4F4F6] px-3 py-1.5 text-[12px] font-medium text-[#080808]/80 ring-1 ring-black/[0.06] transition hover:bg-[#DFE31D] hover:text-black dark:bg-white/[0.07] dark:text-white/85 dark:ring-white/10 dark:hover:bg-[#DFE31D] dark:hover:text-black"
              >
                {c}
              </button>
            ))}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-black/[0.06] bg-white px-3 py-3 dark:border-white/[0.07] dark:bg-[#101013]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Apna sawal likhein… misal: 50 hazar tak laptop"
              className="min-w-0 flex-1 rounded-full bg-[#F4F4F6] px-4 py-2.5 text-[13.5px] text-[#080808] outline-none placeholder:text-black/35 focus:ring-2 focus:ring-[#DFE31D]/70 dark:bg-white/[0.07] dark:text-white dark:placeholder:text-white/35"
            />
            <button
              type="submit"
              aria-label="Bhejein"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DFE31D] text-black transition hover:bg-[#eef53f]"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
