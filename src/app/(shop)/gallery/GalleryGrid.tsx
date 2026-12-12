"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { CATEGORIES, GALLERY } from "@/lib/products";

export function GalleryGrid() {
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY.filter((g) => !filter || g.category === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  const cats = CATEGORIES.filter((c) => GALLERY.some((g) => g.category === c.slug));

  return (
    <>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {[{ slug: "", name: "All" }, ...cats].map((c) => (
          <button
            key={c.slug}
            onClick={() => setFilter(c.slug)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition ${filter === c.slug ? "bg-brand text-white" : "bg-white hover:bg-peach"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-6 columns-2 gap-4 sm:columns-3 lg:columns-4">
        {items.map((g, i) => (
          <button
            key={g.design}
            onClick={() => setOpen(i)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl shadow-soft"
          >
            <StringArt design={g.design} title={g.title} frameless cover className={`w-full transition duration-500 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-square"}`} />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-transparent p-3 text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
              {g.title}
              <ZoomIn className="size-5" />
            </span>
          </button>
        ))}
      </div>

      {open !== null && items[open] && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4" onClick={() => setOpen(null)} role="dialog" aria-modal aria-label={items[open].title}>
          <button className="absolute right-4 top-4 text-white" aria-label="Close" onClick={() => setOpen(null)}>
            <X className="size-7" />
          </button>
          <button
            className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:left-6"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft />
          </button>
          <figure className="w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <StringArt design={items[open].design} title={items[open].title} className="w-full" />
            <figcaption className="mt-3 text-center font-serif text-xl text-white">{items[open].title}</figcaption>
          </figure>
          <button
            className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:right-6"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % items.length);
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
