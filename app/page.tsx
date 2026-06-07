import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import MenuSection from "@/components/sections/MenuSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimoniSection from "@/components/sections/TestimoniSection";
import CtaSection from "@/components/sections/CtaSection";
import LokasiSection from "@/components/sections/LokasiSection";
import KontakSection from "@/components/sections/KontakSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <FeaturesSection />
        <GallerySection />
        <TestimoniSection />
        <CtaSection />
        <LokasiSection />
        <KontakSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
