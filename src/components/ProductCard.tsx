import Link from "next/link";
import { StringArt } from "@/components/StringArt";
import { AddToCartButton, WishlistButton } from "@/components/ProductButtons";
import { Stars } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  return (
    <article className="group flex flex-col rounded-xl border border-peach-dark/40 bg-white p-2.5 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
      <div className="relative overflow-hidden rounded-lg bg-peach">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <StringArt design={product.design} title={product.name} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
        </Link>
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-2 top-2" />
        {(off > 0 || product.badge || product.isNew) && (
          <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">
            {off > 0 ? `-${off}%` : product.isNew ? "New" : product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pt-3">
        <Link href={`/product/${product.slug}`} className="line-clamp-1 text-[13px] font-medium text-ink hover:text-brand">
          {product.name}
        </Link>
        <Stars rating={product.rating} reviews={product.reviews} className="mt-1" />
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold text-ink">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="text-xs text-muted line-through">{formatPrice(product.oldPrice)}</span>}
        </p>
        <AddToCartButton slug={product.slug} name={product.name} className="mx-auto mt-3 w-full max-w-36" />
      </div>
    </article>
  );
}
