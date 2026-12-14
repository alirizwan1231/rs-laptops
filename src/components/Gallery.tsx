"use client";

import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const imgs = images.length ? images : [];
  return (
    <div>
      <div className="overflow-hidden rounded-[24px] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgs[active]}
          alt={name}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
      {imgs.length > 1 && (
        <div className="mt-3 flex gap-3">
          {imgs.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-xl bg-[#F4F4F6] dark:bg-[#18181C] p-1 transition ${
                i === active ? "ring-2 ring-[#DFE31D]" : "opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-14 w-[72px] rounded-lg object-cover sm:h-[72px] sm:w-24" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
