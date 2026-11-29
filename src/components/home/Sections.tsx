import Link from "next/link";
import { ArrowRight, CircleCheck, CloudUpload, Gem, Gift, Heart, ShieldCheck, Truck } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { ProductCard } from "@/components/ProductCard";
import { LeafSprig } from "@/components/Brand";
import { OutlineLink, SectionTitle, btnPrimary } from "@/components/ui";
import { CATEGORIES, PRODUCTS, categoryCount } from "@/lib/products";

export function CategorySection() {
  return (
    <section className="bg-paper py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle center title="Shop by Category" subtitle="Explore our wide range of string art collections" action={{ href: "/categories", label: "View All Categories" }} />
        <div className="no-scrollbar mt-8 grid grid-cols-4 gap-3 sm:gap-4 lg:grid-cols-8">
          {CATEGORIES.map((c) =>
            c.slug === "gifts" ? (
              <Link
                key={c.slug}
                href={`/shop?category=${c.slug}`}
                className="group flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand-light to-brand-dark p-2 text-white shadow-card transition hover:-translate-y-1"
              >
                <Gift className="size-12 stroke-[1.2] transition group-hover:scale-110 sm:size-14" />
                <span className="mt-3 text-sm font-semibold">{c.name}</span>
                <span className="text-[10px] text-white/80">({categoryCount(c.slug)} Items)</span>
              </Link>
            ) : (
              <Link
                key={c.slug}
                href={`/shop?category=${c.slug}`}
                className="group rounded-xl bg-white/80 p-1.5 text-center shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <div className="overflow-hidden rounded-lg">
                  <StringArt design={c.design} title={c.name} className="aspect-square w-full transition duration-500 group-hover:scale-110" />
                </div>
                <p className="mt-2 text-xs font-semibold sm:text-sm">{c.name}</p>
                <p className="pb-1 text-[10px] text-muted">({categoryCount(c.slug)} Items)</p>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

const STEPS = ["Upload Your Image or Idea", "Choose Size & Color", "Get a Preview", "Place Your Order"];

export function CustomBanner() {
  return (
    <section className="px-4 py-6 lg:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#f8dcc0] via-[#fbe9d7] to-[#f6d6b6] shadow-soft">
        <LeafSprig className="pointer-events-none absolute -right-4 -top-6 w-36 opacity-90" flip />
        <LeafSprig className="pointer-events-none absolute -bottom-8 -left-6 w-28 rotate-12 opacity-80" />
        <div className="relative grid items-center gap-8 p-6 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1.2fr_1fr] lg:p-8">
          <div className="relative mx-auto flex items-center gap-4">
            <div className="w-48 rotate-[-6deg] rounded-sm bg-white p-2.5 pb-8 shadow-card sm:w-56">
              <StringArt design="couple" frameless title="Custom couple string art" className="aspect-square w-full" />
            </div>
            <p className="hidden rotate-[-8deg] font-script text-2xl font-bold leading-tight text-ink sm:block">
              Your Idea
              <br />
              Our Art ♡
              <svg viewBox="0 0 60 40" className="mt-1 w-14 text-ink" aria-hidden>
                <path d="M55 4 C50 30 25 36 6 30 M6 30 l8 -8 M6 30 l10 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </p>
          </div>

          <div className="text-center">
            <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-semibold text-white">Custom Design</span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Create Your Own
              <br />
              String Art
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-ink/75">
              Have a special idea? Turn it into a beautiful string art piece! Upload your design or describe your concept, and we&apos;ll bring it to life.
            </p>
            <Link href="/custom-order" className={`${btnPrimary} mt-5 bg-cocoa hover:bg-black`}>
              Start Custom Order <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid items-center gap-5 sm:grid-cols-2 md:col-span-2 lg:col-span-1">
            <ul className="space-y-4 border-ink/10 lg:border-l lg:pl-6">
              {STEPS.map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <CircleCheck className="size-5 shrink-0 fill-cocoa text-white" />
                  {s}
                </li>
              ))}
            </ul>
            <Link
              href="/custom-order"
              className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-ink/20 bg-white/70 p-5 text-center transition hover:border-brand hover:bg-white"
            >
              <CloudUpload className="size-9 stroke-[1.4]" />
              <span className="mt-2 text-sm font-semibold">Upload Image</span>
              <span className="text-xs text-muted">(or Describe Your Idea)</span>
              <span className="mt-2 text-[10px] text-muted">JPG, PNG (Max 5MB)</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProducts() {
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle title="Featured Products" subtitle="Handpicked favorites for you" action={{ href: "/shop", label: "View All Products" }} />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { Icon: Gem, title: "Premium Quality", sub: "Long Lasting Art" },
  { Icon: Heart, title: "Handmade with Love", sub: "100% Handmade" },
  { Icon: ShieldCheck, title: "Secure Payment", sub: "Your Safety First" },
  { Icon: Truck, title: "Fast & Reliable Delivery", sub: "Across Bangladesh" },
];

export function FeatureStrip() {
  return (
    <section className="px-4 lg:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 rounded-2xl bg-peach px-6 py-6 shadow-soft lg:grid-cols-4">
        {FEATURES.map(({ Icon, title, sub }) => (
          <div key={title} className="flex items-center justify-center gap-4 lg:justify-start lg:pl-8">
            <Icon className="size-9 shrink-0 stroke-[1.4] text-ink" />
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-muted">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const tiles = [
    { d: "heart", cls: "col-span-2 row-span-2" },
    { d: "home", cls: "col-span-2" },
    { d: "tree", cls: "col-span-2" },
    { d: "butterfly", cls: "" },
    { d: "moon", cls: "" },
    { d: "lotus", cls: "" },
    { d: "butterfly-blue", cls: "" },
    { d: "couple", cls: "col-span-2" },
    { d: "dream-big", cls: "col-span-2" },
  ];
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold sm:text-[26px]">Our Gallery</h2>
          <p className="mt-0.5 text-sm text-muted">A glimpse of our creative work</p>
        </div>
        <OutlineLink href="/gallery">View Gallery</OutlineLink>
      </div>
      <div className="mt-5 grid auto-rows-[70px] grid-cols-8 gap-1.5 overflow-hidden rounded-xl sm:auto-rows-[110px]">
        {tiles.map((t, i) => (
          <Link key={i} href="/gallery" className={`group overflow-hidden ${t.cls}`}>
            <StringArt design={t.d} frameless cover className="size-full transition duration-500 group-hover:scale-110" />
          </Link>
        ))}
      </div>
    </div>
  );
}
