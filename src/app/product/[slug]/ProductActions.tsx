"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { WishlistButton } from "@/components/ProductButtons";
import { useToast } from "@/components/Toast";
import { formatPrice } from "@/lib/format";
import { SIZES, type SizeId } from "@/lib/products";
import { shop } from "@/lib/store";

export function ProductActions({ slug, name, price }: { slug: string; name: string; price: number }) {
  const [size, setSize] = useState<SizeId>("s");
  const [qty, setQty] = useState(1);
  const toast = useToast();
  const router = useRouter();
  const extra = SIZES.find((s) => s.id === size)!.extra;

  const add = () => {
    shop.addToCart(slug, size, qty);
    toast(`${qty} × ${name} added to cart`);
  };

  return (
    <div className="mt-6 space-y-5">
      <p className="text-3xl font-bold text-brand">{formatPrice((price + extra) * qty)}</p>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Size</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id)}
              aria-pressed={size === s.id}
              className={`rounded-lg border px-4 py-2 text-sm transition ${
                size === s.id ? "border-brand bg-brand text-white" : "border-peach-dark bg-white hover:border-brand"
              }`}
            >
              {s.label}
              {s.extra > 0 && <span className="ml-1 opacity-75">+{formatPrice(s.extra)}</span>}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-peach-dark bg-white">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center" aria-label="Decrease quantity">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-10 place-items-center" aria-label="Increase quantity">
            <Plus className="size-4" />
          </button>
        </div>
        <button onClick={add} className="flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-dark">
          <ShoppingCart className="size-4" /> Add to Cart
        </button>
        <button
          onClick={() => {
            add();
            router.push("/checkout");
          }}
          className="rounded-full bg-cocoa px-6 py-3 text-sm font-semibold text-white hover:bg-black"
        >
          Buy Now
        </button>
        <WishlistButton slug={slug} name={name} className="size-11 border border-peach-dark" />
      </div>
    </div>
  );
}
