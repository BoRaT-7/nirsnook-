"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/products";

const AVATAR_BG = ["from-[#c2703d] to-[#7a3410]", "from-[#d9576b] to-[#8f2338]", "from-[#4f8a3b] to-[#2c5a1f]", "from-[#d9a440] to-[#8a5a10]"];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold sm:text-[26px]">What Our Customers Say</h2>
          <p className="mt-0.5 text-sm text-muted">Real stories from our happy customers</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous review" className="grid size-9 place-items-center rounded-full bg-peach transition hover:bg-brand hover:text-white">
            <ChevronLeft className="size-4" />
          </button>
          <button onClick={() => go(1)} aria-label="Next review" className="grid size-9 place-items-center rounded-full bg-peach transition hover:bg-brand hover:text-white">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <figure key={i} className="animate-fade-up mt-5 flex flex-col items-center gap-6 rounded-2xl bg-peach/70 p-6 shadow-soft sm:flex-row sm:p-8">
        <div className={`grid size-28 shrink-0 place-items-center rounded-full border-4 border-white bg-gradient-to-br ${AVATAR_BG[i % 4]} font-serif text-4xl font-bold text-white shadow-card`}>
          {t.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </div>
        <div className="flex-1">
          <blockquote className="text-[15px] leading-relaxed text-ink">“{t.text}”</blockquote>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
              — {t.name}
              <span className="ml-1 font-normal text-muted">· {t.city}</span>
            </span>
            <span className="flex">
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} className="size-5 fill-gold text-gold" />
              ))}
            </span>
          </figcaption>
          <p className="mt-2 text-xs text-muted">Purchased: {t.product}</p>
        </div>
      </figure>
      <div className="mt-4 flex justify-center gap-2">
        {TESTIMONIALS.map((x, k) => (
          <button
            key={x.name}
            onClick={() => setI(k)}
            aria-label={`Review ${k + 1}`}
            className={`size-2 rounded-full transition ${k === i ? "w-5 bg-brand" : "bg-peach-dark"}`}
          />
        ))}
      </div>
    </div>
  );
}
