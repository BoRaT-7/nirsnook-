"use client";

import { Heart, ShoppingCart } from "lucide-react";
import { shop, useShop } from "@/lib/store";
import { useToast } from "@/components/Toast";

export function WishlistButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const { wishlist } = useShop();
  const toast = useToast();
  const active = wishlist.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        const added = shop.toggleWishlist(slug);
        toast(added ? `${name} added to wishlist` : `Removed from wishlist`, "heart");
      }}
      className={`grid size-8 place-items-center rounded-full bg-white/95 shadow-soft transition hover:scale-110 ${className}`}
    >
      <Heart className={`size-4 ${active ? "fill-heart text-heart" : "text-ink"}`} />
    </button>
  );
}

export function AddToCartButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const toast = useToast();
  return (
    <button
      type="button"
      onClick={() => {
        shop.addToCart(slug);
        toast(`${name} added to cart`);
      }}
      className={`flex items-center justify-center gap-1.5 rounded-md bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 ${className}`}
    >
      Add to Cart <ShoppingCart className="size-3.5" />
    </button>
  );
}
