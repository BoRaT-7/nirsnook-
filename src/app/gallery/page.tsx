import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Our Gallery" subtitle="A glimpse of the pieces we've woven for homes across Bangladesh." crumbs={[{ label: "Gallery" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <GalleryGrid />
      </div>
    </>
  );
}
