import ClassicCutLanding from '@/components/ClassicCutLanding';
import { ServicesSection } from '@/components/ServicesSection';
import { ProductVideo } from '@/components/ProductVideo';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Testimonials } from '@/components/Testimonials';
// Removed Pricing import
import { FAQSection } from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#191D2B]">
      
      {/* 1. Hero & Scissor Story (Pinned Scroll) */}
      <ClassicCutLanding />
      
      {/* 2. Standard Scroll Sections */}
      <div className="relative z-30 bg-[#191D2B]">
        
        {/* Product Demo */}
        <ProductVideo />
        
        {/* Deep Dive */}
        <ServicesSection />
        
        {/* Social Proof */}
        <Testimonials />
        
        {/* Trust Signals */}
        <WhyChooseUs />
        
        {/* Removed Pricing Section */}
        
        {/* Support & FAQ */}
        <FAQSection /> 
        
        {/* Final Links */}
        <Footer />
        
      </div>
    </main>
  );
}