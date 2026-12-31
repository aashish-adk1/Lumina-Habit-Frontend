import Footer from "../components/Footer";
import Methodology from "../components/Methodology";
import Navbar from "../components/Navbar";

export default function MethodologyPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="flex-1">
        <Methodology />
      </div>
      <Footer />
    </main>
  );
}
