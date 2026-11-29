import Link from "next/link";
import { PageHero } from "@/components/ui";

type Section = { heading: string; body: string[] };

export function InfoPage({ title, subtitle, updated, sections }: { title: string; subtitle?: string; updated?: string; sections: Section[] }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: title }]} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <article className="space-y-8 rounded-2xl bg-white p-6 shadow-soft sm:p-10">
          {updated && <p className="text-xs text-muted">Last updated: {updated}</p>}
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-serif text-xl font-bold">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-2 leading-relaxed text-ink/80">{p}</p>
              ))}
            </section>
          ))}
          <p className="border-t border-peach-dark pt-6 text-sm text-muted">
            Still have questions?{" "}
            <Link href="/contact" className="font-semibold text-brand hover:underline">Contact us</Link> — we reply within a few hours.
          </p>
        </article>
      </div>
    </>
  );
}
