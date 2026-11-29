import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      updated="1 November 2026"
      sections={[
        { heading: "What we collect", body: ["Your name, phone number, email and delivery address when you place an order, plus any images or ideas you upload for a custom design."] },
        { heading: "How we use it", body: ["Only to make, deliver and support your order, and — if you subscribe — to send occasional offers. We never sell your data."] },
        { heading: "Your uploads", body: ["Images uploaded for custom orders are used only to design your piece and are deleted 90 days after delivery."] },
        { heading: "Your choices", body: ["You can unsubscribe from emails at any time, or ask us to delete your data by contacting us."] },
      ]}
    />
  );
}
