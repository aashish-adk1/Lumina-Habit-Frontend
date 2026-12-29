import FinalCta from "../components/FinalCta";
import Features from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";
import ProductPreview from "../components/ProductPreview";
import Stats from "../components/Stats";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductPreview />
      <Stats />
      <HowItWorks />
      <Features />
      <FinalCta />
      <Footer />
    </main>
  );
}
