import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms & Conditions"
      updated="1 November 2026"
      sections={[
        { heading: "Handmade variation", body: ["Each piece is made by hand, so thread density, wood grain and colour may vary slightly from product images. That's part of the charm."] },
        { heading: "Orders & pricing", body: ["Prices are in Bangladeshi Taka (৳) and include VAT. An order is confirmed once we verify it by phone."] },
        { heading: "Custom designs", body: ["By uploading an image you confirm you have the right to use it. We may decline designs that are offensive or infringe others' rights."] },
        { heading: "Safety", body: ["String art contains nails. Please hang pieces out of reach of small children."] },
      ]}
    />
  );
}
