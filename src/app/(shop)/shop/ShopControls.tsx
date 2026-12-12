"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

type Props = { q: string; sort: string; category: string; sale: boolean };

export function ShopControls({ q, sort, category, sale }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [text, setText] = useState(q);

  const push = (next: Partial<Record<"q" | "sort" | "category" | "sale", string>>) => {
    const params = new URLSearchParams();
    const merged = { q, sort, category, sale: sale ? "1" : "", ...next };
    for (const [k, v] of Object.entries(merged)) if (v) params.set(k, v);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: text.trim() });
        }}
        className="flex flex-1 items-center gap-2 rounded-full border border-peach-dark bg-white px-4 py-2"
      >
        <Search className="size-4 text-muted" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search string art…"
          aria-label="Search products"
          className="flex-1 bg-transparent text-sm outline-none"
        />
      </form>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={sale} onChange={(e) => push({ sale: e.target.checked ? "1" : "" })} className="accent-brand" />
        On sale
      </label>
      <select
        value={sort}
        onChange={(e) => push({ sort: e.target.value })}
        aria-label="Sort products"
        className="rounded-full border border-peach-dark bg-white px-4 py-2 text-sm outline-none"
      >
        <option value="">Sort: Featured</option>
        <option value="popular">Most popular</option>
        <option value="new">Newest</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
    </div>
  );
}
