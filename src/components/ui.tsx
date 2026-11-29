import Link from "next/link";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import type { ReactNode } from "react";

export function Stars({ rating, reviews, className = "", size = "sm" }: { rating: number; reviews?: number; className?: string; size?: "sm" | "md" }) {
  const s = size === "sm" ? "size-3" : "size-4";
  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className={`${s} ${i <= Math.round(rating) ? "fill-gold text-gold" : "text-peach-dark"}`} />
        ))}
      </div>
      <span className="text-[10px] text-muted">
        {rating}
        {reviews !== undefined && ` (${reviews})`}
      </span>
    </div>
  );
}

export function SectionTitle({ title, subtitle, center = false, action }: { title: string; subtitle?: string; center?: boolean; action?: { href: string; label: string } }) {
  if (center) {
    return (
      <div className="relative text-center">
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-12 bg-ink sm:block" />
          <h2 className="font-serif text-2xl font-bold text-ink sm:text-[28px]">{title}</h2>
          <span className="hidden h-px w-12 bg-ink sm:block" />
        </div>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        {action && <OutlineLink href={action.href} className="mt-4 md:absolute md:right-0 md:top-1 md:mt-0">{action.label}</OutlineLink>}
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-serif text-2xl font-bold text-ink sm:text-[26px]">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {action && <OutlineLink href={action.href}>{action.label}</OutlineLink>}
    </div>
  );
}

export function OutlineLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-full border border-brand/70 bg-white/60 px-4 py-1.5 text-xs font-semibold text-ink transition hover:bg-brand hover:text-white ${className}`}
    >
      {children} <ArrowRight className="size-3.5" />
    </Link>
  );
}

export function PageHero({ title, subtitle, crumbs }: { title: string; subtitle?: string; crumbs: { href?: string; label: string }[] }) {
  return (
    <section className="bg-paper border-b border-peach-dark/50">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6 lg:py-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-muted">
          <Link href="/" className="hover:text-brand">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="size-3" />
              {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
      </div>
    </section>
  );
}

export const inputCls =
  "w-full rounded-lg border border-peach-dark bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark active:scale-[0.98] disabled:opacity-60";

export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/80 bg-white/60 px-6 py-[10px] text-sm font-semibold text-ink transition hover:bg-ink hover:text-white";
