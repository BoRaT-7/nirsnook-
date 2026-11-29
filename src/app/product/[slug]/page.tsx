import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gem, Hand, Palette, Ruler, ShieldCheck, Truck } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { StringArt } from "@/components/StringArt";
import { PageHero, Stars } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import { PRODUCTS, getCategory, getProduct } from "@/lib/products";
import { ProductActions } from "./ProductActions";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : { title: "Product not found" };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const cat = getCategory(product.category)!;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug)
    .concat(PRODUCTS.filter((p) => p.featured && p.category !== product.category))
    .slice(0, 4);

  return (
    <>
      <PageHero
        title={product.name}
        crumbs={[
          { href: "/shop", label: "Shop" },
          { href: `/shop?category=${cat.slug}`, label: cat.name },
          { label: product.name },
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-2 lg:px-6">
        <div>
          <div className="rounded-2xl bg-gradient-to-br from-peach to-peach-dark p-6 shadow-soft sm:p-10">
            <StringArt design={product.design} title={product.name} className="w-full drop-shadow-[0_20px_20px_rgba(60,30,10,0.35)]" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-muted">
            {[
              [Hand, "100% handmade"],
              [Gem, "Premium threads"],
              [ShieldCheck, "Safe packaging"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Hand;
              return (
                <div key={label as string} className="rounded-xl bg-white p-3 shadow-soft">
                  <I className="mx-auto mb-1 size-5 text-brand" />
                  {label as string}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          {product.badge && <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold text-brand">{product.badge}</span>}
          <h2 className="mt-3 font-serif text-3xl font-bold">{product.name}</h2>
          <Stars rating={product.rating} reviews={product.reviews} size="md" className="mt-2" />
          {product.oldPrice && (
            <p className="mt-2 text-sm text-muted">
              Regular price <span className="line-through">{formatPrice(product.oldPrice)}</span>
              <span className="ml-2 font-semibold text-heart">Save {formatPrice(product.oldPrice - product.price)}</span>
            </p>
          )}
          <p className="mt-4 leading-relaxed text-ink/80">{product.description}</p>

          <ProductActions slug={product.slug} name={product.name} price={product.price} />

          <dl className="mt-8 divide-y divide-peach-dark/60 rounded-2xl bg-white text-sm shadow-soft">
            {[
              [Ruler, "Sizes", 'Small 12×12", Medium 16×16", Large 20×20"'],
              [Palette, "Materials", "Stained pine board, brass-finish nails, premium cotton-poly thread"],
              [Truck, "Delivery", "Made to order in 3–5 days. Dhaka ৳80 · Outside Dhaka ৳150 · Free over ৳2000"],
            ].map(([Icon, k, v]) => {
              const I = Icon as typeof Ruler;
              return (
                <div key={k as string} className="flex gap-3 p-4">
                  <I className="size-5 shrink-0 text-brand" />
                  <dt className="w-24 shrink-0 font-semibold">{k as string}</dt>
                  <dd className="text-muted">{v as string}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-14 lg:px-6">
        <h2 className="font-serif text-2xl font-bold">You may also like</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
