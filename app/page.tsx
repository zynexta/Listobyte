import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import IndustryGallery from "@/components/IndustryGallery";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Portfolio from "@/components/Portfolio";
import FAQ from "@/components/FAQ";
import BlogPreview from "@/components/BlogPreview";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#080808]">
      {/* 1. Header & Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Us */}
        <About />

        {/* 4. Industry Presence Gallery */}
        <IndustryGallery />

        {/* 5. Our Services – 6 Service Cards */}
        <Services />

        {/* 6. Why Listobyte? */}
        <WhyUs />

        {/* 7. Portfolio */}
        <Portfolio />

        {/* 8. FAQ – All 7 Questions */}
        <FAQ />

        {/* 9. Blog / Insights Preview */}
        <BlogPreview />

        {/* Dedicated Contact Form for Direct Founder Inquiries */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}

