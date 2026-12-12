import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { CustomOrderForm } from "./CustomOrderForm";

export const metadata: Metadata = { title: "Custom Order" };

export default function CustomOrderPage() {
  return (
    <>
      <PageHero
        title="Create Your Own String Art"
        subtitle="Upload a photo or describe your idea. We'll send you a free digital preview before we hammer a single nail."
        crumbs={[{ label: "Custom Order" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <CustomOrderForm />
      </div>
    </>
  );
}
