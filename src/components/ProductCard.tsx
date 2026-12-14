import Link from "next/link";
import { pkr, type Product } from "@/lib/data";

export function CondStamp({ cond }: { cond: Product["cond"] }) {
  if (cond === "new")
    return (
      <span className="rounded-lg bg-[#DFE31D] px-2.5 py-1 text-[10.5px] font-bold text-black">
        New
      </span>
    );
  if (cond === "used")
    return (
      <span className="rounded-lg bg-black/70 px-2.5 py-1 text-[10.5px] font-semibold text-[#FFFFFF] backdrop-blur">
        Used · Tested
      </span>
    );
  return (
    <span className="rounded-lg bg-black/70 px-2.5 py-1 text-[10.5px] font-semibold text-[#FFFFFF] backdrop-blur">
      Part
    </span>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col rounded-[18px] bg-[#F4F4F6] p-2 transition duration-300 hover:bg-[#ECECF0] dark:bg-[#18181C] dark:hover:bg-[#1D1D22] sm:p-2.5">
      <div className="relative overflow-hidden rounded-xl bg-white">
        <Link href={`/product/${p.slug}`} className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.04] sm:aspect-[4/3]"
          />
        </Link>
        <span className="absolute left-2 top-2">
          <CondStamp cond={p.cond} />
        </span>
        {p.stock !== "instock" && (
          <span className="absolute bottom-2 left-2 rounded-lg bg-[#FF4D67] px-2.5 py-1 text-[10.5px] font-bold text-[#FFFFFF]">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#080808]/40 dark:text-white/40">
            {p.brand}
          </p>
          <p className={`flex items-center gap-1.5 text-[10.5px] font-medium ${p.stock === "instock" ? "text-[#080808]/45 dark:text-white/45" : "text-[#FF4D67]"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${p.stock === "instock" ? "bg-[#4ADE80]" : "bg-[#FF4D67]"}`} />
            {p.stock === "instock" ? "In stock" : "Sold out"}
          </p>
        </div>
        <p className="mt-1.5 font-display text-[16px] font-semibold tracking-tight text-[#080808] dark:text-white">
          {pkr(p.price)}
        </p>
        <Link
          href={`/product/${p.slug}`}
          className="mt-0.5 line-clamp-2 min-h-[36px] text-[12.5px] font-normal leading-snug text-[#080808]/55 transition hover:text-[#080808] dark:text-white/55 dark:hover:text-white"
        >
          {p.name}
        </Link>
      </div>
    </article>
  );
}
