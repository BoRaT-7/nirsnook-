import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Hammer, Heart, Leaf, Sparkles } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { PageHero, btnPrimary } from "@/components/ui";

export const metadata: Metadata = { title: "About Us" };

const STATS = [
  ["5,000+", "Pieces delivered"],
  ["64", "Districts served"],
  ["4.9★", "Average rating"],
  ["12", "Artisans"],
];

const PROCESS = [
  { Icon: Sparkles, title: "Design", text: "Every pattern is sketched and mapped nail-by-nail before we touch the wood." },
  { Icon: Leaf, title: "Prepare", text: "Locally sourced pine is cut, sanded and hand-stained for a warm finish." },
  { Icon: Hammer, title: "Nail", text: "Between 60 and 400 brass-finish nails are hammered to exact spacing." },
  { Icon: Heart, title: "Weave", text: "Our artisans wind hundreds of metres of thread — slowly, by hand, with love." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About StringArt" subtitle="A small Bangladeshi studio turning nails, wood and thread into art that feels like home." crumbs={[{ label: "About" }]} />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:px-6">
        <div className="relative mx-auto w-full max-w-md">
          <StringArt design="tree" className="w-4/5 drop-shadow-[0_20px_20px_rgba(60,30,10,0.35)]" title="Tree of life" />
          <StringArt design="heart" className="absolute -bottom-6 right-0 w-1/2 rotate-6 drop-shadow-[0_20px_20px_rgba(60,30,10,0.4)]" title="Red heart" />
        </div>
        <div>
          <p className="font-script text-2xl font-bold text-brand">Our story</p>
          <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">It started with one heart</h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            In 2021, our founder wound a red heart for a friend&apos;s wedding using a scrap of wood, a box of nails and a spool of thread. Guests kept asking where it came from. Today StringArt is a team of twelve artisans in Dhaka, crafting pieces for homes, offices and celebrations all over the country.
          </p>
          <p className="mt-3 leading-relaxed text-ink/80">
            We believe décor should carry a story. That&apos;s why every piece is made to order, by hand — and why so many of our pieces are personalised with names, dates and ideas that matter to you.
          </p>
          <Link href="/custom-order" className={`${btnPrimary} mt-6`}>
            Design your own <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-cocoa py-10 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center lg:grid-cols-4 lg:px-6">
          {STATS.map(([n, l]) => (
            <div key={l}>
              <p className="font-serif text-4xl font-bold text-gold">{n}</p>
              <p className="mt-1 text-sm text-white/70">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <h2 className="text-center font-serif text-3xl font-bold">How every piece is made</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map(({ Icon, title, text }, i) => (
            <div key={title} className="rounded-2xl bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full bg-peach text-brand">
                  <Icon className="size-6" />
                </span>
                <span className="font-serif text-4xl font-bold text-peach-dark">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
