import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/ui";
import { CATEGORIES, PRODUCTS, categoryCount, getCategory } from "@/lib/products";
import { ShopControls } from "./ShopControls";

export const metadata: Metadata = { title: "Shop" };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}

function ShopSkeleton() {
  return (
    <>
      <PageHero title="Shop All String Art" crumbs={[{ label: "Shop" }]} />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-3 lg:grid-cols-4 lg:px-6 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-white/70" />
        ))}
      </div>
    </>
  );
}

async function ShopContent({ searchParams }: { searchParams: PageProps<"/shop">["searchParams"] }) {
  const sp = await searchParams;
  const q = one(sp.q);
  const sort = one(sp.sort);
  const category = one(sp.category);
  const sale = one(sp.sale) === "1";
  const cat = getCategory(category);

  let list = PRODUCTS.filter((p) => !cat || p.category === cat.slug);
  if (sale) list = list.filter((p) => p.oldPrice);
  if (q) {
    const needle = q.toLowerCase();
    list = list.filter((p) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(needle));
  }
  const sorters: Record<string, (a: (typeof PRODUCTS)[0], b: (typeof PRODUCTS)[0]) => number> = {
    popular: (a, b) => b.reviews - a.reviews,
    new: (a, b) => Number(!!b.isNew) - Number(!!a.isNew),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
  };
  if (sorters[sort]) list = [...list].sort(sorters[sort]);

  const chip = (slug: string) => {
    const params = new URLSearchParams();
    if (slug) params.set("category", slug);
    if (q) params.set("q", q);
    if (sort) params.set("sort", sort);
    if (sale) params.set("sale", "1");
    const qs = params.toString();
    return qs ? `/shop?${qs}` : "/shop";
  };

  return (
    <>
      <PageHero
        title={cat ? `${cat.name} String Art` : "Shop All String Art"}
        subtitle={cat ? cat.blurb : "Every piece is handmade to order with premium nails, thread and stained wood."}
        crumbs={cat ? [{ href: "/shop", label: "Shop" }, { label: cat.name }] : [{ label: "Shop" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <ShopControls key={`${q}|${sort}|${category}|${sale}`} q={q} sort={sort} category={category} sale={sale} />

        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4">
          <Link href={chip("")} className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${!cat ? "bg-brand text-white" : "bg-white text-ink hover:bg-peach"}`}>
            All ({PRODUCTS.length})
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={chip(c.slug)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${cat?.slug === c.slug ? "bg-brand text-white" : "bg-white text-ink hover:bg-peach"}`}
            >
              {c.name} ({categoryCount(c.slug)})
            </Link>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">
          Showing <strong className="text-ink">{list.length}</strong> {list.length === 1 ? "product" : "products"}
          {q && (
            <>
              {" "}for “<strong className="text-ink">{q}</strong>”
            </>
          )}
        </p>

        {list.length ? (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-soft">
            <p className="font-serif text-xl font-bold">No pieces match your search</p>
            <p className="mt-2 text-sm text-muted">Try another keyword — or let us make it for you.</p>
            <div className="mt-5 flex justify-center gap-3">
              <Link href="/shop" className="rounded-full border border-brand px-5 py-2 text-sm font-semibold">Clear filters</Link>
              <Link href="/custom-order" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white">Custom order</Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
