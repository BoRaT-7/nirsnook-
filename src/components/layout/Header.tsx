"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { Logo } from "@/components/Brand";
import { CATEGORIES } from "@/lib/products";
import { useShop } from "@/lib/store";

const SHOP_LINKS = [
  { href: "/shop", label: "All Products" },
  { href: "/shop?sort=new", label: "New Arrivals" },
  { href: "/shop?sort=popular", label: "Best Sellers" },
  { href: "/shop?sale=1", label: "On Sale" },
];

type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop", children: SHOP_LINKS },
  {
    href: "/categories",
    label: "Categories",
    children: CATEGORIES.map((c) => ({ href: `/shop?category=${c.slug}`, label: c.name })),
  },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -right-1.5 -top-1.5 grid size-[18px] place-items-center rounded-full bg-heart text-[10px] font-semibold text-white">
      {n > 9 ? "9+" : n}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, user } = useShop();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const submitSearch = (e: { preventDefault(): void }) => {
    e.preventDefault();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-peach-dark/50 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center gap-4 px-4 lg:px-6">
        <Logo />

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive(item.href) ? "bg-brand text-white shadow-soft" : "text-ink hover:text-brand"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-48 rounded-xl border border-peach-dark/60 bg-white p-2 shadow-card">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-peach hover:text-brand">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4 lg:ml-6">
          <button onClick={() => setSearchOpen(true)} className="text-ink hover:text-brand" aria-label="Search">
            <Search className="size-[22px]" />
          </button>
          <Link href="/wishlist" className="relative text-ink hover:text-brand" aria-label={`Wishlist (${wishlist.length})`}>
            <Heart className="size-[22px]" />
            <Badge n={wishlist.length} />
          </Link>
          <Link href="/cart" className="relative text-ink hover:text-brand" aria-label={`Cart (${cartCount})`}>
            <ShoppingCart className="size-[22px]" />
            <Badge n={cartCount} />
          </Link>
          <Link
            href="/login"
            className="hidden items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-[13px] font-semibold text-white shadow-soft transition hover:bg-brand-dark sm:flex"
          >
            {user ? (
              <>
                <User className="size-4" /> {user.name.split(" ")[0]}
              </>
            ) : (
              "Login / Sign Up"
            )}
          </Link>
          <button className="text-ink lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-cocoa/60 px-4 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <form
            onSubmit={submitSearch}
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-up mx-auto mt-24 flex max-w-2xl items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 shadow-card"
          >
            <Search className="size-5 text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hearts, butterflies, initials…"
              className="flex-1 bg-transparent py-1 text-base outline-none"
            />
            <button type="submit" className="rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-white">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-cocoa/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-cream p-5 shadow-card">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="size-6" />
              </button>
            </div>
            <form onSubmit={submitSearch} className="mb-4 flex items-center gap-2 rounded-full border border-peach-dark bg-white px-4 py-2">
              <Search className="size-4 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="flex-1 bg-transparent text-sm outline-none"
              />
            </form>
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 font-medium ${isActive(item.href) ? "bg-brand text-white" : "hover:bg-peach"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 grid grid-cols-2 gap-x-2 border-l border-peach-dark pl-3">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)} className="py-1.5 text-sm text-muted hover:text-brand">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-6 rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white"
            >
              {user ? `My Account (${user.name.split(" ")[0]})` : "Login / Sign Up"}
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}
