import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { PageHero } from "@/components/ui";
import { CATEGORIES, categoryCount } from "@/lib/products";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <>
      <PageHero title="All Categories" subtitle="Find the perfect piece for every wall, mood and occasion." crumbs={[{ label: "Categories" }]} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/shop?category=${c.slug}`}
            className="group overflow-hidden rounded-2xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
          >
            <div className="overflow-hidden bg-peach p-4">
              <StringArt design={c.design} title={c.name} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <h2 className="font-serif text-xl font-bold">{c.name}</h2>
                <p className="text-sm text-muted">{c.blurb}</p>
                <p className="mt-1 text-xs font-semibold text-brand">{categoryCount(c.slug)} items</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-peach transition group-hover:bg-brand group-hover:text-white">
                <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
