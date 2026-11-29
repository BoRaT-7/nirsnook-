import { Hero } from "@/components/home/Hero";
import { CategorySection, CustomBanner, FeatureStrip, FeaturedProducts, GalleryPreview } from "@/components/home/Sections";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <CustomBanner />
      <FeaturedProducts />
      <FeatureStrip />
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:gap-8 lg:px-6">
          <GalleryPreview />
          <div className="lg:border-l lg:border-peach-dark lg:pl-8">
            <Testimonials />
          </div>
        </div>
      </section>
    </>
  );
}
