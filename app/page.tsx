import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import CategoryGrid from "@/components/CategoryGrid";
import ProductRail from "@/components/ProductRail";
import CategorySpotlight from "@/components/CategorySpotlight";
import ProductGridSection from "@/components/ProductGridSection";
import Brands from "@/components/Brands";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { PipeDivider } from "@/components/Decor";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <CategoryGrid />
        <PipeDivider />
        <Reveal>
          <ProductRail />
        </Reveal>
        <Reveal>
          <CategorySpotlight />
        </Reveal>
        <Reveal>
          <ProductGridSection />
        </Reveal>
        <Reveal>
          <Brands />
        </Reveal>
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
