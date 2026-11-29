import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <InfoPage
      title="Shipping Policy"
      subtitle="Fast, safe delivery to all 64 districts of Bangladesh."
      updated="1 November 2026"
      sections={[
        { heading: "Production time", body: ["Every piece is handmade to order. Ready-made designs take 3–5 working days; custom designs take 5–7 working days after you approve the preview."] },
        { heading: "Delivery charges", body: ["Inside Dhaka: ৳80. Outside Dhaka: ৳150.", "Orders of ৳2,000 or more ship free anywhere in Bangladesh."] },
        { heading: "Delivery time", body: ["Inside Dhaka: 1–2 days after dispatch. Outside Dhaka: 2–4 days after dispatch via our courier partners."] },
        { heading: "Packaging", body: ["Each piece is wrapped in bubble film, corner-protected and boxed so it arrives in perfect condition."] },
      ]}
    />
  );
}
