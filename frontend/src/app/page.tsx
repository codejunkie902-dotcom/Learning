import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyUs from "@/components/home/WhyUs";
import { WhatsAppBanner } from "@/components/home/WhatsAppBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <Suspense fallback={<div className="py-20 text-center text-gray-400">Loading products…</div>}>
        <FeaturedProducts />
      </Suspense>
      <WhyUs />
      <WhatsAppBanner />
    </>
  );
}
