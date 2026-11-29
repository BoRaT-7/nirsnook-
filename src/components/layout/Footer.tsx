"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import { LeafSprig, Logo, SOCIALS } from "@/components/Brand";

const QUICK = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["Custom Order", "/custom-order"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
const CARE = [
  ["Track Order", "/track-order"],
  ["Shipping Policy", "/shipping-policy"],
  ["Return & Refund", "/returns"],
  ["FAQ", "/faq"],
  ["Help Center", "/contact"],
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-cocoa text-white">
      <LeafSprig className="pointer-events-none absolute -right-10 -top-4 hidden w-28 opacity-70 2xl:block" flip />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.4fr] lg:px-6">
        <div>
          <Logo light />
          <p className="mt-5 text-sm text-white/75">Handmade string art for a more creative life.</p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <FooterCol title="Quick Links" links={QUICK} />
        <FooterCol title="Customer Care" links={CARE} />
        <div>
          <h3 className="font-semibold">Newsletter</h3>
          <p className="mt-3 text-sm text-white/75">Subscribe to get the latest updates and special offers.</p>
          {done ? (
            <p className="mt-5 rounded-lg bg-white/10 px-4 py-3 text-sm">
              Thanks for subscribing! Check your inbox for a 10% welcome code. 🎉
            </p>
          ) : (
            <form
              className="mt-5 flex overflow-hidden rounded-lg bg-white"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
            >
              <label htmlFor="newsletter" className="sr-only">Email address</label>
              <input
                id="newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                className="min-w-0 flex-1 px-4 py-3 text-sm text-ink outline-none"
              />
              <button className="bg-brand px-5 text-sm font-semibold transition hover:bg-brand-dark">Subscribe</button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/70 sm:flex-row lg:px-6">
          <p className="flex items-center gap-1">
            © 2026 StringArt. All rights reserved. | Made with <Heart className="size-3 fill-heart text-heart" /> in Bangladesh
          </p>
          <p className="flex gap-2">
            <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link> |
            <Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-white/75">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="hover:text-gold">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
