"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { Plant } from "@/components/Brand";
import { btnOutline, btnPrimary } from "@/components/ui";

const SLIDES = [
  {
    kicker: "Handmade String Art",
    line1: "Turn Strings into",
    line2: "Timeless",
    script: "Art",
    tagline: "Beautiful. Creative. Personalized.",
    body: "Discover our handcrafted string art pieces that add warmth and creativity to your space.",
    design: "heart-love",
    href: "/shop",
  },
  {
    kicker: "New Nature Collection",
    line1: "Where Every Thread",
    line2: "Tells a",
    script: "Story",
    tagline: "Rooted. Calm. Alive.",
    body: "Trees, lotus blooms and moonlit skies — hand-wound on natural wood boards.",
    design: "tree",
    href: "/shop?category=nature",
  },
  {
    kicker: "Personalised Gifts",
    line1: "Gifts Woven",
    line2: "with",
    script: "Love",
    tagline: "Initials. Names. Memories.",
    body: "Put your initials inside a heart or turn your own idea into a one-of-a-kind keepsake.",
    design: "couple",
    href: "/custom-order",
  },
  {
    kicker: "Spiritual Décor",
    line1: "Calligraphy in",
    line2: "Golden",
    script: "Thread",
    tagline: "Serene. Elegant. Timeless.",
    body: "Arabic calligraphy pieces that bring peace and beauty to your home.",
    design: "allah",
    href: "/product/allah-name",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [video, setVideo] = useState(false);
  const slide = SLIDES[index];

  useEffect(() => {
    if (paused || video) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused, video]);

  const go = (d: number) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#fdf3e6] via-[#f8e6d2] to-[#efcfac]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* warm light + table edge */}
      <div className="pointer-events-none absolute -right-20 -top-24 size-[520px] rounded-full bg-white/50 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#d9a877]/50 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-12 py-10 sm:px-16 lg:grid-cols-[1fr_1.05fr] lg:py-14">
        <div key={index} className="animate-fade-up">
          <p className="flex items-center gap-2 font-script text-2xl font-bold text-ink">
            <span className="text-brand">✦</span> {slide.kicker}
          </p>
          <h1 className="mt-3 font-serif text-[38px] font-bold leading-[1.08] text-ink sm:text-5xl xl:text-[58px]">
            {slide.line1}
            <br />
            {slide.line2}{" "}
            <span className="relative inline-block font-script text-[1.15em] font-bold text-brand">
              {slide.script}
              <svg viewBox="0 0 120 12" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M2 9 C30 2 70 2 118 6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 text-lg font-semibold text-ink">{slide.tagline}</p>
          <p className="mt-3 max-w-md text-[15px] text-ink/80">{slide.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={slide.href} className={btnPrimary}>
              Shop Now <ArrowRight className="size-4" />
            </Link>
            <button onClick={() => setVideo(true)} className={btnOutline}>
              <Play className="size-4 fill-current" /> Watch Video
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <Plant className="absolute -left-16 bottom-0 hidden w-36 sm:block lg:-left-24 lg:w-44" />
          <div key={slide.design} className="animate-fade-up relative ml-auto w-[82%] rotate-[-4deg] drop-shadow-[0_25px_25px_rgba(60,30,10,0.45)] sm:w-[78%] xl:mr-24 xl:w-[72%]">
            <StringArt design={slide.design} title={`${slide.line2} ${slide.script} string art`} className="w-full" />
          </div>
          <p className="absolute -right-6 top-4 hidden rotate-[-6deg] text-center font-script text-2xl font-bold leading-snug text-ink xl:block">
            Art
            <br />
            for a<br />
            Better
            <br />
            Tomorrow ♡
          </p>
        </div>
      </div>

      <button
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-cocoa text-white shadow-soft transition hover:bg-brand sm:left-5"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-cocoa text-white shadow-soft transition hover:bg-brand sm:right-5"
      >
        <ChevronRight className="size-5" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.design}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`size-2.5 rounded-full border border-ink transition ${i === index ? "bg-ink" : "bg-transparent"}`}
          />
        ))}
      </div>

      {video && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-cocoa/80 p-4 backdrop-blur" onClick={() => setVideo(false)} role="dialog" aria-modal aria-label="How string art is made">
          <div className="animate-fade-up w-full max-w-lg rounded-2xl bg-cream p-5 shadow-card" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold">Watch it come to life</h2>
              <button onClick={() => setVideo(false)} aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <StringArt design={slide.design} animated className="w-full rounded-lg" title="String art being woven" />
            <p className="mt-3 text-center text-sm text-muted">
              Nails first, then hundreds of threads — every piece is wound by hand in our Dhaka studio.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
