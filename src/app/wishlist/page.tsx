"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { AddToCartButton, WishlistButton } from "@/components/ProductButtons";
import { PageHero, Stars, btnPrimary } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";
import { useHydrated, useShop } from "@/lib/store";

export default function WishlistPage() {
  const hydrated = useHydrated();
  const { wishlist } = useShop();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.slug));

  return (
    <>
      <PageHero title="My Wishlist" subtitle="Pieces you've saved for later." crumbs={[{ label: "Wishlist" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        {!hydrated ? (
          <div className="h-64 animate-pulse rounded-2xl bg-white/70" />
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-soft">
            <Heart className="mx-auto size-14 stroke-[1.2] text-heart" />
            <h2 className="mt-4 font-serif text-2xl font-bold">Your wishlist is empty</h2>
            <p className="mt-1 text-muted">Tap the heart on any piece to save it here.</p>
            <Link href="/shop" className={`${btnPrimary} mt-6`}>
              Browse the shop <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => (
              <article key={p.slug} className="relative rounded-xl bg-white p-2.5 shadow-soft">
                <Link href={`/product/${p.slug}`}>
                  <StringArt design={p.design} title={p.name} className="aspect-square w-full rounded-lg" />
                </Link>
                <WishlistButton slug={p.slug} name={p.name} className="absolute right-4 top-4" />
                <div className="px-1 pt-3">
                  <Link href={`/product/${p.slug}`} className="text-sm font-medium hover:text-brand">{p.name}</Link>
                  <Stars rating={p.rating} reviews={p.reviews} className="mt-1" />
                  <p className="mt-1 font-semibold">{formatPrice(p.price)}</p>
                  <AddToCartButton slug={p.slug} name={p.name} className="mt-3 w-full" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
