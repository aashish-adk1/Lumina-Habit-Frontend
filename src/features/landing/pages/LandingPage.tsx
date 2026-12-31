import FeaturesPreview from "../components/FeaturesPreview";
import FinalCta from "../components/FinalCta";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import MethodologyPreview from "../components/MethodologyPreview";
import Navbar from "../components/Navbar";
import PricingPreview from "../components/PricingPreview";
import ProductPreview from "../components/ProductPreview";
import TestimonialsPreview from "../components/TestimonialsPreview";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="flex-1">
        <Hero />
        <ProductPreview />
        <FeaturesPreview />
        <MethodologyPreview />
        <TestimonialsPreview />
        <PricingPreview />
        <FinalCta />
      </div>
      <Footer />
    </main>
  );
}
