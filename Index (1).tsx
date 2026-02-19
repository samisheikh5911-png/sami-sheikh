import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import OrderSection from "@/components/OrderSection";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const Index = () => (
  <main className="pb-16 md:pb-0">
    <Navbar />
    <HeroSection />
    <MenuSection />
    <OrderSection />
    <AboutSection />
    <ReviewsSection />
    <LocationSection />
    <Footer />
    <FloatingCTA />
  </main>
);

export default Index;
