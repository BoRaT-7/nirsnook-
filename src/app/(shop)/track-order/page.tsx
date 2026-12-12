import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import { TrackOrder } from "./TrackOrder";

export const metadata: Metadata = { title: "Track Order" };

export default function TrackOrderPage() {
  return (
    <>
      <PageHero title="Track Your Order" subtitle="Enter your order ID (e.g. SA1234567) to see where your piece is." crumbs={[{ label: "Track Order" }]} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-white/70" />}>
          <TrackOrder />
        </Suspense>
      </div>
    </>
  );
}
