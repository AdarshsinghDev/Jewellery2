import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import FeaturedCollection from "@/components/sections/FeaturedCollection";
import EditorialBanner from "@/components/sections/EditorialBanner";
import Categories from "@/components/sections/Categories";
import StorySection from "@/components/sections/StorySection";
import CraftsmanshipSection from "@/components/sections/CraftsmanshipSection";
import SignaturePieces from "@/components/sections/SignaturePieces";
import LifestyleGallery from "@/components/sections/LifestyleGallery";
import PhilosophySection from "@/components/sections/PhilosophySection";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />

      <main id="main-content">
        <Hero />
        <FeaturedCollection />
        <Marquee />
        <EditorialBanner />
        <Categories />
        <StorySection />
        <CraftsmanshipSection />
        <SignaturePieces />
        <LifestyleGallery />
        <PhilosophySection />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
