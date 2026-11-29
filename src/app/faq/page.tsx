import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "FAQ" };

const FAQS = [
  ["How long does an order take?", "Ready-made designs are crafted in 3–5 working days, custom designs in 5–7 days after you approve the preview. Delivery adds 1–4 days depending on location."],
  ["Do you deliver all over Bangladesh?", "Yes — to all 64 districts. Inside Dhaka is ৳80, outside Dhaka ৳150, and orders over ৳2,000 ship free."],
  ["Can I get a custom design?", "Absolutely. Upload a photo or describe your idea on the Custom Order page and we'll send a free digital preview within 24 hours."],
  ["What payment methods do you accept?", "Cash on Delivery, bKash, Nagad, and debit/credit cards."],
  ["Can I choose the thread colour and board?", "Yes. Custom orders let you pick from 8 thread colours and 4 board finishes. For ready-made pieces, leave a note at checkout."],
  ["How do I hang the piece?", "Every board comes with a sawtooth hanger on the back — one nail or hook in the wall is all you need."],
  ["What if my piece arrives damaged?", "Send us a photo within 48 hours and we'll replace it for free. See our Return & Refund policy for details."],
  ["Do you take bulk or corporate orders?", "Yes — we make branded logos and gift sets for offices and events. Contact us for a quote."],
];

export default function FaqPage() {
  return (
    <>
      <PageHero title="Frequently Asked Questions" subtitle="Everything you need to know about our handmade string art." crumbs={[{ label: "FAQ" }]} />
      <div className="mx-auto max-w-3xl space-y-3 px-4 py-10">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group rounded-xl bg-white shadow-soft open:shadow-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="size-5 shrink-0 text-brand transition group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 text-ink/80">{a}</p>
          </details>
        ))}
        <p className="pt-4 text-center text-sm text-muted">
          Didn&apos;t find your answer? <Link href="/contact" className="font-semibold text-brand hover:underline">Contact us</Link>
        </p>
      </div>
    </>
  );
}
