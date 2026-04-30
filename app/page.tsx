import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import StatsSection from "@/sections/StatsSection";
import ServicesSection from "@/sections/ServicesSection";
import PropertyListingsSection from "@/sections/PropertyListingsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import AwardsSection from "@/sections/AwardsSection";
import ConsultationSection from "@/sections/ConsultationSection";
import BlogSection from "@/sections/BlogSection";
import Footer from "@/sections/Footer";
import ScrollFeatures from "@/components/ScrollFeatures";

export default function Home() {
  return (
    <main>
      <ScrollFeatures />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <PropertyListingsSection />
      <TestimonialsSection />
      <AwardsSection />
      <ConsultationSection />
      <BlogSection />
      <Footer />
    </main>
  );
}
