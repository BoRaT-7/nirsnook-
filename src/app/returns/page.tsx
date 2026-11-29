import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Return & Refund" };

export default function ReturnsPage() {
  return (
    <InfoPage
      title="Return & Refund"
      subtitle="If something isn't right, we'll make it right."
      updated="1 November 2026"
      sections={[
        { heading: "Damaged or wrong item", body: ["Please check your parcel in front of the delivery person. If a piece arrives damaged or isn't what you ordered, send us a photo within 48 hours and we'll replace it free of charge."] },
        { heading: "Change of mind", body: ["Ready-made designs can be returned unused within 7 days. Return shipping is paid by the customer and the refund is issued once we receive the piece.", "Custom and personalised pieces can't be returned unless they're damaged or differ from the approved preview."] },
        { heading: "Refunds", body: ["Refunds go back via bKash, Nagad or bank transfer within 3–5 working days of approval."] },
      ]}
    />
  );
}
