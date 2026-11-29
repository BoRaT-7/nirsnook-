"use client";

import { useSyncExternalStore } from "react";
import type { SizeId } from "./products";

export type CartItem = { slug: string; size: SizeId; qty: number };
export type ShopState = { cart: CartItem[]; wishlist: string[]; user: { name: string; email: string } | null };

const KEY = "stringart-store-v1";
const EMPTY: ShopState = { cart: [], wishlist: [], user: null };

let state: ShopState | null = null;
const listeners = new Set<() => void>();

function load(): ShopState {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<ShopState>) } : EMPTY;
  } catch {
    state = EMPTY;
  }
  return state;
}

function update(fn: (s: ShopState) => ShopState) {
  state = fn(load());
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useShop() {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

const noop = () => () => {};
/** False during SSR / hydration, true once running in the browser. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}

export const shop = {
  addToCart(slug: string, size: SizeId = "s", qty = 1) {
    update((s) => {
      const existing = s.cart.find((i) => i.slug === slug && i.size === size);
      const cart = existing
        ? s.cart.map((i) => (i === existing ? { ...i, qty: Math.min(i.qty + qty, 20) } : i))
        : [...s.cart, { slug, size, qty }];
      return { ...s, cart };
    });
  },
  setQty(slug: string, size: SizeId, qty: number) {
    update((s) => ({
      ...s,
      cart: s.cart
        .map((i) => (i.slug === slug && i.size === size ? { ...i, qty: Math.max(0, Math.min(qty, 20)) } : i))
        .filter((i) => i.qty > 0),
    }));
  },
  remove(slug: string, size: SizeId) {
    update((s) => ({ ...s, cart: s.cart.filter((i) => !(i.slug === slug && i.size === size)) }));
  },
  clearCart() {
    update((s) => ({ ...s, cart: [] }));
  },
  toggleWishlist(slug: string): boolean {
    let added = false;
    update((s) => {
      added = !s.wishlist.includes(slug);
      return { ...s, wishlist: added ? [...s.wishlist, slug] : s.wishlist.filter((w) => w !== slug) };
    });
    return added;
  },
  login(name: string, email: string) {
    update((s) => ({ ...s, user: { name, email } }));
  },
  logout() {
    update((s) => ({ ...s, user: null }));
  },
};
