import { Navbar } from "@/components/layout";
import { Footer } from "@/components/layout";
import {
  HeroSection,
  CollectionGrid,
  FeaturedProducts,
  BrandTeaser,
  Newsletter,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CollectionGrid />
        <FeaturedProducts />
        <BrandTeaser />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
