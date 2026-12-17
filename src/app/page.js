/**
 * Home page (URL: /). Only arranges sections; no markup here.
 * Sections live in: src/components/home/
 */
import Hero from "@/components/home/Hero";
import FactsStrip from "@/components/home/FactsStrip";
import Story from "@/components/home/Story";
import ServicesSection from "@/components/home/ServicesSection";
import ProductShowcase from "@/components/home/ProductShowcase";
import TestimonialsVideo from "@/components/home/TestimonialsVideo";
import GalleryPreview from "@/components/home/GalleryPreview";
import Supporters from "@/components/home/Supporters";
import FaqSection from "@/components/home/FaqSection";
import LeadershipSection from "@/components/home/LeadershipSection";
import WelcomeVideoModal from "@/components/home/WelcomeVideoModal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <Story />
      <ServicesSection />
      <ProductShowcase />
      <TestimonialsVideo />
      <GalleryPreview />
      <Supporters />
      <FaqSection />
      <LeadershipSection />
      <WelcomeVideoModal />
    </>
  );
}
