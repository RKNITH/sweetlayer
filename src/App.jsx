import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedCakes from "./components/FeaturedCakes";
import WhyChooseUs from "./components/WhyChooseUs";
import CustomOrders from "./components/CustomOrders";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import OffersBanner from "./components/OffersBanner";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <Hero />
      <FeaturedCakes />
      <WhyChooseUs />
      <CustomOrders />
      <Gallery />
      <Testimonials />
      <OffersBanner />
      <CTASection />
      <Footer />
    </div>
  );
}
