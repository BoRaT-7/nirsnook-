"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash, Truck } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { PageHero, btnPrimary } from "@/components/ui";
import { FREE_SHIPPING_MIN, formatPrice } from "@/lib/format";
import { useCartLines } from "@/lib/cart";
import { shop, useHydrated } from "@/lib/store";

export default function CartPage() {
  const hydrated = useHydrated();
  const { lines, subtotal } = useCartLines();
  const remaining = FREE_SHIPPING_MIN - subtotal;

  return (
    <>
      <PageHero title="Your Cart" crumbs={[{ label: "Cart" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        {!hydrated ? (
          <div className="h-64 animate-pulse rounded-2xl bg-white/70" />
        ) : lines.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-soft">
            <ShoppingCart className="mx-auto size-14 stroke-[1.2] text-brand" />
            <h2 className="mt-4 font-serif text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-1 text-muted">Find a piece you love — every one is handmade to order.</p>
            <Link href="/shop" className={`${btnPrimary} mt-6`}>
              Start Shopping <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              <div className="rounded-xl bg-peach px-5 py-3 text-sm">
                <p className="flex items-center gap-2">
                  <Truck className="size-4 text-brand" />
                  {remaining > 0 ? (
                    <>Add <strong>{formatPrice(remaining)}</strong> more for FREE shipping!</>
                  ) : (
                    <strong>You&apos;ve unlocked free shipping 🎉</strong>
                  )}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
                  <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100)}%` }} />
                </div>
              </div>
              {lines.map((l) => (
                <div key={l.slug + l.size} className="flex gap-4 rounded-2xl bg-white p-4 shadow-soft">
                  <Link href={`/product/${l.slug}`} className="w-24 shrink-0 sm:w-28">
                    <StringArt design={l.product.design} title={l.product.name} className="w-full" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <Link href={`/product/${l.slug}`} className="font-semibold hover:text-brand">{l.product.name}</Link>
                      <p className="text-xs text-muted">{l.sizeLabel}</p>
                      <p className="mt-1 text-sm">{formatPrice(l.unit)}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-full border border-peach-dark">
                        <button onClick={() => shop.setQty(l.slug, l.size, l.qty - 1)} className="grid size-8 place-items-center" aria-label="Decrease">
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                        <button onClick={() => shop.setQty(l.slug, l.size, l.qty + 1)} className="grid size-8 place-items-center" aria-label="Increase">
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <p className="w-20 text-right font-semibold">{formatPrice(l.total)}</p>
                      <button onClick={() => shop.remove(l.slug, l.size)} className="text-muted hover:text-heart" aria-label={`Remove ${l.product.name}`}>
                        <Trash className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <aside className="h-fit rounded-2xl bg-white p-6 shadow-soft lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-bold">Order Summary</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping</dt>
                  <dd>{remaining <= 0 ? "Free" : "Calculated at checkout"}</dd>
                </div>
              </dl>
              <div className="mt-4 flex justify-between border-t border-peach-dark pt-4 text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link href="/checkout" className={`${btnPrimary} mt-5 w-full`}>
                Proceed to Checkout <ArrowRight className="size-4" />
              </Link>
              <Link href="/shop" className="mt-3 block text-center text-sm text-brand hover:underline">Continue shopping</Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
